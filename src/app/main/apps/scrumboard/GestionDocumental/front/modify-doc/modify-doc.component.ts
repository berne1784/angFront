import { DatePipe } from '@angular/common';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { PdfViewerComponent } from 'ng2-pdf-viewer';
import { PDFDocumentProxy, PDFProgressData, PDFSource } from 'pdfjs-dist';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Table } from 'primeng/table';
import { first } from 'rxjs/operators';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { SicService } from 'src/app/_services/sic.service';
import Swal from 'sweetalert2';
import { ListDocsService } from '../../servicios/list-docs.service';

import { AdminSicService } from '../../../AdministracionSic/services/admin-sic.service';
import { Form, FormBuilder, FormControl, FormGroup, Validators, FormsModule  } from '@angular/forms';

@Component({
  selector: 'app-modify-doc',
  templateUrl: './modify-doc.component.html',
  styleUrls: ['./modify-doc.component.scss']
})
export class ModifyDocComponent implements OnInit {

  titlePage: String;

  blocked: boolean;
  loading: boolean;
  displayButtonRestaurar: boolean;
  displayButtonDarDeBaja: boolean;
  docDialog: boolean;
  docDialogDetail: boolean;
  docDialogDetailModificar : boolean;
  submitted: boolean;
  
  existsData: Boolean = false;

  //INICIO DE MODIFICACION BC
  //Modificado por Bernardo Cuzco
  //Fecha: 14/08/2023
  nivelAcceso : any;
  nivelAccesoSeleccionado : any;
  viewDialogCargoTemp: boolean;
  docDialogModificaSeq: boolean;
  
  listTable: any = []; //LISTA DE TODOS LOS USUARIOS
  listCargos: any = []; // LISTA DE TODOS LOS CARGOS
  listCargosTemp: any = []; // LISTA DE TODOS LOS CARGOS TEMPORALES
  listCargosSelTemp: any = []; // LISTA DE TODOS LOS CARGOS TEMPORALES SELECCINADOS PARA ASIGNAR AL USUARIO
  listSelectedCargosTemp: any = []; //LISTA DE LOS CARGOS TEMPORALES SELECCIONADOS EN EL PickLis Y DATATABLE
  listSelectedCargos: any = []; //LISTA DE LOS CARGOS SELECCIONADOS EN EL PickLis
  registro_cargo_temp: any;
  listUsuarioCargoTemp: any[]; // LISTA DE LOS CARGOS TEMPORALES ASIGNADOS A UN USUARIO

  listLugares: any = []; // LISTA DE TODOS LOS LUGARES
  listUsuarioLugar: any[]; // LISTA DE LOS LUGARES ASIGNADOS A UN USUARIO
  listSelectedLugar: any = []; //LISTA DE LOS LUGARES SELECCIONADOS EN EL PickLis
  listEditLugar: any = []; // LISTA DE LUGARES PARA EDITAR  

  listPermisosTmp: any[];
  selectedPermiso : any;
  inputValue: string;
  isDisabled : boolean = false;

  listCargoVersionDocumento: any = []; //LISTA los cargos de documento seleccionado
  //listCargoVersionDocumentoSeleccionado: any = []; //LISTA los cargos de documento seleccionado
  registro : any;

  listAccesoEspecialUsuario: any[];
  //registroPermisoCargo : any;
  //splitVersion [] : any;
  selectedObj: any;

  defaultDate: Date;
  form1: FormGroup;

  id: string;
  nombre: string;

  nivelAccesoObj : any;
  optionNivelAcceso = 0;
  idNivelAcceso : any;

  listTableSaveModificacion: any = []; //LISTA DE TODOS LOS USUARIOS
  //FINAL DE MODIFICACION DE BC
  document: any;
  currentUser: any;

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

  @ViewChild(PdfViewerComponent) private pdfComponent: PdfViewerComponent;
  @ViewChild('queryInp') queryInp: ElementRef;

  constructor(
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
    private datePipe: DatePipe,
    private docService: ListDocsService,
    private authenticationService: AuthenticationService,
    //INICIO MODIFICADO  POR BERBNARDO CUZCO
    public service:AdminSicService,
    //FIN MODIFICADO  POR BERBNARDO CUZCO
    public SicService: SicService,
    ) {
      this.docDialog = false;
      this.docDialogDetail = false;
      this.blocked = false;
      this.titlePage = 'MODIFICAR DOCUMENTOS';
     }

  ngOnInit(): void {
    
    this.nivelAcceso = {};
    this.listEstadosDoc = [
      {label: 'VIGENTE', value: '1'},
      {label: 'NO VIGENTE', value: '2'}
    ];

    this.blocked = true;
    this.loading = true;
    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
    console.log('USUARIO!!', this.currentUser);
    this.listarDocumentosUsuario(this.currentUser.username);
    this.listarProcesos('etene');
    this.listarTipoDocumentos();
    this.listarDocEspecificos();
    this.listarPermisos();
    this.blocked = false;
    this.docDialog = false;
    this.docDialogDetail = false;
    this.submitted = false;
    //this.getUsuarios();
    //this.getCargos();
    this.getLugares();    
    this.listSelectedCargosTemp = [];
    this.listCargoVersionDocumento = [];
    //this.listCargoVersionDocumentoSeleccionado = [];
    this.listAccesoEspecialUsuario = [];
    this.registro = {};
    this.nivelAccesoSeleccionado = {};
    //this.nivelAccesoSeleccionado.label = this.document.descNivelAcceso;
    //console.log('opcionBD: '+this.nivelAccesoSeleccionado);

    //this.nivelAccesoSeleccionado=="undefined" ? this.document.descripcionPermiso : "";

    //this.selectedPermiso = this.listPermisos.find(e=>e.id == Number(this.document.ID_PERMISO));
    //console.log('itemPermisoSeleccionado: '+this.selectedPermiso);
    
    console.log('Tamaño Lista Cargo: '+this.listCargos.length);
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
    //this.docService.listDocumentosUsuario(usuario)
    this.docService.listDocumentosUsuarioJSON(usuario)
      .pipe(first())
      .subscribe(
        data => {
          //console.log(data.data);
          this.documents = data.data;
          this.filteredValues = this.documents; //iguala el filtro
          this.existsData = true;
          this.loading=false;
          //console.log('VALORESSSSSSS');
          //console.log(this.documents);
        },
        error => {
          this.loading=false;
          this.existsData = false;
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
          console.log(">>>>>: ");
          for (let type of data.data.items) {
            lista.push({ label: (type.nombre), value: type.id});
            //console.log("valor: ", type);
          }
          this.listPermisos = lista;
          console.log("PERMISOS: ", this.listPermisos);
        },
        error => {
          console.log('error listPermisos ', error);
          
        });
  }

  /*
  searchName (lista : any[], index : string) : string {
    //console.log('index de detalle documento', index);
    var name = "";
    if (index!=""){
      if (lista != null && index != null && index != '0' && index !='') {
        name = lista.filter(t => t.value == index)[0].label;
        //console.log('nameLista: '+name);
        
      }
    }
    return name;
  }
  */

  searchName(lista: any[], index: string): string {
    let name = "";
    if (index && lista && lista.length > 0 && index !== '0') {
      const filtered = lista.filter(t => t.value == index);
      if (filtered.length > 0) {
        name = filtered[0].label; // Solo accede si existe un elemento
      } else {
        //console.warn(`No se encontró un elemento con value == ${index}`);
      }
    }
    return name;
  }

  //causa = this.searchName(this.listCausaATM, this.ingresoForm3.get('causaAtm') == null ? '' : this.ingresoForm3.get('causaAtm').value);
  filterDate(event , tabla : Table, campo: string){
    tabla.filter(this.datePipe.transform(event, 'yyyy-MM-dd'), campo ,'equals');
  }

  viewDocument(document : any){
    var extension = document.filename.substring(document.filename.lastIndexOf('.'),document.filename.length);
    var posicion = document.filename.lastIndexOf('/');
    var nombre = document.filename.substring( posicion + "/".length , document.filename.length );
    
    if (extension === '.pdf') {

      var fileURL = null;
      this.docService.descargarDocumento(`${document.path}${document.filename}`)
      .pipe(first())
      .subscribe(
          data => {
              var file = new Blob([data], {type: 'application/pdf'});
              fileURL = URL.createObjectURL(file);
              this.pdfSrc = fileURL;
              this.docDialog = true;
          },
          error => {
              console.log("ERROOOOOOORRRRRRR viewDocument: "+error);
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
            console.log("ERROOOOOOORRRRRRR descargarArchivo: "+error);
            Swal.fire({
                icon: 'warning',
                //title: 'Oops...',
                text: (`No se encontró el archivo ${filename}`),
                timer: 4000
            });

        });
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
    console.log('id_permiso: '+this.document.id_permiso+'doc: '+document.id_permiso+'id_doc'+document.id_documento);
  }

  // on your component class declare
  onFilter(event, dt) { 
    this.filteredValues = event.filteredValue; 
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
    this.docService.getReporteDocumentos(listDocs).subscribe(resp => {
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
    this.docService.getReporteDocumentosExcel(listDocs).subscribe(resp => {
      //console.log(resp);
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

  //INICIO DE MODIFICACION POR BERNARDO CUZCO
  viewDetailDocumentModify(document: any, element: any){
    console.log(document);
    console.log(element);
    console.log(new Date(document.fecha_creacion));
    if (document.estado == 1) {
      this.displayButtonDarDeBaja = false;
      this.displayButtonRestaurar = false;
    } else {
      this.displayButtonDarDeBaja = false;
      this.displayButtonRestaurar = false;
    }
    if(document.ID_PERMISO!=3)
        this.isDisabled = true;
      else
      this.isDisabled = false;

    //this.listarAuditoriaDoc(document.id_documento);
    //this.docDialogDetail = true;
    this.docDialogDetailModificar = true;
    // * destructuracion de objetos
    const {fecha_documento, ...resto} = document;
    // * destructuracion de array
    const [anio, mes, dia] = fecha_documento.split('-')

    // * dstructuracion del objeto y se modifica la propiedad fecha_creacion
    this.document = {
      ...resto,
      fecha_documento: fecha_documento ? new Date(+anio, (+mes) - 1, +dia) : new Date()
    };
    
    this.defaultDate = new Date();
    
    var splitVersion = document.version.split('.');
    this.getListaAccesoCargoByVersionDocumento(document.id_documento, document.id_version, splitVersion[1], splitVersion[2]);
    //this.getCargos();
    this.getCargosPermisos();
    this.getUsuariosActivos();
    this.getListaUsuarioEspecialByVersionDocumento(document.id_version);
    
  }
/*
  selectAction(){
    for(let elem of this.listCargosSelTemp){
      let existe = false;
      for(let selCargo of this.listSelectedCargosTemp){
          if (selCargo.id_cargo === elem.id_cargo) {
            existe = true;
            break;
          }
      }
      console.log('Ingresa aqui');
      if(!existe){
        var cargo = {};
        cargo["id_cargo"]=elem.id_cargo;
        cargo["cargo"]=elem.cargo;
        cargo["codigo_sucursal"]='';
        cargo["fdesde"]=this.defaultDate;
        cargo["fhasta"]=new Date("2999-12-31");
        cargo["observacion"]=elem.observacion;
        var listaCopy = Object.assign([],this.listSelectedCargosTemp);
        listaCopy.push(cargo);
        setTimeout(() => {
          this.listCargosTemp = this.listCargosTemp.filter(val => val.id_cargo !== elem.id_cargo);
          this.listSelectedCargosTemp = Object.assign([],listaCopy);
        }, 500);
      }
    }
  }

  deSelectAction(){
    //console.log(this.selectedObj);
    let i = this.listSelectedCargosTemp.indexOf(this.selectedObj);
    let cargoRemove = this.listSelectedCargosTemp.splice(i,1);
    //Cargar los cargos seleccionados anteriormente
    this.listCargosTemp = Object.assign([],this.listCargos);
    for(let elem of this.listSelectedCargosTemp){
      this.listCargosTemp = this.listCargosTemp.filter(val => val.id_cargo !== elem.id_cargo);
    }
    this.listCargosSelTemp = []; //vacia los seleccionados
  }
*/
  checkCargosTemp(): boolean {
    var err = false;
    this.listSelectedCargosTemp.length == 0 ? err = true : err = false;
    return err;
  }

  listarUsuarioCargoTemporal(id_usuario: string) {
    //this.listSelectedCargos = [];
    this.service.listUsuarioCargoTemporal(id_usuario)
      .pipe(first())
      .subscribe(
        data => {
          this.blocked = false;
          var listaOrig = [];
          var lista = [];
          for (let cargo of data.data) {
            var cargoTmp = {};
            cargoTmp['id_usuario_cargo']=cargo['id_usuario_cargo'];
            cargoTmp['id_cargo']=cargo['id_cargo'];
            cargoTmp['cargo']=cargo['nombre'];
            cargoTmp['codigo_sucursal']=cargo['codigo_sucursal'];
            cargoTmp['sucursal']=cargo['sucursal'];
            cargoTmp['fdesde']=new Date(cargo['fdesde']);
            cargoTmp['fhasta']=new Date(cargo['fhasta']);
            cargoTmp['estado']=cargo['estado'];
            cargoTmp['observacion']=cargo['observacion'];
            //console.log(cargoTmp);
            let cargoTemp2 = Object.assign({},cargoTmp);
            //console.log(cargoTemp2['estado']);
            if(cargoTemp2['estado']==='N' || cargoTemp2['estado']==='I'){
              lista.push(cargoTemp2);
              listaOrig.push(cargoTmp);
              this.listCargosTemp = this.listCargosTemp.filter(val => val.id_cargo !== cargo.id_cargo);
            }
          }
          this.listUsuarioCargoTemp = Object.assign([],listaOrig);
          this.listSelectedCargosTemp = Object.assign([],lista);
          this.registro_cargo_temp["cargos"] = this.listSelectedCargosTemp;
          console.log('Cargos disponibles BC:'+this.listSelectedCargosTemp);
         },
        error => {
          this.blocked = false;
          console.log('error listUsuarioCargoTemporal ', error);
        });
  }
/*
  getUsuarios() {
    this.loading = true;
    this.listTable = [];
    this.blocked = true;
    this.service.listUsuariosCargo()
      .pipe(first())
      .subscribe(
        data => {
          //console.log("USUARIOS: ", data.data);
          this.listTable = data.data;
          this.loading = false;
          this.blocked = false;
        },

        error => {
          this.listTable = [];
          this.blocked = false;
          this.loading = false;
          console.log("ERROOOOOOORRRRRRR: " + error);
        });
  }
*/
  getCargos() {    
    this.listCargos = [];    
    this.service.listCargos()
      .pipe(first())
      .subscribe(data => {
          for (let cargo of data.data) {
            var registro_cargo = {};
            registro_cargo['id_cargo'] = cargo.id_cargo;
            registro_cargo['cargo'] = cargo.nombre;
            registro_cargo['estado'] = 'N';
            registro_cargo['id_permiso'] = this.document.ID_PERMISO;
            registro_cargo['id_documento'] = this.document.id_documento;
            registro_cargo['id_version'] = this.document.id_version;
            this.listCargos.push(registro_cargo);
          }
          
          this.listCargosTemp = Object.assign([],this.listCargos);
      },
      error => {
        this.listCargos = [];
        //this.blocked = false;
        console.log("ERROOOOOOORRRRRRR getCargos: " + error);
      });
      console.log('LISTA DE CARGOS ');
      console.log(this.listCargos)
  }

  getLugares() {
    this.blocked = true;
    this.listLugares = [];
    this.listSelectedLugar = [];
    this.service.getSucursales()
      .pipe(first())
      .subscribe(data => {
        //console.log("Lugares:", data);
        if (data.error == 'Ok') {
          for (let lugar of data.data) {
            var registro_lugar = {};
            registro_lugar['codigo_sucursal'] = lugar.codigo + '';
            registro_lugar['sucursal'] = lugar.nombre;
            this.listLugares.push(registro_lugar);
          }
        }
        this.blocked = false;
      },
      error => {
        this.listCargos = [];
        this.blocked = false;
        console.log("ERROOOOOOORRRRRRR getLugares: " + error);
      });
  }

  hideDialogDetailModificar() {
    this.docDialogDetailModificar = false;
    this.listarDocumentosUsuario(this.currentUser.username);
    this.submitted = false;
  }
  

  checkCargos(): boolean {
    var err = false;
    this.listSelectedCargos.length == 0 ? err = true : err = false;
    return err;
  }

  onChangePermisos(event) {
        
    //this.document.id_permiso = this.nivelAccesoSeleccionado.id;
    console.log('datos event: '+event.value.id);
    console.log('nivelAcceso: '+this.nivelAccesoSeleccionado.value);
    this.selectedPermiso = [];
    this.document.PERMISOSCARGO = [];
    this.document.descNivelAcceso = this.nivelAccesoSeleccionado.label;
    
    //console.log("nivel acceso seleccionado: ",this.document.descNivelAcceso, '', this.document.id_permiso);
    
    /*if (event.value.permisos_adicionales == 'S'){
      this.selectedPermiso = true;
    }
    this.document.ID_PERMISO = event.value.id;
    this.selectedPermiso = this.listPermisos.find(e=>e.id == Number(this.document.ID_PERMISO));
    console.log('aqui usuario actual: '+this.currentUser.username,'username:');   
   */
  }
/*
    // Make the PickList not multiple
    onMoveElementSelect(event): void {
      if (this.listSelectedCargos){
        this.listSelectedCargos.splice(0,this.listSelectedCargos.length - 1)
      }
      //this.getCargos();
      for (let itemCargo of this.listSelectedCargos) {
        //console.log('Cargo: ', itemCargo);
        this.listCargos = this.listCargos.filter(val => val.id_cargo !== itemCargo.id_cargo);
      }
    }
  
    // Make the PickList not multiple
    onMoveAllElementsSelect(event): void {
      this.listCargos = this.listSelectedCargos.splice(0,this.listSelectedCargos.length);
    }
*/

getCargosPermisos() {  
  this.listCargos = [];  
  this.docService.listCargosPermisos()
    .pipe(first())
    .subscribe(data => {
        for (let cargo of data.data) {
          var registro_cargo = {};
          registro_cargo['id_cargo'] = cargo.id_cargo;
          registro_cargo['cargo'] = cargo.cargo;
          registro_cargo['estado'] = cargo.estado;          
          registro_cargo['id_documento'] = this.document.id_documento;
          registro_cargo['id_permiso'] = cargo.id_permiso;
          registro_cargo['id_permiso_documento'] = this.document.ID_PERMISO;
          this.listCargos.push(registro_cargo);
        }
        //this.blocked = false;
        this.listCargosTemp = Object.assign([],this.listCargos);
    },
    error => {
      this.listCargos = [];
      //this.blocked = false;
      console.log("ERROOOOOOORRRRRRR getCargosPermisos: " + error);
    });
    //console.log('LISTA DE CARGOS ');
    //console.log(this.listCargos)
}

    getListaAccesoCargoByVersionDocumento(documento : any, version: any, versionMenor:any, revision:any){
      this.listCargoVersionDocumento = [];      
      this.docService.listCargosByVersionDocumentos(documento,version,versionMenor,revision)
        .pipe(first())
        .subscribe(
          data => {            
            for(let cargoDocumento of data.data)
            {
              //console.log(cargoDocumento);
              var registro = {};
              registro['id_cargo'] = cargoDocumento.id_cargo;
              registro['cargo'] = cargoDocumento.cargo;
              registro['estado'] = cargoDocumento.eliminado;
              registro['id_permiso'] = cargoDocumento.id_permiso;
              registro['id_documento'] = cargoDocumento.id_documento;
              registro['id_version'] = cargoDocumento.id_version;
              registro['id_permiso_documento'] = this.document.ID_PERMISO;

              console.log('Datos nuevos: '+cargoDocumento.id, ':',cargoDocumento.nombre);
              this.listCargos = this.listCargos.filter(val => val.id_cargo !== cargoDocumento.id_cargo);
              this.listCargoVersionDocumento.push(registro);
              
            }           
          },
          error => {
            this.listCargoVersionDocumento = [];
            this.loading=false;
            this.existsData = false;
            console.log("ERROOOORRRRR ListarDocumentosUsuario: ", error);
          });
          //console.log('LISTA DE CARGOS EN METODO: getListaAccesoCargoByVersionDocumento ');
          console.log(this.listCargos);
    }

    getUsuariosActivos() {
      this.listTable = [];
      
      //this.blocked = true;
      this.docService.listUsuarios()
        .pipe(first())
        .subscribe(
          data => {
            //console.log("USUARIOS: ", data.data);
            //this.listTable = data.data;
            for(let usrAsignado of data.data)
            {
              //console.log(cargoDocumento);
              var registro = {};
              registro['id_usuario'] = usrAsignado.id_usuario;
              registro['usuario'] = usrAsignado.usuario;

              
              
              
              //console.log('DLISTTABLE***********: '+this.listTable);              
              this.listTable.push(registro);
            }
            console.log('getUsuariosActivos: '+this.listTable.length);      
          },
          error => {
            this.listTable = [];
            //this.blocked = false;
            //this.loading = false;
            console.log("ERROOOOOOORRRRRRR getUsuariosActivos: " + error);
          });
    }

    getListaUsuarioEspecialByVersionDocumento(version: any){
      this.listAccesoEspecialUsuario = [];      
      this.docService.listUsuarioEspecialByVersionDocumentos(version)
        .pipe(first())
        .subscribe(
          data => {            
            for(let usrAsignado of data.data)
            {
              //console.log(cargoDocumento);
              var registro = {};
              registro['id_usuario'] = usrAsignado.id_usuario;
              registro['usuario'] = usrAsignado.usuario;             
              console.log('Datos UsuAsignado: '+usrAsignado.id_usuario, ':',usrAsignado.usuario);
              console.log('DLISTTABLE***********: '+this.listTable);
              this.listTable = this.listTable.filter(val1 => val1.id_usuario !== usrAsignado.id_usuario);
              console.log('DLISTTABLE: '+this.listTable.length);
              this.listAccesoEspecialUsuario.push(registro);
            }           
          },
          error => {
            this.listAccesoEspecialUsuario = [];
            this.loading=false;
            this.existsData = false;
            console.log("ERROOOORRRRR ListarDocumentosUsuario: ", error);
          });
          //console.log('LISTA DE CARGOS EN METODO: getListaAccesoCargoByVersionDocumento ');
          console.log(this.listCargos);
    }

    guardarModificacion(){
      var splitVersion = this.document.version.split('.');     
      this.idNivelAcceso = this.nivelAccesoSeleccionado.value==null ? this.document.ID_PERMISO : this.nivelAccesoSeleccionado.value;
      console.log('id_permiso--------------- ',this.idNivelAcceso);

      this.confirmationService.confirm({      

        message: '¿Esta seguro de realizar esta acción?',
        header: 'Confirmación',
        icon: 'pi pi-exclamation',
        accept: () =>{
          
          this.docService.getConsultaNombreDocumento(this.document.num_documento).pipe(first()).subscribe(

              data => {
                this.blocked=false;
                this.docService.saveModificacionDocumento(this.currentUser.username, this.document.num_documento, this.document.asunto, this.document.id_documento, 
                  splitVersion[0].toString(), splitVersion[1].toString(), splitVersion[2].toString(), 
                  this.document.fecha_documento, this.idNivelAcceso, 
                  this.document.id_version, this.document.fecha_version,
                  this.listAccesoEspecialUsuario, this.listCargoVersionDocumento)
                  .pipe(first())
                  .subscribe(
                    data => {
                      Swal.fire({
                        icon: 'info',                  
                        text: (`Guardado Correctamente`),
                        timer: 4000
                      });
                      this.loading=false;
                      this.listTableSaveModificacion = data.data;
                    },
                    error => {
                    this.blocked = false;
                    this.loading=false;
                    console.log("ERROOOORRRRR MOFIFIACION DE DOCUMENTOS: ", error);
                    Swal.fire({
                      icon: 'warning',
                      //title: 'Oops...',
                      text: (error),
                      timer: 4000
                    });
                    });

                Swal.fire({
                  icon: 'info',                  
                  text: (`Guardado Correctamente`),
                  timer: 4000
                });
                this.loading=false;
                this.listTableSaveModificacion = data.data;
              },
              error => {
              this.blocked = false;
              this.loading=false;              
              Swal.fire({
                icon: 'warning',
                //title: 'Oops...',
                text: (error),
                timer: 12000,
                showCancelButton: true,  
                confirmButtonText: 'Quiere guardar los cambios',  
                cancelButtonText: 'No, quiero cancelar los cambios'
              }).then((result) => {  
                if (result.value)
                  {  

                    this.blocked=false;
                    this.docService.saveModificacionDocumento(this.currentUser.username, this.document.num_documento, this.document.asunto, this.document.id_documento, 
                    splitVersion[0].toString(), splitVersion[1].toString(), splitVersion[2].toString(), 
                    this.document.fecha_documento, this.idNivelAcceso, 
                    this.document.id_version, this.document.fecha_version,
                    this.listAccesoEspecialUsuario, this.listCargoVersionDocumento)
                      .pipe(first())
                      .subscribe(
                        data => {
                          Swal.fire({
                            icon: 'info',                  
                            text: (`Guardado Correctamente`),
                            timer: 4000
                          });
                          this.loading=false;
                          this.listTableSaveModificacion = data.data;
                        },
                        error => {
                          this.blocked = false;
                          this.loading=false;
                          console.log("ERROOOORRRRR MOFIFIACION DE DOCUMENTOS: ", error);
                          Swal.fire({
                            icon: 'warning',
                            //title: 'Oops...',
                            text: (error),
                            timer: 4000
                          });
                        });
                          //Swal.fire(  
                          //  'Deleted!',  
                          //  'Your imaginary file has been deleted.',  
                          //  'success'  
                            
                          //)  
                  } else if (result.dismiss === Swal.DismissReason.cancel) {  
                        Swal.fire(  
                          'Cancelled',  
                          'Your imaginary file is safe :)',  
                          'error'  
                        )  
                      }  
                    });
                    }
                  
                    );
        }
      });
    }

    //////////////////////////////// VALIDO 
    ////////////////////////////////
    guardarModificacionpp(){
      var splitVersion = this.document.version.split('.');      
      //console.log('Datos de documentos*****: '+this.document.id_documento+':', splitVersion[0]+':', splitVersion[1]+':', splitVersion[2]);
      //console.log('valor array: ',this.listCargoVersionDocumento);
      //console.log(this.listAccesoEspecialUsuario);
      //console.log(this.listCargoVersionDocumento);
      console.log('id_permiso--------------- ',this.document.ID_PERMISO);
      var idNivelAcceso = this.nivelAccesoSeleccionado.value!=null ? this.document.ID_PERMISO : this.nivelAccesoSeleccionado.value;
      console.log('id_permiso--------------- ',this.document.ID_PERMISO);

      this.confirmationService.confirm({
        message: '¿Esta seguro de realizar esta acción?',
        header: 'Confirmación',
        icon: 'pi pi-exclamation',
        accept: () =>{
          this.blocked=false;
          this.docService.saveModificacionDocumento(this.currentUser.username, this.document.num_documento, this.document.asunto, this.document.id_documento, 
            splitVersion[0].toString(), splitVersion[1].toString(), splitVersion[2].toString(), 
            this.document.fecha_documento, this.nivelAccesoSeleccionado.value!=null ? this.document.ID_PERMISO : this.nivelAccesoSeleccionado.value, 
            this.document.id_version, this.document.fecha_version,
            this.listAccesoEspecialUsuario, this.listCargoVersionDocumento)
            .pipe(first())
            .subscribe(
              data => {
                Swal.fire({
                  icon: 'info',                  
                  text: (`Guardado Correctamente`),
                  timer: 4000
                });
                this.loading=false;
                this.listTableSaveModificacion = data.data;
              },
              error => {
              this.blocked = false;
              this.loading=false;
              console.log("ERROOOORRRRR MOFIFIACION DE DOCUMENTOS: ", error);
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
 
    //////////////////////////////////////////////////////////
    //////////////////////////////////////////////////////////

  //FIN DE MODIFICACION POR BERNARDO CUZCO

}


