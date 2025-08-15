import { Component, ElementRef, OnInit, ViewChild  } from '@angular/core';
import { LazyLoadEvent } from 'primeng/api';
import { first, last } from 'rxjs/operators';
import { Router} from '@angular/router';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { ListDocsService } from '../../servicios/list-docs.service';
import { DatePipe } from '@angular/common';
import {
  PDFProgressData,
  PdfViewerComponent,
  PDFDocumentProxy,
  PDFSource,
} from 'ng2-pdf-viewer';
import { Table } from 'primeng/table';
import Swal from 'sweetalert2';
import { ViewSDKClient } from '../../servicios/sdk-adobe.service';
//import { environment } from '../../../../../../../environments/environment.hmr';
import { environment } from 'src/environments/environment';
import {MultiSelectModule} from 'primeng/multiselect';

@Component({
  selector: 'app-search-doc',
  templateUrl: './search-doc.component.html',
  styleUrls: ['./search-doc.component.scss']
})
export class SearchDocComponent implements OnInit {

  titlePage: String;
  usuarioCargo: string;
  listUsuarioCargos: string[] = [];
  blocked: boolean;
  loading: boolean;
  docDialog: boolean;
  docDialogDetail: boolean;
  viewResolutions: boolean = false;
  document: any;
  currentUser: any;
  adminUser: any;
  documents: any[];
  documentsAux: any[];
  versiones: any[];
  listProcesos: any[];
  listTipoDocumentos: any[];
  listDocEspecifico: any[];
  listPermisos: any[];
  listOficinas: any[];
  selectedDocuments: any[];
  listUsuarioCargo: any[]; // LISTA DE LOS CARGOS ASIGNADOS A UN USUARIO
  totalRecords: number = 2;
  listTableAnexos : any[];

  years: any[];

  selectedYears: any[];
  selectedanio: string = '';

  //PDF OPTIONS
  pdfSrc: string | PDFSource | ArrayBuffer;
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

  //RAnge
  dateFilters: any;

  index:number = 0;
  selectedTipDoc : any;
  ProAlm: any;
  //nuevos GDC
  selectedTipoAuth : any;
  listTipoAuth: any[];
  listProtectReg: any[];
  listUbiProtect : any[];
  listTieRet: any[];
  listDispFin: any[];
  listIdentProce: any[];
  listGenPro: any[];
  listTIpCli: any[];
  listTipPro: any[];
  listLinNeg: any[];
  listUsers: any[];
  listFlowTmp = [];
  listResponsable: any[] = [];

  SelectedProtectReg: any;
  SelectedUbiProtect : any;
  SelectedTieRet: any;
  SelectedDispFin: any;
  SelectedIdentProce: any;
  SelectedGenPro: any;
  SelectedTIpCli: any;
  SelectedTipPro: any;
  SelectedLinNeg: any;

  @ViewChild(PdfViewerComponent) private pdfComponent: PdfViewerComponent;
  @ViewChild('queryInp') queryInp: ElementRef;
  @ViewChild('dt') dt;

  constructor(
    private router:Router,
    private datePipe: DatePipe,
    private docService: ListDocsService,
    private authenticationService: AuthenticationService,
    private viewSDKClient: ViewSDKClient,
  ) {
    this.docDialog = false;
    this.docDialogDetail = false;
    this.blocked = false;
    this.titlePage = 'BUSCAR DOCUMENTO';
    this.years = [];
    if(!this.documents){
      this.documents=[];
    }
  }

  ngAfterViewInit(): void{
    //this.SetDocuments();
  }

  ngOnInit(): void {
    //this.documentsAux = [];
    this.ProAlm = {};
    this.selectedTipDoc = {};
    this.blocked = true;
    this.loading = true;
    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
    this.adminUser = 'etene';
    this.listarUsuarioCargos(this.currentUser.username);
    this.getUsuarioResolutions(this.currentUser.username);
    this.listarProcesos(this.adminUser);
    this.listarTipoDocumentos();
    this.listarDocEspecificos();
    this.listarPermisos();
    this.listarOficinas();
    this.adicionaAños();
    this.blocked = false;
    this.docDialog = false;
    this.docDialogDetail = false;
    this.profile = {
      userProfile: {
        name: this.currentUser.username,
        email: this.currentUser.username+'@crea.fin.ec'
      }
    }

    this.listTipoAuth = [
      {label: 'JERARQUICO', value : '1'},
      {label: 'NO JERARQUICO', value : '2'}
    ];

    this.listProtectReg = [
      {label: 'Fisico', value: '1'},
      {label: 'Digital', value: '2'},
    ];
    this.listUbiProtect = [
      {label: 'Servidores Virtuales', value: '1', active : '2'},
      {label: 'No Aplica', value: '2', active : '1'},
    ];
    this.listTieRet= [
      {label: '10 Años / 15 años', value: '1'},

    ];
    this.listDispFin= [
      {label: 'Conservar y Archivar', value: '1'},
    ];
    this.listIdentProce= [
      {label: 'Crítico', value: '1'},
      {label: 'No Crítico', value: '2'},
    ];
    this.listGenPro= [
      {label: 'Producto', value: '1'},
      {label: 'Servicio', value: '2'},
      {label: 'Producto y Servicio', value: '3'},
    ];
    this.listTIpCli= [
      {label: 'Interno', value: '1'},
      {label: 'Externo', value: '2'},
      {label: 'Interno y Externo', value: '3'},
    ];
    this.listTipPro= [
      {label: 'No se', value: '1'},
    ];
    this.listLinNeg= [
      {label: 'Microfinanzas', value: '1'},
      {label: 'Minorista', value: '2'},
      {label: 'Compensación de pago', value: '3'},      
      {label: 'Tarjetas', value: '4'},
      {label: 'Tesorería Tradicional', value: '5'},
      {label: 'Comercial', value: '6'},      
      {label: 'Microfinanzas y Minorista', value: '7'},
      {label: 'No Aplica', value: '8'},
    ];

    this.listResponsable= [
      {label: 'Certificación', value: 'Certificación'},
      {label: 'Elaboración', value: 'Elaboración'},
      {label: 'Revisión', value: 'Revisión'},      
      {label: 'Aprobación', value: 'Aprobación'},
    ];
  }

  adicionaAños(){ 
    var year = new Date().getFullYear();
      this.years.push(year.toString());
      for (var i = 1; i < 15; i++) {
        this.years.push( (year - i).toString());
      }
  } 

  SetDocuments() {
    this.documents = this.documentsAux;
    console.log("SET DOCUMENTOS: ",this.documents);
//console.log(this.currentUser)
    /*this.documents.forEach(element => {
      element.fecha_documento = new Date(element.fecha_documento);
    });

    console.log(this.documents);*/
    /*console.log(this.documents.sort((a, b) => {
      if (new Date(a.fecha_documento).getTime() > new Date(b.fecha_documento).getTime()){
        //console.log(a,"1");
        return 1;
      }
      if (new Date(a.fecha_documento).getTime() < new Date(b.fecha_documento).getTime()){
        //console.log(a,"1");
        return -1;
      }
      return 0;
    }));*/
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
            }
          } else {
            console.log("NO TIENE PERMISOS RESOLUCIONES2");
            this.viewResolutions = false;
          }
        },
        error => {
          this.blocked = false;
        });
  }

  listarUsuarioCargos(id_usuario: string) {
    this.listUsuarioCargo = null;
    this.docService.listUsuarioCargos(id_usuario)
      .pipe(first())
      .subscribe(
        data => {
          console.log("Cargo",data);
          this.blocked = false;
          try {
            this.usuarioCargo = data.data[0].id_cargo;
            for (let dato of data.data){
              //console.log(dato);
              this.listUsuarioCargos.push(dato.id_cargo);
            }
            //this.getUltVerDocs(this.listUsuarioCargos);
            this.listarUltimasVersionesDocumentos(this.listUsuarioCargos);
          } catch(e) {
            console.log("ERROR CATCH USUARIO_CARGOS - " + e);
          }
        },
        error => {
          this.blocked = false;
        });
  }

  getUltVerDocs(id_cargo: string[]) {
    this.documents = null;
    var srtBuild = "";
    for (let id of id_cargo){
      srtBuild = srtBuild + "" + id + ",";
    }
    var cargo = srtBuild.substring(0,srtBuild.length-1);
    this.docService.getTotalUltVerDocCargos(this.currentUser.username,cargo)
      .pipe(last())
      .subscribe(
        data => {
          this.totalRecords = data.data;
          this.listarUltimasVersionesDocumentosPag(id_cargo,"1",this.totalRecords.toString());
        },
        error => {
        });
  }

  listarUltimasVersionesDocumentosPag(id_cargo: string[], row_ini: string, row_fin: string) {
    this.documents = null;
    var srtBuild = "";
    for (let id of id_cargo){
      srtBuild = srtBuild + "" + id + ",";
    }
    var cargo = srtBuild.substring(0,srtBuild.length-1);
    this.docService.listUltimaVersionDocumentosCargosPag(this.currentUser.username,cargo,row_ini,row_fin)
      .pipe(last())
      .subscribe(
        data => {
          this.documents = data.data;
          this.documentsAux = data.data;
          this.loading = false;
        },
        error => {
          this.loading = false;
        });
  }

  listarUltimasVersionesDocumentos(id_cargo: string[]) {
    this.documents = null;
    var srtBuild = "";
    for (let id of id_cargo){
      srtBuild = srtBuild + "" + id + ",";
    }
    var cargo = srtBuild.substring(0,srtBuild.length-1);
    this.docService.listUltimaVersionDocumentosCargos(this.currentUser.username,cargo)
      .pipe(last())
      .subscribe(
        data => {
          this.documents = data.data;
          this.documentsAux = data.data;
          this.loading = false;
        },
        error => {
          this.loading = false;
        });
  }

  listarVersionesDocumento(id_documento: string) {
    this.versiones = null;
    //console.log('CARGO: ', this.usuarioCargo);
    this.docService.listVersionesDocumento(id_documento, this.usuarioCargo)
      .pipe(first())
      .subscribe(
        data => {
          this.loading = false;
          this.versiones = data.data;
          console.log(this.versiones);
        },
        error => {
          this.loading = false;
          //  console.log("ERROOORRR listVersionesDocumento: ", error);
        });
  }

  listarVersionesDocumentoCargos(id_documento: string) {
    this.versiones = null;
    var srtBuild = "";
    for (let id of this.listUsuarioCargos){
      srtBuild = srtBuild + "" + id + ",";
    }
    var cargo = srtBuild.substring(0,srtBuild.length-1);
    //console.log('CARGO: ', this.usuarioCargo);
    this.docService.listVersionesDocumentoCargos(id_documento, cargo)
      .pipe(first())
      .subscribe(
        data => {
          this.loading = false;
          this.versiones = data.data;
          console.log(this.versiones);
        },
        error => {
          this.loading = false;
          //  console.log("ERROOORRR listVersionesDocumento: ", error);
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
            lista.push({ label: (proc.name), value: proc.id });
          }
          this.listProcesos = lista;
        }
        ,
        error => {
          // console.log('error listProcesos: ', error);
        });
  }

  listarTipoDocumentos() {
    this.listTipoDocumentos = null;
    this.docService.listTypeDoc('')
      .pipe(first())
      .subscribe(
        data => {
          var lista = [];
          for (let type of data.data.items) {
            lista.push({ label: (type.nombre), value: type.id });
          }
          console.log("Lista tipos de documentos:", lista);
          this.listTipoDocumentos = lista;
        },
        error => {
          console.log('error listTipoDocumentos ', error);

        });
  }

  listarAnexos(idDocumento : string) {
    this.listTableAnexos = null;
    this.docService.listarAnexos(idDocumento)
      .pipe(first())
      .subscribe(
        data => {
           this.listTableAnexos = data.data;
           console.log("anexos",this.listTableAnexos )
        },
        error => {
          console.log('error listTipoDocumentos ', error);

        });
  }

  listarDocEspecificos() {
    this.listDocEspecifico = null;
    this.docService.listDocEsp()
      .pipe(first())
      .subscribe(
        data => {
          var lista = [];
          for (let type of data.data.items) {
            lista.push({ label: (type.nombre), value: type.id });
          }
          this.listDocEspecifico = lista;
          console.log('LISTA!!!!!!!!!',this.listDocEspecifico);
        },
        error => {
          console.log('error listDocEspecifico ', error);
        });
  }

  listarPermisos() {
    this.listPermisos = null;
    this.docService.listPermisos()
      .pipe(first())
      .subscribe(
        data => {
          var lista = [];
          for (let type of data.data.items) {
            lista.push({ label: (type.nombre), value: type.id });
          }
          this.listPermisos = lista;
          //console.log("PERMISOS: ", this.listPermisos);
        },
        error => {
          console.log('error listPermisos ', error);
        });
  }

  listarOficinas(){
    this.listOficinas = null;
    this.docService.getAgenciasGdc()
      .pipe(first())
      .subscribe(
          data => {
            var lista = [];
            for (let type of data.data) {
              lista.push({ label: (type.NOMBRE), value: type.ID });
            }
              this.listOficinas = lista;
          },
          error => {
            console.log("ERROOOOOOORRRRRRR: "+error);
          });
  }

  //LAZY TABLE
  loadDocuments(event: LazyLoadEvent) {
    //console.log(JSON.stringify(event));
    /*this.loading = true;*/
  }

  /*loadFilters(){
    this.dt.filter('1','id_tipodocumento', 'equals');
    this.SetDocuments();
  }*/

  clear(table: Table) {
    table.clear();
    localStorage.removeItem('statefilter-local');
    this.documents = this.documentsAux;
    this.selectedYears = [];
    this.selectedanio = '';
  }

  verificarFiltros(filtros: any){
    var filters = JSON.parse(filtros);
    console.log(filters);
    
    if (filters.filters.asunto.value != null || filters.filters.id_proceso.value != null ||
      filters.filters.id_tipodocumento.value != null || filters.filters.num_documento.value != null) {
        //console.log('ENTRAAAAAAA');
        this.SetDocuments();
    }
  }

  searchName(lista: any[], index: string): string {
    //console.log(lista, index);
    //console.log(index);
    var name = "";
    if (lista != null && index != null && index != '0' && index !='') 
    {
      name = lista.filter(t => t.value == index)[0].label;
    }
    return name;
  }

  filterDate(event, tabla: Table, campo: string) {
    //No esta obteniendo bien las fechas iniciales 
    this.documents = this.documentsAux;
    var inicio = this.datePipe.transform(this.dateFilters[0], 'yyyy-MM-dd');
    var fin = this.datePipe.transform(this.dateFilters[1], 'yyyy-MM-dd');
    if (fin != null) {
      this.documents = this.documents.filter(function (filtro) {
        return filtro.fecha_documento > inicio && filtro.fecha_documento < fin
      });
    }
  }


  filterYear(event) {    
    this.documents = this.documentsAux;
    this.documents=this.documents.filter(ob => this.selectedYears.includes(this.datePipe.transform(ob.fecha_documento,'yyyy')));  
  }  
  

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
          path = document.documento.path;
          console.log(filename);
        }else{
          nameFile = document.documento.filename;
          filename = document.documento.filename;
          path = document.documento.path;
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
        path = document.path;
    }

    var extension = filename.substring(filename.lastIndexOf('.'),filename.length).toLowerCase();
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

  //Metodo de Formato
  viewDocumentFormato(document: any) {
    console.log('imprime el path y la el filename',document.path , ' ',  document.filename);
    this.descargarArchivo(document.path, document.filename); //DESCARGA ARCHIVO
  }

  //METODO QUE OBTIENE EL ARCHIVO PARA LA DESCARGA
  descargarArchivo(path: string, filename: string) {
    //console.log(`${path}${filename}`);
    this.docService.descargarDocumento(`${path}${filename}`)
      .pipe(first())
      .subscribe(
        data => {
          this.blocked = false;
          //console.log("ARCHIVO GENERADO CORRECTAMENTE");
          var file = new Blob([data], { type: 'application/*' });
          var fileURL = URL.createObjectURL(file);
          var anchor = document.createElement("a");
          anchor.download = filename;
          anchor.href = fileURL;
          anchor.click();
        },
        error => {
          this.blocked = false;
          Swal.fire({
            icon: 'warning',
            //title: 'Oops...',
            text: (`No se encontró el archivo ${filename}`),
            timer: 4000
          });
        });
  }

  viewDetailDocument(document: any) {
    //console.log(document);
    this.docDialogDetail = true;
    this.document = document;

    this.SelectedProtectReg = this.listProtectReg.find(e=>e.value == Number(this.document.proteccion_reg));
    this.SelectedUbiProtect = this.listUbiProtect.find(e=>e.value == Number(this.document.ubicacion_proteccion));
    this.SelectedTieRet = this.listTieRet.find(e=>e.value == Number(this.document.tiempo_retencion));
    this.SelectedDispFin = this.listDispFin.find(e=>e.value == Number(this.document.disp_final));

    this.SelectedIdentProce = this.listIdentProce.find(e=>e.value == Number(this.document.ident_proceso));
    this.SelectedGenPro =this.listGenPro.find(e=>e.value == Number(this.document.genera_proceso));
    this.SelectedTIpCli = this.listTIpCli.find(e=>e.value == Number(this.document.tipo_cliente));
    this.SelectedTipPro= this.listTipPro.find(e=>e.value == Number(this.document.tipo_proceso));
    this.SelectedLinNeg= this.listLinNeg.find(e=>e.value == Number(this.document.linea_negocio));

    this.listarAnexos(this.document.id_documento);

  }

  hideDialog() {
    this.docDialog = false;
    //this.queryInp.nativeElement.value = '';
    //console.log('SEARCH: ', this.queryInp.nativeElement.value);
  }

  hideDialogDetail() {
    this.docDialogDetail = false;
  }

  getDocumentExpanded(document, expanded) {
    if (!expanded) {
      this.loading = true;
      //this.listarVersionesDocumento(document.id_documento);
      this.listarVersionesDocumentoCargos(document.id_documento);
    }

  }


  openSearch2(event){
    console.log('entro aca');
    this.router.navigate(['boards/reso/search2']);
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

  handleChange(e) {   
    this.index = e.index;
  }

}
