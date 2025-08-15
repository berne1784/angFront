import { Component, OnInit } from '@angular/core';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { ToolsComponent } from '../../../../tools/tools.component';
import Swal from "sweetalert2";

import { CreditoServicesService } from '../../services/credito-services.service';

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
  selector: 'app-carga',
  templateUrl: './carga.component.html',
  styleUrls: ['./carga.component.scss']
})
export class CargaComponent implements OnInit {

  currentUser: any;
  blocked: boolean;
  loading: boolean;
  files: any[] = [];
  num_documento_tmp: any;
  estado_tmp: any;
  tipo_tmp: any;
  readonly maxSize = 104857600;

  constructor(public tools: ToolsComponent, 
    private authenticationService: AuthenticationService,
    private router: Router,
    private service: CreditoServicesService,) { }

  ngOnInit(): void {
    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
    this.files = [];
    //this.iniciarArchivos();
  }

/*  async iniciarArchivos(){
    console.log("1");
    if(this.num_documento_tmp!=undefined && this.estado_tmp!=undefined && this.tipo_tmp != undefined){
      await this.getListFiles(this.num_documento_tmp,'%','%', 'P');
      await this.getListFiles(this.num_documento_tmp,'%','%', 'A');
    }
  }*/
  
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
      this.router.navigate(["boards/Previo/vista_datos"]); //Navega al preview del archivo
    }else{
      console.log('Sin Adjuntos');
      this.msjPantalla('Por favor adjuntar al menos 1 archivo');
    }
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
      
      console.log(formData);

      this.service.uploadCreditsFile(formData)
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
