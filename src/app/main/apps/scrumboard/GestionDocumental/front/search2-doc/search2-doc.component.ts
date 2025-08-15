import { DatePipe } from '@angular/common';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { PdfViewerComponent } from 'ng2-pdf-viewer';
import { PDFDocumentProxy, PDFProgressData, PDFSource } from 'pdfjs-dist';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Table } from 'primeng/table';
import { first } from 'rxjs/operators';
import { Router} from '@angular/router';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { SicService } from 'src/app/_services/sic.service';

import { environment } from 'src/environments/environment';
import Swal from 'sweetalert2';
import { ListDocsService } from '../../servicios/list-docs.service';
import { ViewSDKClient } from '../../servicios/sdk-adobe.service';

@Component({
  selector: 'app-search2-doc',
  templateUrl: './search2-doc.component.html',
  styleUrls: ['./search2-doc.component.scss']
})
export class Search2DocComponent implements OnInit {

  titlePage: String;
  valorBuscar: String;

  blocked: boolean;
  loading: boolean;
  displayButtonRestaurar: boolean;
  displayButtonDarDeBaja: boolean;
  docDialog: boolean;
  docDialogDetail: boolean;
  submitted: boolean;
  existsData: Boolean = false;

  document: any;
  currentUser: any;

  viewResolutions: boolean = false;

  tableHeaders: any[];
  tableHeadersCaption: any[];

  documents: any[];
  filteredValues: any[];
  versiones: any[];
  listProcesos: any[];
  listTipoDocumentos: any[];
  listDocEspecifico: any[];
  listPermisos: any[];
  selectedDocuments: any[];
  listEstadosDoc: any[];
  listAudDoc: any[];

  totalRecords: number = 2;

  //PDF OPTIONS
  pdfSrc: string | PDFSource | ArrayBuffer ;
  error: any;
  page = 1;
  rotation = 0;
  zoom = 1.0;
  originalSize = false;
  pdf: any;
  renderText = true;
  progressData: PDFProgressData;
  isLoaded = false;
  stickToPage = false;
  showAll = true;
  autoresize = false;
  fitToPage = false;
  outline: any[];
  isOutlineShown = false;
  pdfQuery = '';
  profile:any;

  @ViewChild(PdfViewerComponent) private pdfComponent: PdfViewerComponent;
  @ViewChild('queryInp') queryInp: ElementRef;

  constructor(
    private router:Router,
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
    private datePipe: DatePipe,
    private docService: ListDocsService,
    private authenticationService: AuthenticationService,
    public SicService: SicService,
    private viewSDKClient: ViewSDKClient,
    ) {
      this.docDialog = false;
      this.docDialogDetail = false;
      this.blocked = false;
      this.titlePage = 'RESOLUCIONES';
      }

  ngOnInit(): void {

    //valida que tenga permiso para visualizar las resoluciones
    //this.getUsuarioResolutions(this.currentUser.username);

    this.listEstadosDoc = [
      {label: 'VIGENTE', value: '1'},
      {label: 'NO VIGENTE', value: '2'}
    ];

    this.tableHeadersCaption = [
      {label: 'Resolución', value: 'num_documento'},
      {label: 'Tema', value: 'asunto'},
      {label: 'Descripción', value: 'resumen'},
      {label: 'Versión', value: 'vesion'},
      {label: 'Fecha (yyyy-mm-dd)', value: 'fecha_documento'},
    ];

    this.tableHeaders = [
      'num_documento',
      'asunto',
      'resumen',
      'vesion',
      'fecha_documento'
    ];

    this.blocked = true;
    this.loading = true;
    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
    console.log('USUARIO!!', this.currentUser.username);
    this.listarProcesos(this.currentUser.username);
    this.listarTipoDocumentos();
    this.listarDocEspecificos();
    this.listarPermisos();

    //setTimeout( () => { this.listarDocumentosUsuario(this.currentUser.username); }, 1000 );
    this.listarDocumentosUsuario(this.currentUser.username);

    this.blocked = false;
    this.docDialog = false;
    this.docDialogDetail = false;
    this.submitted = false;

    this.profile = {
      userProfile: {
        name: this.currentUser.username,
        email: this.currentUser.username+'@crea.fin.ec'
      }
    }

  }

  getUsuarioResolutions(id_usuario: string) {
    this.viewResolutions = false;
    this.docService.getUsuarioResolutions(id_usuario)
      .toPromise()
      .then(
        data => {
          var userReso = data.data;
          console.log(userReso);
          this.blocked = false;
          if(userReso){
            if(userReso.length>0){
              this.viewResolutions = true;
            }else{
              console.log("NO TIENE PERMISOS RESOLUCIONES1");
              this.viewResolutions = false;
              this.router.navigate(['boards']);
            }
          } else {
            console.log("NO TIENE PERMISOS RESOLUCIONES2");
            this.viewResolutions = false;
            this.router.navigate(['boards']);
          }
        },
        error => {
          this.blocked = false;
        });
  }

  disableInputText(){
    const targetCtrl = document.getElementsByClassName("p-inputtext")[1];
    targetCtrl.setAttribute("id","searchReso");
    targetCtrl.setAttribute("readonly","");
    targetCtrl.setAttribute("disabled","");
  }

  modificarDoc(estado: number){
    this.submitted = true;

    if (!this.document.observaciones) {
        this.messageService.add({severity:'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000});
        return;
    }

    this.document.estado = estado;
    this.document.usuario_actualiza = this.currentUser.username;
    console.log('DOCUMENTO: ', this.document);

    this.confirmationService.confirm({
      message: '¿Esta seguro de realizar esta acción?',
      header: 'Confirmación',
      icon: 'pi pi-exclamation',
      accept: () => {
        this.blocked = true;
        this.docService.editEstadoDocumento(this.document)
        .pipe(first())
        .subscribe(
          data => {
            Swal.fire({
              icon: 'info',
              //title: 'Oops...',
              text: (`Guardado Correctamente`),
              timer: 4000
            });
            this.docDialogDetail = false;
            this.blocked = false;
            this.loading=false;
            this.listarDocumentosUsuario(this.currentUser.username);
          },
          error => {
            this.blocked = false;
            this.loading=false;
            console.log("ERROOOORRRRR editEstadoDocumento: ", error);
            Swal.fire({
              icon: 'warning',
              //title: 'Oops...',
              text: (error),
              timer: 4000
            });
          });
      }         
    });
  }

  listarDocumentosUsuario(usuario : string){
    this.documents = null;
    this.docService.listResolucionesUsuario(usuario)
      .pipe(first())
      .subscribe(
        data => {
          this.documents = data.data;
          this.filteredValues = this.documents; //iguala el filtro
          this.existsData = true;
          this.loading=false;
          console.log(this.documents);
        },
        error => {
          this.loading=false;
          this.existsData = true;
          console.log("ERROOOORRRRR ListarDocumentosUsuario: ", error);
        });
  }

  listarAuditoriaDoc(id_documento : string){
    this.listAudDoc = null;
    this.docService.listAuditoriaDoc(id_documento)
      .pipe(first())
      .subscribe(
        data => {
          this.listAudDoc = data.data;
          console.log(this.listAudDoc);
        },
        error => {
          console.log("ERROOOORRRRR listAuditoriaDoc: ", error);
        });
  }

  listarProcesos(user: string) {
    this.listProcesos = null;
    this.docService.getProcesos(user)
      .pipe(first())
      .subscribe(
        data => {
          var lista = [];
          for (let proc of data.data) {
            lista.push({ label: (proc.name), value: proc.id});
          }
          this.listProcesos = lista;
        }
        ,
        error => {
          console.log('error listProcesos: ', error);

        });
  }

  listarTipoDocumentos() {
    this.listTipoDocumentos = null;
    this.docService.listTypeDoc('%')
      .pipe(first())
      .subscribe(
        data => {
          var lista = [];
          for (let type of data.data.items) {
            lista.push({ label: (type.nombre), value: type.id});
          }
          //console.log(lista);
          this.listTipoDocumentos = lista;
        },
        error => {
          console.log('error listTipoDocumentos ', error);
          
        });
  }

  listarDocEspecificos(){
    this.listDocEspecifico = null;
    this.docService.listDocEsp()
      .pipe(first())
      .subscribe(
        data => {
          var lista = [];
          for (let type of data.data.items) {
            lista.push({ label: (type.nombre), value: type.id});
          }
          this.listDocEspecifico = lista;
        },
        error => {
          console.log('error listDocEspecifico ', error);
          
        });
  }

  listarPermisos(){
    this.listPermisos = null;
    this.docService.listPermisos()
      .pipe(first())
      .subscribe(
        data => {
          var lista = [];
          for (let type of data.data.items) {
            lista.push({ label: (type.nombre), value: type.id});
          }
          this.listPermisos = lista;
          //console.log("PERMISOS: ", this.listPermisos);
        },
        error => {
          console.log('error listPermisos ', error);
          
        });
  }

  searchName (lista : any[], index : string) : string {
    //console.log(lista, index);
    var name = "";
    if (lista != null && index != null && index != '0') {
      name = lista.filter(t => t.value == index)[0].label;
    }
    return name;
  }

  filterDate(event , tabla : Table, campo: string){
    tabla.filter(this.datePipe.transform(event, 'yyyy-MM-dd'), campo ,'equals');
  }


  // on your component class declare
  onFilter(event, dt) { 
    this.filteredValues = event.filteredValue; 
  }

  /*viewDocument(document : any){
    var pathFile = environment.production ? document.path:'C:\\xampp\\htdocs\\GDataPrevent\\gestionDocumental\\Digitales\\';
    //var pathFile = document.path;
    if(document.filename){
      console.log(document);
      var extension = document.filename.substring(document.filename.lastIndexOf('.'),document.filename.length);
      var posicion = document.filename.lastIndexOf('/');
      var nombre = document.filename.substring( posicion + "/".length , document.filename.length );

      if (extension === '.pdf') {
        
        var fileURL = null;
        this.docService.descargarDocumento(pathFile+document.filename)
        .pipe(first())
        .subscribe(
            data => {
                var file = new Blob([data], {type: 'application/pdf'});
                fileURL = URL.createObjectURL(file);
                this.pdfSrc = fileURL;
                this.docDialog = true;
            },
            error => {
                console.log("ERROOOOOOORRRRRRR: "+error);
                Swal.fire({
                    icon: 'warning',
                    //title: 'Oops...',
                    text: (`No se encontró el archivo ${document.filename}`),
                    timer: 4000
                });
            });

      } else {
        Swal.fire({
          icon: 'info',
          html: `No es posible visualizar <b>${nombre}</b>.¿Desea descargar el archivo?`,
          showCancelButton: true,
          confirmButtonText: `Descargar`,
          cancelButtonText: `Cerrar`
        }).then((result) => {
          if (result.isConfirmed) {
            this.descargarArchivo(document.path, document.filename); //DESCARGA ARCHIVO
          }
        });
      }
    }else{
      console.log("ERROOOOOOORRRRRRR: No se encontró el archivo: ",document);
      Swal.fire({
          icon: 'warning',
          //title: 'Oops...',
          text: (`No existe el archivo: ${document.filename}`),
          timer: 4000
      });
    }
  }*/

  viewDocument(document: any, tipo: String) {
    console.log(document);
    var nameFile = "";
    var filename = "";
    var path = "";
    //document = this.documents.find(e=>((e.documento.num_documento = document.num_documento) && (e.estado == 'APR') && (e.nivel == listaAprobados.length)));
      console.log(document);
      if(document.documento!=undefined){
        if(document.documento.filename_edited!=""){
          nameFile = document.documento.filename_edited;
          filename = document.documento.filename_edited;
          path = document.documento.path;
          console.log(filename);
        }else  if(document.documento.filename_signed!=""){
          nameFile = document.documento.filename_signed;
          filename = document.documento.filename_signed;
          //path = document.documento.path;
          path = environment.production ? document.documento.path:'C:\\xampp\\htdocs\\GDataPrevent\\gestionDocumental\\Digitales\\';
          console.log(filename);
        }else{
          nameFile = document.documento.filename;
          filename = document.documento.filename;
          //path = document.documento.path;
          path = environment.production ? document.documento.path:'C:\\xampp\\htdocs\\GDataPrevent\\gestionDocumental\\Digitales\\';
          /*
          if(document.documento.path != ""){
            path = document.documento.path;
          }else{
            path=`${environment.pathGlobalFiles}`;
          }*/
        }
        console.log(filename);
    }else {
        nameFile = document.filename;
        filename = document.filename;
        path = environment.production ? document.path:'C:\\xampp\\htdocs\\gestionDocumental\\Digitales\\';
        //path = document.path;
    }

    var extension = filename.substring(filename.lastIndexOf('.'),filename.length);
    var posicion = filename.lastIndexOf('/');
    var nombre = filename.substring( posicion + "/".length , filename.length ); 
    if (extension === '.pdf') {

      var fileURL = null;
      console.log("error de path",path + nameFile);

      this.docService.descargarDocumento(`${path}${nameFile}`)
      .pipe(first())
      .subscribe(
          data => {
              var file = new File([data],filename, {type: 'application/pdf'});
              fileURL = URL.createObjectURL(file);

              if(this.viewSDKClient.fileDownload!=undefined && (this.viewSDKClient.fileDownload.name == filename)){
                this.showPdf("pdf-div2", this.viewSDKClient.fileDownload,tipo)
                console.log("EXISTEN CAMBIOS");
                //console.log(this.viewSDKClient.fileDownload.name);
                //console.log(document.filename);
              }else{
                console.log("NO EXISTEN CAMBIOS");
                this.showPdf("pdf-div2", file,tipo)
              } 
              //this.pdfSrc = fileURL;
              if(tipo=='FULLSCREEN'){
                this.docDialog = true;
              }
              
          },
          error => {
              console.log("ERROOOOOOORRRRRRR: "+error);
              Swal.fire({
                  icon: 'warning',
                  //title: 'Oops...',
                  text: (`No se encontró el archivo ${filename}`),
                  timer: 4000
              });
          });

    } else {
      Swal.fire({
        icon: 'info',
        html: `No es posible visualizar <b>${nombre}</b>.¿Desea descargar el archivo?`,
        showCancelButton: true,
        confirmButtonText: `Descargar`,
        cancelButtonText: `Cerrar`
      }).then((result) => {
        if (result.isConfirmed) {
            this.descargarArchivo(path, filename); //DESCARGA ARCHIVO
        }
      });
    }
    //this.blocked = true;
    /*var extension = document.filename.substring(document.filename.lastIndexOf('.'), document.filename.length);
    var posicion = document.filename.lastIndexOf('/');
    var nombre = document.filename.substring(posicion + "/".length, document.filename.length);
    this.blocked = false;
    Swal.fire({
      icon: 'info',
      html: `No es posible visualizar <b>${nombre}</b>.¿Desea descargar el archivo?`,
      showCancelButton: true,
      confirmButtonText: `Descargar`,
      cancelButtonText: `Cerrar`
    }).then((result) => {
      if (result.isConfirmed) {
        this.blocked = true;
        this.descargarArchivo(document.path, document.filename); //DESCARGA ARCHIVO
      }
    });*/

  }

  //METODO QUE OBTIENE EL ARCHIVO PARA LA DESCARGA
  descargarArchivo(path : string, filename : string) {
    console.log(`${path}${filename}`);
    this.docService.descargarDocumento(`${path}${filename}`)
    .pipe(first())
    .subscribe(
        data => {
            //console.log("ARCHIVO GENERADO CORRECTAMENTE");    
            var file = new Blob([data], {type: 'application/*'});
            var fileURL = URL.createObjectURL(file);
            var anchor = document.createElement("a");                   
            anchor.download = filename;
            anchor.href = fileURL;
            anchor.click();
        },
        error => {
            console.log("ERROOOOOOORRRRRRR: "+error);
            Swal.fire({
                icon: 'warning',
                //title: 'Oops...',
                text: (`No se encontró el archivo ${filename}`),
                timer: 4000
            });
        });
  }
  
  async showPdf(div, file, tipo){
    //console.log(file);
    this.viewSDKClient.ready().then(() => {
      if (this.isValidPDF(file)) {
          const fileName = file.name;
          //console.log(fileName);
          const reader = new FileReader();
          reader.onloadend = e => {
              const filePromise = Promise.resolve(e.target.result);
              if(tipo=='FULLSCREEN'){
                console.log('ADOBE fullmode')
                this.viewSDKClient.previewFileUsingFilePromise(div,{}, filePromise, fileName, this.profile,false).then(e=>{console.log(e);}); 
              }else{
                console.log('ADOBE NO fullmode')
                this.viewSDKClient.previewFileUsingFilePromise(null,{embedMode: "LIGHT_BOX",showDownloadPDF: false,showPrintPDF: false}, filePromise, fileName, this.profile,false).then(e=>{console.log(e);}); 
              }
                     
          };
          reader.readAsArrayBuffer(file);
      }
    });
    
  }

  isValidPDF(file: File) {
    if (file.type === 'application/pdf') {
        return true;
    }
    if (file.type === '' && file.name) {
        const fileName = file.name;
        const lastDotIndex = fileName.lastIndexOf('.');
        if (lastDotIndex === -1 || fileName.substr(lastDotIndex).toUpperCase() !== 'PDF') {
            return false;
        }
        return true;
    }
    return false;
  }

  viewDetailDocument(document: any){
    //console.log(document);
    if (document.estado == 1) {
      this.displayButtonDarDeBaja = true;
      this.displayButtonRestaurar = false;
    } else {
      this.displayButtonDarDeBaja = false;
      this.displayButtonRestaurar = true;
    }

    this.listarAuditoriaDoc(document.id_documento);
    this.docDialogDetail = true;
    this.document = document;
  }

  hideDialog() {
    this.docDialog = false;
    //this.queryInp.nativeElement.value = '';
    console.log('SEARCH: ', this.queryInp.nativeElement.value);
  }

  hideDialogDetail() {
    this.docDialogDetail = false;
    this.listarDocumentosUsuario(this.currentUser.username);
    this.submitted = false;
  }

    /************************************** PDF OPTIONS **************************************/
  
  /**
   * Get pdf information after it's loaded
   * @param pdf
   */
    afterLoadComplete(pdf: PDFDocumentProxy) {
    this.pdf = pdf;
    this.isLoaded = true;

    this.loadOutline();
  }

  /**
   * Get outline
   */
    loadOutline() {
    this.pdf.getOutline().then((outline: any[]) => {
      this.outline = outline;
    });
  }

  /**
   * Handle error callback
   *
   * @param error
   */
    onError(error: any) {
    this.error = error; // set error

    if (error.name === 'PasswordException') {
      const password = prompt(
        'This document is password protected. Enter the password:'
      );

      if (password) {
        this.error = null;
        this.setPassword(password);
      }
    }
  }

  setPassword(password: string) {
    let newSrc;
    
    if (this.pdfSrc instanceof ArrayBuffer) {
      newSrc = { data: this.pdfSrc };
    } else if (typeof this.pdfSrc === 'string') {
      newSrc = { url: this.pdfSrc };
    } else {
      newSrc = { ...this.pdfSrc };
    }
    
    newSrc.password = password;
    this.pdfSrc = newSrc;
  }

  /**
   * Pdf loading progress callback
   * @param {PDFProgressData} progressData
   */
    onProgress(progressData: PDFProgressData) {
    //console.log(progressData);
    this.progressData = progressData;
    
    this.isLoaded = progressData.loaded >= progressData.total;
    this.error = null; // clear error
  }

  /**
   * Page rendered callback, which is called when a page is rendered (called multiple times)
   *
   * @param {CustomEvent} e
   */
    pageRendered(e: CustomEvent) {
    //console.log('(page-rendered)', e);
  }

  /**
   * Navigate to destination
   * @param destination
   */
    navigateTo(destination: any) {     
    this.pdfComponent.pdfLinkService.navigateTo(destination);
  }

  /**
   * Render PDF preview on selecting file
   */
    onFileSelected() {
    const $pdf: any = document.querySelector('#file');

    if (typeof FileReader !== 'undefined') {
      const reader = new FileReader();

      reader.onload = (e: any) => {
        this.pdfSrc = e.target.result;
      };

      reader.readAsArrayBuffer($pdf.files[0]);
    }
  }

  /**
   * Scroll view
   */
    scrollToPage() {
    this.pdfComponent.pdfViewer.scrollPageIntoView({
      pageNumber: 3,
    });
  }

  toggleOutline() {
    this.isOutlineShown = !this.isOutlineShown;
  }

  rotate(angle: number) {
    this.rotation += angle;
  }

  incrementZoom(amount: number) {
    this.zoom += amount;
    this.fitToPage = true;
  }

  incrementPage(amount: number) {
    this.page += amount;
  }

  searchQueryChanged(newQuery: string) {
    if (newQuery !== this.pdfQuery) {
      this.pdfQuery = newQuery;
      this.pdfComponent.pdfFindController.executeCommand('find', {
        query: this.pdfQuery,
        highlightAll: true,
      });
    } else {
      this.pdfComponent.pdfFindController.executeCommand('findagain', {
        query: this.pdfQuery,
        highlightAll: true,
      });
    }
  }

  getInt(value: number): number {
    return Math.round(value);
  }

  fitPage(): void {
    this.zoom = 1.0;
    this.rotation = 0;
    this.fitToPage = false;
  }

  //Opciones para reportes
  // Cambio para generar reporte de documentos
  generarReportePDF() {
    let listDocs = Object.assign([],this.filteredValues);
    //aqui incremento el search_name
    for(let doc of listDocs){
      var id_proc = doc["id_proceso"]?doc["id_proceso"]:"";
      doc["proceso"] = this.searchName(this.listProcesos,id_proc);
      var tip_doc = doc["id_tipodocumento"]?doc["id_tipodocumento"]:"";
      doc["tipo_documento"] = this.searchName(this.listTipoDocumentos,tip_doc);
      doc["status"] = doc["estado"]=='1'?'VIGENTE':'NO VIGENTE';
    }
    listDocs.sort((x,y) => (x.fecha_documento < y.fecha_documento) ? 1 : ((y.num_documento < x.num_documento) ? -1 : 0)); 
    //console.log(listDocs);
    
    this.blocked = true;
    this.loading = true;
    this.docService.getReporteResoluciones(listDocs).subscribe(resp => {
      console.log(resp);
      //window.open(resp.data, '_blank');
      var curUser = this.authenticationService.currentUserValue;
      this.SicService.getResponsePDFFile(resp.data,curUser.token).subscribe(respFile => {
        //console.log("Response File",respFile);
        var filename = resp.data.substring(resp.data.lastIndexOf('/')+1);
        let file = new File([respFile], filename, {type: "application/pdf"});
        //console.log("File",file);
        let fileurl = URL.createObjectURL(file);
        //console.log("File URL",fileurl);
        window.open(fileurl,"_blank");
      });
      this.blocked = false;
      this.loading = false;
    }, err => {
       console.log('Error al generar reporte: ' + err);
       this.blocked = false;
       this.loading = false;
    });
    

  }
  // Cambio para generar reporte de documentos
  generarReporteExcel() {
    
    let listDocs = Object.assign([],this.filteredValues);
    //aqui incremento el search_name
    for(let doc of listDocs){
      var id_proc = doc["id_proceso"]?doc["id_proceso"]:"";
      doc["proceso"] = this.searchName(this.listProcesos,id_proc);
      var tip_doc = doc["id_tipodocumento"]?doc["id_tipodocumento"]:"";
      doc["tipo_documento"] = this.searchName(this.listTipoDocumentos,tip_doc);
      doc["status"] = doc["estado"]=='1'?'VIGENTE':'NO VIGENTE';
    }
    listDocs.sort((x,y) => (x.fecha_documento < y.fecha_documento) ? 1 : ((y.num_documento < x.num_documento) ? -1 : 0)); 
    //console.log(listDocs);

    this.blocked = true;
    this.loading = true;
    this.docService.getReporteResolucionesExcel(listDocs).subscribe(resp => {
      console.log(resp);
      //window.open(resp.data, '_blank');
      var curUser = this.authenticationService.currentUserValue;
      this.SicService.getResponseFile(resp.data,curUser.token).subscribe(respFile => {
        //console.log("Reponse File",respFile);
        var filename = resp.data.substring(resp.data.lastIndexOf('/')+1);
        let binaryData = [];
        binaryData.push(respFile);
        let downloadLink = document.createElement('a');
        downloadLink.href = window.URL.createObjectURL(new Blob(binaryData, { type: 'blob' }));
        downloadLink.setAttribute('download', filename);
        downloadLink.click();
      });
      this.blocked = false;
      this.loading = false;
    }, err => {
       console.log('Error al generar reporte: ' + err);
       this.blocked = false;
       this.loading = false;
    });
  }

}
