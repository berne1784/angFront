import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { AesCriptography } from 'src/app/security/aes-criptography';
import { FirmaElectronica } from '../../interfaces/firma-electronica';
import { AuthenticationService } from '../../../../../../_services/authentication.service';
import { FirmaElectronicaService } from '../../services/firma-electronica.service';
import { MessageService } from 'primeng/api';


/**********COMPONENTE PARA LA CARGA DE LA FIRMA ELECTRONICA*************/
@Component({
  selector: 'app-cargar-firma-elec',
  templateUrl: './cargar-firma-elec.component.html',
  styleUrls: ['./cargar-firma-elec.component.scss']
})
export class CargarFirmaElecComponent implements OnInit {

  files: any[] = [];
  tiposFirmas: any[] = [];
  currentUser: any;

  maxSizeUpload: number = 2048000 // TAMAÑO MAXIMO DE ARCHIVO A CARGAR EN BYTES

  msgsMobile: string = 'Aplicativo no disponible para dispositivos móviles.';

  // Objeto que guarda los parametros de firma que se envian a la base.
  firmaElectronica: FirmaElectronica;

  passDialog: boolean;

  passForm: FormGroup = this.fb.group({
    password: [null, [Validators.required,Validators.minLength(4)]],
    confirmPassword: [null, [Validators.required,Validators.minLength(4)]],
    tipoFirma: [null, [Validators.required]],
    usuarioFirma: [null, [Validators.required]]
    },
    {
      validators: [
        this.serviceFirma.camposIguales('password', 'confirmPassword'),
      ],
    }
  );

  constructor(private fb: FormBuilder, private authenticationService: AuthenticationService,
              private serviceFirma: FirmaElectronicaService,
              private messageService: MessageService) { }

  ngOnInit(): void {
    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0]; // Obtiene el usuario que esta logueado
    this.files = [];
    this.passDialog = false;
    this.getTiposFirmas();
  }

  /** METODO PARA GUARDAR LA FIRMA **/
  guardar(){
    this.passForm.get('usuarioFirma').setValue(this.currentUser.username);

    if (this.files.length == 0) {
      this.messageService.add({ severity: 'warn', summary: 'Información', detail: 'Falta adjuntar el Archivo (.p12)', life: 5000 });
      return;
    }

    if (this.passForm.invalid) {
      this.passForm.markAllAsTouched();
      this.messageService.add({severity:'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000});
      return;
    }

    this.firmaElectronica = this.passForm.value;

    var criptography = new AesCriptography();
    this.firmaElectronica.password = criptography.encrypt(this.firmaElectronica.password);
    this.firmaElectronica.confirmPassword = criptography.encrypt(this.firmaElectronica.confirmPassword);

    for (let f of this.files) {
      const formData = new FormData();
      var fileupload: File = f;

      this.firmaElectronica.nombreArchivo = fileupload.name.slice(0,99);

      //console.log(fileupload.size);
      
      if (fileupload.size > this.maxSizeUpload) {
        this.messageService.add({severity:'error', summary: 'Ok', detail: 'El archivo supera el  tamaño máximo permitido. Permitido hasta 2MB', life: 4000});
        return;
      }

      if (fileupload.name.substring(fileupload.name.lastIndexOf('.'),fileupload.name.length) != '.p12') {
        this.messageService.add({severity:'error', summary: 'Ok', detail: 'Tipo de archivo no permitido. Debe ser extensión .p12', life: 4000});
        return;
      }

      formData.append('file', fileupload, f.filename);
      formData.append('password', this.firmaElectronica.password);
      formData.append('confirmPassword', this.firmaElectronica.confirmPassword);
      formData.append('tipoFirma', this.firmaElectronica.tipoFirma);
      formData.append('usuarioFirma', this.firmaElectronica.usuarioFirma);
      formData.append('nombreArchivo', this.firmaElectronica.nombreArchivo);
      

      this.serviceFirma.cargarFirma(formData)
                      .then(data => {
                        console.log('DATA: ', data);
                        
                        this.files = [];
                        this.passDialog = false;
                        this.passForm.reset();
                        this.messageService.add({severity:'success', summary: 'Ok', detail: data.mensaje, life: 5000});
                      }, error => {
                        console.log('ERROR cargarFirma: ', error);
                        this.messageService.add({severity:'error', summary: 'Alterta', detail: error, life: 5000});
                        this.files = [];
                        this.passDialog = false;
                        this.passForm.reset();
                      }
      );

    }
  }

  /** LLENA COMBO SISTEMA **/
  getTiposFirmas(){
    this.tiposFirmas = [
      {label: 'FINANCIERO', value: 'FIN' },
      {label: 'GESTION DOCUMENTAL', value: 'GD' }
    ];
  }

  /** VALIDA LOS CAMPOS DE LOS FORMULARIOS **/
  validarCampo(campo: string) {
    return (
      this.passForm.controls[campo].errors &&
      this.passForm.controls[campo].touched
    );
  }

  /** EJECUTA AL OCULTARSE EL DIALOG **/
  hideDialog() {
    this.files = [];
    this.passDialog = false;
    this.passForm.reset();
  }

  /**
   * on file drop handler
   */
   onFileDropped($event) {
    this.prepareFilesList($event);
    if (this.files.length > 0) {
      this.passDialog = true;
    }
    
  }

  /**
   * handle file from browsing
   */
  fileBrowseHandler(files) {
    this.prepareFilesList(files);
    if (this.files.length > 0) {
      this.passDialog = true;
    }
  }

  /**
   * Delete file from files list
   * @param index (File index)
   */
  deleteFile(index: number) {
    this.files.splice(index, 1);
  }


  /**
   * Convert Files list to normal array list
   * @param files (Files List)
   */
  prepareFilesList(files: Array<any>) {
    var cont = 1;
    for (const item of files) {
      item.progress = 0;
      item.order  = cont;
      this.files.push(item);
      cont++;
    }
  }

  /**
   * format bytes
   * @param bytes (File size in bytes)
   * @param decimals (Decimals point)
   */
  formatBytes(bytes, decimals) {
    if (bytes === 0) {
      return '0 Bytes';
    }
    const k = 1024;
    const dm = decimals <= 0 ? 0 : decimals || 2;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  }

  isMobileDevice(): boolean {
    var check = false;
    if ((/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent))) {
      check = true;
    }
    return check;
    
  }

}
