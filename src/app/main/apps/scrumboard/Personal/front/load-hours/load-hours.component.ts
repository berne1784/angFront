import { Component, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { ToolsComponent } from '../../../../tools/tools.component';
import Swal from "sweetalert2";

import { HoursServicesService } from '../../services/hours-services.service';
import { AesCriptography } from 'src/app/security/aes-criptography';
import { Router } from '@angular/router';


export const MY_DATE_FORMATS = {
  parse: {
    dateInput: 'DD/MM/YYYY',
  },
  display: {
    dateInput: 'DD/MM/YYYY',
    monthYearLabel: 'MMMM YYYY',
    dateA11yLabel: 'LL',
    monthYearA11yLabel: 'MMMM YYYY'
  },
};


@Component({
  selector: 'app-load-hours',
  templateUrl: './load-hours.component.html',
  styleUrls: ['./load-hours.component.scss'],
})

export class LoadHoursComponent implements OnInit {

  currentUser: any;
 
  blocked: boolean;
  loading: boolean;

  files: any[] = [];
  num_documento_tmp: any;
  estado_tmp: any;
  tipo_tmp: any;

  readonly maxSize = 104857600;


  constructor(
    public tools: ToolsComponent, 
    private authenticationService: AuthenticationService,
    private router: Router,
    private service: HoursServicesService,
    ) { 
    //this.dateAdapter.setLocale('es-ES'); //dd/MM/yyyy 
  }

  ngOnInit(): void {
    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
    this.files = [];
    this.iniciarArchivos();
  }

  async iniciarArchivos(){
    console.log("1");
    if(this.num_documento_tmp!=undefined && this.estado_tmp!=undefined && this.tipo_tmp != undefined){
      await this.getListFiles(this.num_documento_tmp,'%','%', 'P');
      await this.getListFiles(this.num_documento_tmp,'%','%', 'A');
    }
  }
  
  /**
   * on file drop handler
   */
  onFileDropped($event) {
    this.prepareFilesList($event);
  }

  /**
   * handle file from browsing
   */
  fileBrowseHandler(files) {
    this.prepareFilesList(files);
  }

  /**
   * Delete file from files list
   * @param index (File index)
   */
  deleteFile(index: number) {
    this.files.splice(index, 1);
  }

  /**
   * Simulate the upload process
   */
  uploadFilesSimulator(index: number) {
    console.log(index);
    setTimeout(() => {
      if (index === this.files.length) {
        return;
      } else {
        const progressInterval = setInterval(() => {
          if (this.files[index].progress === 100) {
            clearInterval(progressInterval);
            this.uploadFilesSimulator(index + 1);
          } else {
            this.files[index].progress += 5;
          }
        }, 200);
        console.log(progressInterval);
      }
    }, 1000);
  }

  /**
   * Convert Files list to normal array list
   * @param files (Files List)
   */
  prepareFilesList(files: Array<any>) {
    this.files.splice(0, 1); //elimina el archivo anterior
    var cont = 1;
    for (const item of files) {
      if (item.size > 52428800) {
        this.msjPantalla('Archivo muy grande - solo hasta 50 MB');
        break;
      }
      item.progress = 0;
      item.order  = cont;
      //console.log("archivo",item);
      this.files.push(item);
      cont++;
    }
    //console.log(this.files);
    //''''this.service.listFiles = this.files;
    //this.uploadFilesSimulator(0);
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

  formatString(filename : string): string{
    console.log('FILENAME: ', filename);
    
    var txt = "";
    try{
      txt = ((filename).normalize('NFD').replace(/[\u0300-\u036f]/g,"").replace(new RegExp(' ', 'g'),'-').replace(new RegExp(/['"]/g),"").replace(new RegExp(/[´]/g),""));
    }catch{
      txt = filename;
    } 
    console.log('FILENAME-FORMATEADO: ', txt);
    return  txt;
  }

  nextPage() {
    if (this.files.length>0) {
      //this.uploadFile(); //Sube el archivo (upload)
      this.service.listFiles = this.files;
      this.router.navigate(["boards/Preview/vista_datos"]); //Navega al preview del archivo
    }else{
      console.log('Sin Adjuntos');
      this.msjPantalla('Por favor adjuntar al menos 1 archivo');
    }

    //this.submitted = true;
  }

  async getListFiles(num_documento,id_documento, id_version, tipo) {
    //this.files= [];
    var resp = await this.service.getListFiles(num_documento,id_documento, id_version, tipo);
    var lista = resp.data;
    console.log("archivos prueba de cargados ",lista);
    lista.forEach(async e=>{  
      console.log()
      var resp = await this.service.obtenerArchivo(`${e.path}${e.filename}`);
      var file:any = new File([resp],e.filename, {type: resp.type});
      file.order =Number(e.orden); 
      file.progress = 0;
      console.log("archivos ",file);
      //ASIGNO LOS ARCHIVOS AL ARRAY 
      //files = [...files, file]
      this.files.push(file);
    })  

    await new Promise(f => setTimeout(f, 300));

    this.files.sort(function(a, b){
      return a.order - b.order;
  });
    return this.files;
  }


  msjPantalla(msj){
    Swal.fire({
      title: 'Error',
      text: msj ,
      icon: 'error',
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
      onOpen: (toast) => {
        toast.addEventListener('mouseenter', Swal.stopTimer)
        toast.addEventListener('mouseleave', Swal.resumeTimer)
        var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
        zippi.play();
      }
    });
  }

  uploadFile(){
    for (let f of this.files) {
      const formData = new FormData();
      //console.log("archivo seleccionado",f);
      var fileupload: File = f;
      console.log("archivo seleccionado",fileupload);
      formData.append('filename', this.formatString(fileupload.name));
      formData.append('file', fileupload, f.name);
      formData.append('usuario_crea', this.currentUser.username);
      /*var criptography = new AesCriptography();
      var a='á';
      var e='é';
      var i='í';
      var o='ó';
      var u='ú';
      var A='Á';
      var E='É';
      var I='Í';
      var O='Ó';
      var U='Ú';
      var ñ='ñ';
      var Ñ='Ñ';
      let doc = criptography.encrypt(JSON.stringify(this.files).replace('á',String.fromCharCode(a.charCodeAt(0)))
                                                                    .replace('é',String.fromCharCode(e.charCodeAt(0)))
                                                                    .replace('í',String.fromCharCode(i.charCodeAt(0)))
                                                                    .replace('ó',String.fromCharCode(o.charCodeAt(0)))
                                                                    .replace('ú',String.fromCharCode(u.charCodeAt(0)))
                                                                    .replace('Á',String.fromCharCode(A.charCodeAt(0)))
                                                                    .replace('É',String.fromCharCode(E.charCodeAt(0)))
                                                                    .replace('Í',String.fromCharCode(I.charCodeAt(0)))
                                                                    .replace('Ó',String.fromCharCode(O.charCodeAt(0)))
                                                                    .replace('Ú',String.fromCharCode(U.charCodeAt(0)))
                                                                    .replace('ñ',String.fromCharCode(ñ.charCodeAt(0)))
                                                                    .replace('Ñ',String.fromCharCode(Ñ.charCodeAt(0)))
                                                                    .toString());
      */
      console.log(formData);

      this.service.uploadHoursFile(formData)
        .then(
          async data => {
            console.log('DATA:  ', data);
          },
          error => {
            console.log("error: " + error);
            this.blocked = false;
          });
    }
    this.blocked = false;
  }

}