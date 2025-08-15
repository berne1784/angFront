import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CreateDocService } from '../service/create-doc.service';
import Swal from "sweetalert2";
import { ListDocsService } from '../../../servicios/list-docs.service';

@Component({
  selector: 'app-upload',
  templateUrl: './upload.component.html',
  styleUrls: ['./upload.component.scss'],
  //encapsulation: ViewEncapsulation.None
})
export class UploadComponent implements OnInit {
  files: any[] = [];
  num_documento_tmp: any;
  estado_tmp: any;
  tipo_tmp: any;

  constructor(private service: CreateDocService,private router: Router,    private route: ActivatedRoute,private docService: ListDocsService) { }

  ngOnInit(): void {
    this.service.listFiles = null;
    this.files = [];
    this.tipo_tmp = this.route.snapshot.paramMap.get('tipo');
    this.num_documento_tmp = this.route.snapshot.paramMap.get('documento');
    this.estado_tmp = this.route.snapshot.paramMap.get('estado');
    this.iniciarArchivos();
/*else if(this.service.listFiles == undefined){
      //this.router.navigate(['boards/36/add/upload-component']);
    }else{
      this.files = this.service.listFiles;
    }*/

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
    var cont = 1;
    for (const item of files) {
      if (item.size > 52428800) {
        this.msjPantalla('Archivo muy grande - solo hasta 50 MB');
        break;
      }
      item.progress = 0;
      item.order  = cont;
      this.files.push(item);
      cont++;
    }
    //console.log(this.files);
    this.service.listFiles = this.files;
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

  nextPage() {
    console.log(this.router.url)
    if (this.files.length>0) {
      console.log(this.estado_tmp);
      console.log(this.num_documento_tmp);
      console.log(this.tipo_tmp);
      if(this.num_documento_tmp!=undefined && this.estado_tmp!=undefined && this.tipo_tmp != undefined){
        if (this.tipo_tmp=='DOC'){
          //this.router.navigate(['boards/36/add/list-files-component']);
          this.router.navigate(["boards/36/add/list-files-component/"+this.tipo_tmp+"/"+this.num_documento_tmp+"/"+this.estado_tmp]);
          this.service.listFiles = this.files;
        }else if (this.tipo_tmp=='REG'){
          this.router.navigate(["boards/36/add/list-files-component/"+this.tipo_tmp+"/"+this.num_documento_tmp+"/"+this.estado_tmp]);
          this.service.listFiles = this.files;
        }else{
          this.router.navigate(['boards/36/add/upload-component']);
        }
      }else{
        this.router.navigate(['boards/36/add/list-files-component']);
        return;
      }

    }else{
      console.log('Sin Adjuntos');
      this.msjPantalla('Por favor adjuntar al menos 1 archivo');
    }

    //this.submitted = true;
  }

  async getListFiles(num_documento,id_documento, id_version, tipo) {
    //this.files= [];
    var resp = await this.docService.getListFiles(num_documento,id_documento, id_version, tipo);
    var lista = resp.data;
    console.log("archivos prueba de cargados ",lista);
    lista.forEach(async e=>{  
      console.log()
      var resp = await this.docService.obtenerArchivo(`${e.path}${e.filename}`);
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

    //ORDENO DE MENOR A MAYOR
   /* this.files.sort((n1,n2)=> {
      if(n1.order > n2.order){
        return 1;
      }
      if(n1.order < n2.order){
        return -1;
      }
      return 0;
    });*/ //se comenta porque esto desordenaba los archivos.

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
}
