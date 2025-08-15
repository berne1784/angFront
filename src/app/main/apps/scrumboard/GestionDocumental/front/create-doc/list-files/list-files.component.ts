import { AfterViewInit, Component, OnInit, Renderer2, ViewChild, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { OrderList } from 'primeng/orderlist';
import Swal from 'sweetalert2';
import { CreateDocService } from '../service/create-doc.service';
import { ViewSDKClient } from '../../../servicios/sdk-adobe.service';
import { ListDocsService } from '../../../servicios/list-docs.service';
import { FileUpload } from 'primeng/fileupload';
import { first } from 'rxjs/operators';


@Component({
  selector: 'app-list-files',
  templateUrl: './list-files.component.html',
  styleUrls: ['./list-files.component.scss'],
})
export class ListFilesComponent implements OnInit, AfterViewInit {

    
    viewerConfig = {
      /* If true, tools such as sticky note, highlight, and so on appear in the upper toolbar. */
      showAnnotationTools: true,

      /* If true, form filling is enabled and users can edit fields. */
      //enableFormFilling: true,

      /* If true, the left-hand pane in file preview displays. The pane allows user to toggle thumbnails on and off. */
      //showLeftHandPanel: true,

      /* If true, a download button appears in the overflow menu on the top bar. */
      //showDownloadPDF: false,

      /* If true, then a print PDF option appears in the overflow menu on the top bar. */
      //showPrintPDF: false,

      /* If true, the page control toolbar displays. */
      //showPageControls: true,

      /* 	If true, the page control toolbar is locked to the bottom bar and expands to the page width.
      End users can still dock/undock via the dock button on the page control toolbar. */
      dockPageControls: true,

      /* Allowed possible values are 'FIT_PAGE', 'FIT_WIDTH' or ''.
      FIT_WIDTH expands the page horizontally to the full width of the document pane; with this setting,
      the full page is unlikely to display on a single screen. Scrolling may be required.
      FIT_PAGE displays the entire page in the current view pane so that no scrolling is required.
      Note that end users can toggle the mode via the Fit Width button on the page controls bar (if present). */
      //defaultViewMode: '',

      enableAnnotationAPIs: true,

      //embedMode: "LIGHT_BOX"
      //embedMode: "FULL_SCREEN"
  };

  listFiles:any[] = [];
  docDialog: boolean;
  profile: any;
  num_documento_tmp: any;
  estado_tmp: any;
  tipo_tmp: any;
  btn_back: boolean;
  files: any[] = [];
  
  @ViewChild('orderlist', {static: false}) orderList: OrderList;
  constructor(private service: CreateDocService,
    private router: Router,
    private viewSDKClient: ViewSDKClient,
    private renderer:Renderer2,
    private route: ActivatedRoute,
    private docService: ListDocsService,) { }

  ngAfterViewInit(): void {
    //this.renderer.setStyle(this.orderList.el.nativeElement.children[0].children[0], 'display','none');
  }

  async ngOnInit(): Promise<void>{
    //this.listFiles = [];
    console.log("lista service: ",this.service.listFiles);
    //this.btn_back = true;
    this.tipo_tmp = this.route.snapshot.paramMap.get('tipo');
    this.num_documento_tmp = this.route.snapshot.paramMap.get('documento');
    this.estado_tmp = this.route.snapshot.paramMap.get('estado');
    //console.log(this.service.listFiles);
    if(this.num_documento_tmp!=undefined && this.estado_tmp!=undefined && this.tipo_tmp != undefined){
      console.log("NUMERO: ",this.num_documento_tmp);
      this.btn_back = false;
      this.listFiles = this.service.listFiles;
      if(this.service.listFiles == undefined){
        this.router.navigate(['boards/36/add/upload-component']);
      }
      //await this.getListFiles(this.num_documento_tmp,'%','%', '%');
    }else if(this.service.listFiles == undefined){
      this.router.navigate(['boards/36/add/upload-component']);
    }else{
      this.listFiles = this.service.listFiles;
    }

    
    this.onReorder("");
    this.profile = {
      userProfile: {
        name: 'wrojas',
        firstName:'Wilman',
        lastName: 'Rojas',
        email: 'wrojas@crea.fin.ec'
      }
    }
    //console.log("LISTAAAAAA: "+this.listFiles);
  }

  onReorder(event){
    //console.log(event);
    var cont = 1;
    if(this.listFiles != undefined){
      this.listFiles.forEach(e=>{
        e.order = cont;
        cont++;
      });
    }

  }

  deleteFile(file){
    //console.log(file);
    Swal.fire({
      icon: 'info',
      html: `¿Esta seguro continuar con la acción?`,
      showCancelButton: true,
      confirmButtonText: `SI`,
      cancelButtonText: `NO`
    }).then((result) => {
      if (result.isConfirmed) {
        console.log(this.listFiles);
        let index = this.listFiles.findIndex(f=>f.name == file.name && f.order == file.order);
        console.log(index);
        this.listFiles.splice(index, 1);
        this.listFiles = [...this.listFiles];
        this.onReorder("");
      }
    });
  }


  //https://www.adobe.io/apis/documentcloud/dcsdk/docs.html?view=view --EJEMPLOS SAVE API ADOBE
  //https://www.adobe.com/devnet-docs/dcsdk_io/viewSDK/howtos_ui.html#menu-and-tool-options //CREADOR API
  async showPdf(div, file){
    //console.log(file);
    const viewSDKClient = new ViewSDKClient();
    viewSDKClient.ready().then(() => {
      //console.log("IS READY");
      if (this.isValidPDF(file)) {
          const fileName = file.name;
          //console.log(fileName);
          const reader = new FileReader();
          
          reader.onloadend = async e => {
            console.log(e);
              const filePromise = Promise.resolve(e.target.result);
              /* Helper function to render the file using PDF Embed API. */
              viewSDKClient.previewFileUsingFilePromise(div,{embedMode: "LIGHT_BOX"}, filePromise, fileName,this.profile,false);
             
          };

          reader.readAsArrayBuffer(file);
          
      }
    });
    
  }

  isValidPDF(file: File) {
    if (file.type === 'application/pdf') {
        return true;
    }
    if (file.type === 'application/octet-stream' || file.type === '' && file.name) {
        const fileName = file.name;
        const lastDotIndex = fileName.lastIndexOf('.');
        if (lastDotIndex === -1 || fileName.substr(lastDotIndex+1).toUpperCase() !== 'PDF') {
            return false;
        }
        return true;
    }
    return false;
  }

  nextPage() {
    if (this.listFiles.length>0) {
      console.log(this.estado_tmp);
      console.log(this.num_documento_tmp);
      console.log(this.tipo_tmp);
      if(this.num_documento_tmp!=undefined && this.estado_tmp!=undefined && this.tipo_tmp != undefined){
        if (this.tipo_tmp=='DOC'){
          this.service.listFiles = this.listFiles;
          this.router.navigate(["boards/36/add/document-component/"+this.tipo_tmp+"/"+this.num_documento_tmp+"/"+this.estado_tmp]);
        }else if (this.tipo_tmp=='REG'){
          this.service.listFiles = this.listFiles;
          this.router.navigate(["boards/36/add/record-component/"+this.tipo_tmp+"/"+this.num_documento_tmp+"/"+this.estado_tmp]);
        }else{
          this.router.navigate(['boards/36/add/upload-component']);
        }
      }else{
        this.router.navigate(['boards/36/add/sel-type-component']);
        return;
      }
    }else{
      console.log('Sin Adjuntos');
      Swal.fire({
        title: 'Error',
        text: 'Por favor adjuntar al menos 1 archivo' ,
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

  prevPage() {
    if(this.num_documento_tmp!=undefined && this.estado_tmp!=undefined && this.tipo_tmp != undefined){
        this.service.listFiles = this.listFiles;
        this.router.navigate(["boards/36/add/upload-component/"+this.tipo_tmp+"/"+this.num_documento_tmp+"/"+this.estado_tmp]);      
    }else{
      this.router.navigate(['boards/36/add/upload-component']);
    }
    //  this.router.navigate(['boards/36/add/upload-component']);
  }

  async getListFiles(num_documento,id_documento, id_version, tipo) {
    this.listFiles = [];
    var resp = await this.docService.getListFiles(num_documento,id_documento, id_version, tipo);
    console.log("RESPUESTEAAAAAA: ",resp);
    if(resp.data.length == 0){
      if (this.service.listFiles == undefined || this.service.listFiles == null){
        this.router.navigate(["boards/36/add/upload-component/"+this.tipo_tmp+"/"+this.num_documento_tmp+"/"+this.estado_tmp]);
      }else{
        this.listFiles = this.service.listFiles;
      }
      //
    }
    var lista = resp.data;
    lista.forEach(async e=>{  
      var resp = await this.docService.obtenerArchivo(`${e.path}${e.filename}`);
      var file:any = new File([resp],e.filename, {type: resp.type});
      file.order =Number(e.orden); 
      //console.log(Number(e.orden));
      file.progress = 0;
      //ASIGNO LOS ARCHIVOS AL ARRAY 
      this.listFiles = [... this.listFiles, file];

      //ORDENO DE MENOR A MAYOR
      this.listFiles.sort((n1,n2)=> {
        if(n1.order > n2.order){
          return 1;
        }
        if(n1.order < n2.order){
          return -1;
        }
        return 0;
      });
    })  
  }

  async uploadFile(event, fileUpload : FileUpload, file: any) {
    //console.log(event);
    //console.log(file);
    //console.log(fileUpload);
    fileUpload.clear();
    var fileIn: any;
    for (let f of event.files) {
      var txt = "";
      try{
        txt = ((event.files[0].name).normalize('NFD').replace(/[\u0300-\u036f]/g,"").replace(new RegExp(' ', 'g'),'-'));
      }catch{
        txt = event.files[0].name;
      }
      fileIn = f;
      fileIn.order = file.order
    }
    var index = this.listFiles.findIndex((el : any)=>((el.name == file.name)&&(el.order == file.order)));
    this.listFiles[index] = fileIn;
  }
}
