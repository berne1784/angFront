import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { DataBalanceService } from '../Services/dataBalance.service';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import Swal from 'sweetalert2';
import { FormBuilder, FormGroup } from '@angular/forms';
//import { FileUploadModule } from 'primeng/fileupload';
import { FileUpload } from 'primeng/fileupload';

@Component({
  selector: 'app-dia-agr-ent',
  templateUrl: './dia-agr-ent.component.html',
  styleUrls: ['./dia-agr-ent.component.scss']
})
export class DiaAgrEntComponent implements OnInit {

  imgList: any = [];
  img2: any = '';
  fileToUpload: File = null;
  uploading: boolean;
  respUpload: any;
  dataguardar: any;
  infoForm: FormGroup;
  @ViewChild('fileInput') fileInput: FileUpload;

  constructor(private _formBuilder: FormBuilder, public dataService: DataBalanceService, public dialogRef: MatDialogRef<DiaAgrEntComponent>, @Inject(MAT_DIALOG_DATA) public data: any) { }

  ngOnInit(): void {

    console.log('Agregar Entregable', this.data);
    this.infoForm = this._formBuilder.group({
      observacion: [''],
    });

    if ((this.data.entregable != "" || this.data.entregable != undefined) && (this.data.observacion_entregable != "" || this.data.observacion_entregable != undefined)) {
      //this.img2 = this.data.entregable;
      this.infoForm.get("observacion").setValue(this.data.observacion_entregable);
    }
  }

  clickInputFile2() {
    let input = document.getElementById("imageQuestfa");
    input.click();
  }

  renderImage2(e) {
    //console.log('entra renderImage2 ', e)    
    //let reader = new FileReader();
    //reader.readAsDataURL(e.target.files[0]);

    //this.imgList[0] = e.target.files[0];  
    this.img2 = null;
    this.imgList[0] = e.files[0];
    this.fileToUpload = this.imgList[0];
    //if (this.fileToUpload) this.pushimagen(this.imgList[0], 0);

    /*setTimeout(() => {
      let img = <HTMLDivElement>document.querySelector(".img-defaultfa");
      console.log('result: ', this.fileToUpload.type.substring(0, 5));

      if (this.respUpload != null) {
        this.img2 = this.respUpload.data;
        if (this.fileToUpload.type.substring(0, 5) == 'image') {
          img.style.backgroundImage = `url(${reader.result})`
        } else {
          img.style.backgroundImage = `url('../../assets/images/backgrounds/adj.png')`
        }
      } else {
        this.img2 = null;
        img.style.backgroundImage = `url('../../assets/images/backgrounds/addjj.png')`;
      }
    }, 500);*/
  }

  pushimagen(data, index = 0) {
    this.uploading = true;
    this.respUpload = null;

    this.dataService.upload(data).subscribe(resp => {
      console.log('ESTA ES LA RESPUESTA::::.     ', resp);
      this.img2 = resp.data;
      this.respUpload = resp;
    }, err => {
      var msg = 'Ha ocurrido un error al almacenar el archivo:   ' + err;
      this.message(msg, 'Error');

      console.log('ESTA ES LA EROOOOOORRR::::.     ', err);
      this.respUpload = null;
    });
  }

  save() {
   /*  console.log('Cargando archivos al servidor', this.img2);
    this.fileInput.upload();

    console.log('Cargar Entregables', this.img2)
    if (this.img2 != null && this.img2 != undefined) { */
      this.fileInput.upload();
      if (!this.fileToUpload) {
        this.message("Ingrese el entregable");
        return false;
      }
      if (!this.infoForm.valid) {
        this.message("Ingrese la Observación");
        return false;
      }

      Swal.fire({
        title: 'Finalizar',
        text: "¿Esta seguro de agregar el entregable?",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Si, estoy seguro',
        cancelButtonText: 'No, cancelar'
      }).then((result) => {
        if (result.value) {
          // Envia primero el archivo al servidor
          this.uploading = true;
          this.respUpload = null;
      
          this.dataService.upload(this.fileToUpload).subscribe(resp => {
            console.log('ESTA ES LA RESPUESTA::::.     ', resp);
            this.img2 = resp.data;
            this.respUpload = resp;
            
            // SI se sube el archivo de graba en a base de datos
            this.dataguardar = {
              id_requerimiento: this.data.id,
              URL: this.img2,
              observacion: this.infoForm.get("observacion").value
            }      
            console.log('Datos para agregar entregable Req. ', this.dataguardar);
            
            this.dataService.addEntregable(this.dataguardar).subscribe(resp => {
              if (resp.error != "Error") {
                this.message('Se ha completado.', 'Buen trabajo', false);
                this.dialogRef.close();
              } 
              else {
                this.message('Ocurrio un problema: ' + resp.mensaje, 'Error', true);
              }
            }), err => {
              this.message('Ha ocurrido un error' + err, 'OH NO!', true);
            }
          }, err => {
            var msg = 'Ha ocurrido un error al almacenar el archivo:   ' + err;
            this.message(msg, 'Error');
            
            console.log('ESTA ES LA EROOOOOORRR::::.     ', err);
            this.respUpload = null;
          });          
        } 
        /* else {
          Swal.fire({
            title: 'OK',
            text: 'Cancelado   ',
            timer: 5000,
            timerProgressBar: true,
            position: 'bottom-end',
            onOpen: (toast) => {
              toast.addEventListener('mouseenter', Swal.stopTimer)
              toast.addEventListener('mouseleave', Swal.resumeTimer)
              var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
              zippi.play();
            }
          })
        } */
      });
    /* } else {
      this.message("Ingrese el entregable.")
    } */
  }

  message(msg, title_ = 'Advertencia.', err=true) {
    Swal.fire({
      title: title_,
      text: msg,
      icon: err ? 'warning':'success',
      toast: false,
      //position: 'bottom-end',
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
      onOpen: (toast) => {
        toast.addEventListener('mouseenter', Swal.stopTimer)
        toast.addEventListener('mouseleave', Swal.resumeTimer)
        var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
        zippi.play();
      }
    })
  }

}
