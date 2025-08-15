import { Component, ElementRef, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { LazyLoadEvent } from 'primeng/api';
import { first } from 'rxjs/operators';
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
import { MessageService,ConfirmationService } from 'primeng/api';
import { ViewSDKClient } from '../../servicios/sdk-adobe.service';
import { Dialog } from 'primeng/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { toUpper } from 'lodash';

@Component({
  selector: 'app-aprob-ver',
  templateUrl: './aprob-ver.component.html',
  styleUrls: ['./aprob-ver.component.scss'],
  providers: [MessageService,ConfirmationService],
  encapsulation: ViewEncapsulation.None
})

export class AprobVerComponent implements OnInit {
  rowGroupMetadata: any;
  btnAPR:boolean;//POR APROBAR
  btnREC:boolean;//RECHAZAR
  btnRCT:boolean;//RECTIFICAR
  btnREF:boolean;//REFUTAR
  btnENR:boolean;//ENVIAR RECORDATORIO--

  titlePage: String;

  blocked: boolean;
  loading: boolean;
  docDialog: boolean;
  docDialog2: boolean;
  docDialogDetail: boolean;

  document: any;
  currentUser: any;
  customers:any[];
  documents: any[];
  aprobadores: any[];
  versiones: any[];
  listProcesos: any[];
  listTipoDocumentos: any[];
  listDocEspecifico: any[];
  listPermisos: any[];
  listObservaciones: any[];
  listAnexos: any[];
  listDocumentos: any[];
  listDocsSelected: any[]=[];
  listDocsViewed: any[]=[];
  selectedDocuments: any;

  usuarioCreador : string;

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
  num_documento_tmp: any;
  estado_tmp: any;
  hasEdition: boolean;
  documentosAux = [];

  tipos: any[];
  selectedTipo: any[];

  @ViewChild(PdfViewerComponent) private pdfComponent: PdfViewerComponent;
  @ViewChild('queryInp') queryInp: ElementRef;
  @ViewChild('dt') dt: Table;
  constructor(
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
    private datePipe: DatePipe,
    private docService: ListDocsService,
    private authenticationService: AuthenticationService,
    private viewSDKClient: ViewSDKClient,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.docDialog = false;
    this.docDialogDetail = false;
    this.blocked = false;
    this.titlePage = 'APROBACIÓN';

    this.tipos = [
      { name: "Aprobados", code: "APR" },
      { name: "Rechazados", code: "REC" },
      { name: "Pendientes", code: "PEN" }
    ];
  }

  ngOnInit(): void {
    this.num_documento_tmp = this.route.snapshot.paramMap.get('documento');
    this.estado_tmp = this.route.snapshot.paramMap.get('estado');

    this.blocked = true;
    this.loading = true;
    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
    //console.log("usuario", this.currentUser.fullName.toUpper());
    this.currentUser.username = this.currentUser.username;
    //this.currentUser.username = 'lgarzon';
    this.listarDocumentosSeguimiento(this.currentUser.username);
    this.updateRowGroupMetaData();
    this.listarProcesos('etene');
    this.listarTipoDocumentos();
    this.listarDocEspecificos();
    this.listarPermisos();
    this.blocked = false;
    this.docDialog = false;
    this.docDialogDetail = false;
    this.profile = {
      userProfile: {
        name: this.currentUser.username,
        email: this.currentUser.username+'@crea.fin.ec'
      }
    }
   // this.tipos = [];
  }


  async cambiarEstado(estado : string){
    //captura los elementos seleccionados del multiSelect
    var listSelEst = Object.assign([],this.selectedTipo);
    console.log(this.document);
    console.log(estado);
    if (estado=='RCT'){
      this.router.navigate(["boards/36/add/upload-component/"+(this.document.documento.tipo == '1' ? 'DOC' : 'REG')+"/"+this.document.documento.num_documento+"/"+estado]);
    }else if (estado=='APR' || estado=='REC' || estado=='REF'){
      var textoAccion = '';
      if (estado=='APR'){
        textoAccion = 'Aprobar';
      }else{
        textoAccion = 'Rechazar';
      }
      const { dismiss: dismiss, isDismissed: isDismissed, isConfirmed: isConfirmed } = await Swal.fire({
      //const { value: observaciones, dismiss: dismiss, isDismissed: isDismissed, isConfirmed: isConfirmed } = await Swal.fire({
        //input: 'textarea',
        //titleText: 'Observaciones',
        //inputPlaceholder: 'Ingrese las observaciones...',
        //inputAttributes: {
        //  'aria-label': 'Ingrese las observaciones'
        //},
        titleText: 'Está seguro de ' + textoAccion + ' esta acta?',
        showCancelButton: true,
        confirmButtonText: 'Aceptar',
        cancelButtonText: 'Cancelar',
        //inputValidator: (value) => {
        //  if (!value && estado != 'APR') {
        //    return '¡Ingrese las observaciones!'
        //  }
        //}
      })

      var registro:any;
      if(estado=='REF'){
        //BUSCA EL REGISTRO DEL RECHAZO PARA REFUTAR
        registro = this.documents.find(e=>(e.documento.num_documento == this.document.documento.num_documento && e.estado == 'REC'));
      }else{
        //BUSCA EL REGISTRO CON LA INFORMACION DEL NIVEL PARA CAMBIAR DE ESTADO
        registro = this.documents.find(e=>(e.usuario_nivel == this.currentUser.username && e.documento.num_documento == this.document.documento.num_documento));
      }
      
      console.log(registro);

      if (isConfirmed){    
        var data: any = {
          id_documento: this.document.documento.id_documento,
          id_version: this.document.documento.id_version,
          num_documento : this.document.documento.num_documento,
          estado: estado,
          usuario_creacion : this.currentUser.username,
          nivel : registro.nivel,
          //observaciones : observaciones,
          observaciones : '',
          usuario_nivel:registro.usuario_nivel
        }

        await this.cambiarEstadoSeguimiento(data);
        //this.docDialogDetail = false;
        this.loading = true;
        await this.listarDocumentosSeguimiento(this.currentUser.username);
        this.selectedTipo = Object.assign([],listSelEst);
        this.filterTipo(event);

        console.log(data);

        //console.log(observaciones);
      }else{
        console.log("CANCELADO");
      }
    }
  }

  async cambiarEstadoAPR(estado : string){ //Aprobacion masiva
     //captura los elementos seleccionados del multiSelect
     var listSelEst = Object.assign([],this.selectedTipo);
    console.log(estado);
    var listDocsNotView: any[]=[];
    if (estado=='APR'){

      if (this.listDocsSelected.length>0){
      }else{
        //Mensaje de error
        Swal.fire({
          icon: 'info',
          title: 'Oops...',
          text: ('No ha seleccionado documentos para aprobar!!!'),
          //timer: 4000
        });
        return;
      }

      //console.log("Documentos visualizados!!!",this.listDocsViewed);
      /*if (this.listDocsViewed.length>0){
      }else{
        //Mensaje de error
        Swal.fire({
          icon: 'info',
          title: 'Oops...',
          text: ('No ha visualizado los documentos seleccionados para aprobar!!!'),
          //timer: 4000
        });
        return;
      }*/

      var textoAccion = 'Aprobar';
      //Antes de cambiar el estado verifica que se haya visualizado el archivo
      /*this.listDocsSelected.forEach(item => {
        if (this.listDocsViewed.indexOf(item["documento"]["num_documento"])==-1){
          listDocsNotView.push(item["documento"]["num_documento"]); //Documentos no visualizados
        }
      });*/

      if (listDocsNotView.length>0){
        var listaHTML = '';
        listDocsNotView.forEach(item => {
          listaHTML = listaHTML + '<ul>' + item + '</ul>';
        });
        //Mensaje de error
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          html: ('Los documentos: <br/>' + listaHTML + '<br/>no han sido visualizados!!!'),
          //timer: 4000
        });
        return;
      }

      var listaHTML = '';
      this.listDocsSelected.forEach(item => {
        listaHTML = listaHTML + '<ul>' + item["documento"]["num_documento"] + '</ul>';
      });

      const { dismiss: dismiss, isDismissed: isDismissed, isConfirmed: isConfirmed } = await Swal.fire({
        titleText: 'Está seguro de ' + textoAccion + ' estas acta(s)?',
        html: listaHTML,
        showCancelButton: true,
        confirmButtonText: 'Aceptar',
        cancelButtonText: 'Cancelar',
        //footer: '<a href>Why do I have this issue?</a>'  
      })

      if (isConfirmed){
        var docs = Object.assign([],this.documents);
        for(let doc of this.listDocsSelected){
          var registro:any;
          //BUSCA EL REGISTRO CON LA INFORMACION DEL NIVEL PARA CAMBIAR DE ESTADO
          registro = docs.find(e=>(e.usuario_nivel == this.currentUser.username && e.documento.num_documento == doc.documento.num_documento));
        
          console.log(registro);
            
            var data: any = {
              id_documento: doc.documento.id_documento,
              id_version: doc.documento.id_version,
              num_documento : doc.documento.num_documento,
              estado: estado,
              usuario_creacion : this.currentUser.username,
              nivel : registro.nivel,
              //observaciones : observaciones,
              observaciones : '',
              usuario_nivel:registro.usuario_nivel
            }
            await this.cambiarEstadoSeguimientoAPR(data);
        }
        this.listDocsSelected = [];
        this.listDocsViewed = [];
        Swal.fire({
          icon: 'info',
          //title: 'Oops...',
          text: (`Operación realizada correctamente`),
          timer: 4000
        });
        this.docDialogDetail = false;
        this.loading = true;
        await this.listarDocumentosSeguimiento(this.currentUser.username);
            this.selectedTipo = Object.assign([],listSelEst);
            this.filterTipo(event);
            //console.log(observaciones);
      }else{
        console.log("NO HA CONFIRMADO LOS DOCUMENTOS PARA APROBAR");
      }
    }
  }

  filterTipo(event) 
  {    
    this.documents=this.documentosAux;    
    if(this.selectedTipo.length>0)
    {
      this.documents=this.documents.filter(ob => this.selectedTipo.includes(ob.estado));  
    }
  }  

  async usuarioCreacion(idDocumento : number){
    await this.docService.usuarioCreacion(idDocumento.toString())
      .then(
        data => {
          this.usuarioCreador = data.data[0].usuario;
        },
        error => {
          console.log("ERROOOORRRRR listUltimaVersionDocumento: ", error);
        });
  }


  async listarDocumentosSeguimiento(username : string){
    this.documents = null;
    this.listObservaciones = null;
    await this.docService.listarDocumentosSeguimiento(username)
      .then(
        data => {
          this.listObservaciones = [];
          this.documents = data.data;
          this.documentosAux=this.documents;
          this.loading=false;
        },
        error => {
          this.loading=false;
          console.log("ERROOOORRRRR listUltimaVersionDocumento: ", error);
        });
  }

  async cambiarEstadoSeguimiento(data){
    this.loading = true;
    this.documents = null;
    this.listObservaciones = null;
    await this.docService.cambiarEstadoSeguimiento(data)
      .then(
        data => {
          console.log(data);
          this.loading = false;
          this.docDialogDetail = false;
          Swal.fire({
            icon: 'info',
            //title: 'Oops...',
            text: (`Operación realizada correctamente`),
            timer: 4000
          });
          //this.listObservaciones = [];
          //this.documents = data.data;
          //this.loading=false;
        },
        error => {
          this.loading=false;
          console.log(error);
          Swal.fire({
            icon: 'error',
            //title: 'Oops...',
            text: (`A ocurrido un error al cambiar el estado`),
            timer: 4000
          });
        });
  }

  async cambiarEstadoSeguimientoAPR(data){
    this.loading = true;
    this.documents = null;
    this.listObservaciones = null;
    await this.docService.cambiarEstadoSeguimiento(data)
      .then(
        data => {
          console.log(data);
          this.loading = false;
         },
        error => {
          this.loading=false;
          console.log(error);
        });
  }

  async enviarRecordatorios(estado: String){
    console.log(this.document);
    console.log(estado);
    this.blocked = true;
    var data = {
      estado : estado,
      usuario_creacion: this.currentUser.username,
      num_documento: this.document.documento.num_documento,
      observaciones: '',
      id_documento: this.document.documento.id_documento,
      usuario_nivel: '',
      asunto: this.document.documento.asunto,
      tipo: (this.document.documento.tipo ? 'DOCUMENTO' : 'REGISTRO'),
    };

    await this.docService.enviarRecordatorios(data).then(resp=>{
      console.log(resp);
      if(resp.error=='Ok'){
        Swal.fire({
          icon: 'info',
          //title: 'Oops...',
          text: (`Se envió correctamente el recordatorio`),
          timer: 4000
        });
        this.blocked = false;

      }else{
        Swal.fire({
          icon: 'error',
          //title: 'Oops...',
          text: (`A ocurrido un error al enviar el recordatorio`),
          timer: 4000
        });
        this.blocked = false;
      }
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
    this.docService.listTypeDoc('')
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

  //LAZY TABLE
  loadDocuments(event : LazyLoadEvent){
    console.log(JSON.stringify(event));
    /*this.loading = true;*/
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
    tabla.filter(this.datePipe.transform(event, 'dd/MM/yyyy'), campo ,'equals');
  }


  
  async viewDetailDocument(document: any){
    /*console.log(document);
    console.log(this.documents);
    var nivel = this.documents.find(e=>(e.usuario_nivel == this.currentUser.username && e.documento.num_documento == document.documento.num_documento));
    console.log(nivel);*/
    console.log("documento",document);
    this.docDialogDetail = true;
    this.document = document;    
    this.cargarListaArchivos();

    await this.usuarioCreacion(this.document.documento.id_documento);

    var estado = this.rowGroupMetadata[document.documento.num_documento].status;
    //console.log("aquiiiiiiiiiiiiiiiiiii",this.rowGroupMetadata[document.documento.num_documento]);
    var listObs: any[] = document.lista_obs;// this.documents.filter(e=> e.documento.num_documento == document.documento.num_documento);

    //console.log("lista: ",listObs);
    this.listObservaciones = [];

    listObs.forEach(e=>{
      console.log("cada observacion",e);
      this.listObservaciones.push({usuario : e.usuario_modificacion , estado : e.estado, observaciones : e.observaciones, fecha : e.fecha_creacion});      
    });

    console.log("observaciones",this.listObservaciones);

    if(estado=='POR APROBAR'){
      this.btnAPR = true;
      this.btnREC = true;
      this.btnRCT = false;
      this.btnREF = false;
      this.btnENR = false;
    }else if(estado=='RECHAZADO'){
      this.btnAPR = false;
      this.btnREC = false;
      if (this.usuarioCreador == this.currentUser.username)
      {
        this.btnRCT = true;
        this.btnREF = true;
        this.btnENR = false;
      }
      else
      {
        this.btnENR = true;
      }     
    }else if(estado=='EN ESPERA' || estado=='ESPERAR CORRECIÓN' || estado=='ESPERA CAMBIO DE ADMINISTRADOR'){
      this.btnAPR = false;
      this.btnREC = false;
      this.btnRCT = false;
      this.btnREF = false;
      this.btnENR = true;
      
    }else if(estado=='APROBADO'){
      this.btnAPR = false;
      this.btnREC = false;
      this.btnRCT = false;
      this.btnREF = false;
      this.btnENR = false;
      
    }
  }
  
  onSort() {
    this.updateRowGroupMetaData();
  }

  async cargarListaArchivos(){
    this.listAnexos = [];
    this.listDocumentos = [];
    this.hasEdition = false;

    await this.docService.getListFiles(this.document.documento.num_documento,this.document.documento.id_documento, '%', 'E').then(resp=>{
      //console.log("EDIT: ",resp);  
      if(resp.data.length>0){
        this.hasEdition = true;
      }
    });

    await this.docService.getListFiles(this.document.documento.num_documento,this.document.documento.id_documento, '%', this.hasEdition ? 'E' : 'P').then(resp=>{
      //console.log("PRINCIPAL: ",resp);  
      this.listDocumentos = resp.data;

    });
    await this.docService.getListFiles(this.document.documento.num_documento,this.document.documento.id_documento, '%', 'A').then(resp=>{
      console.log("ANEXOS: ",resp); 
      this.listAnexos = resp.data;
    });
  }

  updateRowGroupMetaData() {
      this.rowGroupMetadata = {};
      var status = "";
      var procesados:any[] = [];
      var bandera:boolean = false;
      var cont = 1;
      console.log("archivos", this.documents);
      if (this.documents) {
          for (let i = 0; i < this.documents.length; i++) {
              let rowData = this.documents[i];
              let num_documento = rowData.documento.num_documento;
              let usuario_nivel = rowData.usuario_nivel;
              let nivel = rowData.nivel;
              let estado = rowData.estado;

              var lista:any[] = this.documents.filter(e=> (e.documento.num_documento == num_documento));
              var listaPendientes:any[] = this.documents.filter(e=> (e.documento.num_documento == num_documento && e.estado == 'PEN'));
              var listaAprobados:any[] = this.documents.filter(e=> (e.documento.num_documento == num_documento && e.estado == 'APR'));
              var listaRechazados:any[] = this.documents.filter(e=> (e.documento.num_documento == num_documento && e.estado == 'REC'));

              if (!bandera){
                if(listaRechazados.length>0){            
                  var listaRechazados1:any[] = this.documents.filter(e=> ((e.documento.num_documento == num_documento) && (e.estado == 'REC') && (e.documento.usuario_creacion = this.currentUser.username)));

                  if(listaRechazados1.length>0){
                    status = "RECHAZADO"//RECHAZADO
                  }else{
                    //console.log("2");
                    status = "ESPERAR CORRECCIÓN"//RECHAZADO
                  }
                }else if(listaAprobados.length>0 && listaRechazados.length==0){                  
                  if((this.currentUser.username == usuario_nivel) && (Number(nivel) == (listaAprobados.length+1)) ){
                    status = "POR APROBAR"//POR APROBAR
                    bandera = true;
                  }else{
                    if(listaAprobados.length == lista.length){
                      status = "APROBADO"//EN ESPERA
                    }
                    else{
                      
                      status = "EN ESPERA"//EN ESPERA
                    }
                  }
                }else if(listaPendientes.length == lista.length){
                  if((this.currentUser.username == usuario_nivel  && (Number(nivel) == (listaAprobados.length+1)))){
                    status = "POR APROBAR"//POR APROBAR
                    bandera = true;
                  }else{
                    status = "EN ESPERA"//EN ESPERA
                  }
                }
              }

              if(cont==lista.length){
                bandera = false;
                cont = 0;
              }

              if (i == 0) {
                this.rowGroupMetadata[num_documento] = { index: 0, size: 1, status : status };
              }
              else
              {
                let previousRowData = this.documents[i - 1];
                let previousRowGroup = previousRowData.documento.num_documento;
                if (num_documento === previousRowGroup){
                  this.rowGroupMetadata[num_documento].status=status;
                  this.rowGroupMetadata[num_documento].size++;
                }else{
                  this.rowGroupMetadata[num_documento] = { index: i, size: 1, status : status };
                }                      
              }
              cont++;
        }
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
            console.log("ERROOOOOOORRRRRRR: "+error);
            Swal.fire({
                icon: 'warning',
                //title: 'Oops...',
                text: (`No se encontró el archivo ${filename}`),
                timer: 4000
            });

        });
  }

  viewDocument(document : any,tipo)
  {
    //tipo=='FULL_SCREEN';    
    var nameFile = "";
    var filename = "";
    var path = "";    
    var listaAprobados:any[] = this.documents.filter(e=> (e.documento.num_documento == document.num_documento && e.estado == 'APR'));
    if(this.hasEdition){
      nameFile = document.filename;
      filename = document.filename;
      path = document.path;
    }
    else if(listaAprobados.length>0)
    {
      //document = this.documents.find(e=>((e.documento.num_documento = document.num_documento) && (e.estado == 'APR') && (e.nivel == listaAprobados.length)));
      //console.log(document);
      if(document.documento!=undefined)
      {        
        if(document.documento.filename_edited!="")
        {
          nameFile = document.documento.filename_edited;
          filename = document.documento.filename_edited;
          path = document.documento.path;
          console.log(filename);
        }
        else  if(document.documento.filename_signed!="")
        {
          nameFile = document.documento.filename_signed;
          filename = document.documento.filename_signed;
          path = document.documento.path;
          console.log(filename);
        }
        else
        {
          nameFile = document.documento.filename;
          filename = document.documento.filename;
          path = document.documento.path;
          console.log(filename);
        }        
      }
      else 
      {
        nameFile = document.filename;
        filename = document.filename;
        path = document.path;
      }      
    }
    else
    {
      if(document.documento!=undefined)
      {
        if(document.documento.filename_edited!='')
        {
          nameFile = document.documento.filename_edited;
          filename = document.documento.filename_edited;
          path = document.documento.path;
        }
        else  if(document.documento.filename_signed!='')
        {
          nameFile = document.documento.filename_signed;
          filename = document.documento.filename_signed;
          path = document.documento.path;
        }
        else
        {
          nameFile = document.filename;
          filename = document.filename;
          path = document.path;
        }
      }
      else
      {
        nameFile = document.filename;
        filename = document.filename;
        path = document.path;
      }

    }

    var extension = filename.substring(filename.lastIndexOf('.'),filename.length);
    var posicion = filename.lastIndexOf('/');
    var nombre = filename.substring( posicion + "/".length , filename.length ); 
    if (extension === '.pdf') 
    {
      var fileURL = null;
      this.docService.descargarDocumento(`${path}${nameFile}`)
      .pipe(first())
      .subscribe(
          data => {
              var file = new File([data],filename, {type: 'application/pdf'});
              fileURL = URL.createObjectURL(file);
              //En memoria guarda los documentos visualizados
              if (this.listDocsViewed){ //Almacena los documentos visualizados
                if(this.listDocsViewed.indexOf(document.num_documento)==-1){
                  this.listDocsViewed.push(document.num_documento);
                }
              }else{

                this.listDocsViewed.push(document.num_documento);
              }
              if(this.viewSDKClient.fileDownload!=undefined && (this.viewSDKClient.fileDownload.name == filename)){
                this.showPdf("pdf-div2", this.viewSDKClient.fileDownload,tipo);
                console.log("EXISTEN CAMBIOS");
                //console.log(this.viewSDKClient.fileDownload.name);
                //console.log(document.filename);
              }else{
                console.log("NO EXISTEN CAMBIOS");
                this.showPdf("", file,tipo)
              } 
              //this.pdfSrc = fileURL;
              if(tipo=='FULL_SCREEN'){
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
    } 
    else 
    {
      Swal.fire({
        icon: 'info',
        html: `No es posible visualizar <b>${nombre}</b>.¿Desea descargar el archivo?`,
        showCancelButton: true,
        confirmButtonText: `Descargar`,
        cancelButtonText: `Cerrar`
      }).then((result) => {
        if (result.isConfirmed) {
            if (!this.listDocsViewed.length){ //Almacena los documentos visualizados
              this.listDocsViewed.unshift(document.num_documento);
            }else{
              this.listDocsViewed.push(document.num_documento);
            }
            this.descargarArchivo(path, filename); //DESCARGA ARCHIVO
        }
      });
    }
  }


  editDocument(document : any,tipo)
  {
    var pasaDocumentos ={ 
    "id_documento" : document.id_documento,
    "id_version" : document.id_version,
    "num_documento" : document.num_documento};
    //let console= 
    window.open(`${window.location.origin}/boards/37/doc/${JSON.stringify(pasaDocumentos)}`, "_blank");
  }

  async showPdf(div, file, tipo){    
    this.viewSDKClient.ready().then(() => {
      if (this.isValidPDF(file)) {
          const fileName = file.name;
          //console.log(fileName);
          const reader = new FileReader();
          reader.onloadend = e => {
              const filePromise = Promise.resolve(e.target.result);
              //tipo='FULL_SCREEN';
              
              if(tipo=='FULL_SCREEN'){
                console.log("archivo",filePromise);
                //this.viewSDKClient.previewFileUsingFilePromise(div,{}, filePromise, fileName, this.profile).then(e=>{console.log(e);}); 
                //this.viewSDKClient.previewFile(div,{}, fileName).then(e=>{console.log(e);}); 
                this.docDialog=true; 
              }else{                
                this.viewSDKClient.previewFileUsingFilePromise(null,{embedMode: "LIGHT_BOX"}, filePromise, fileName, this.profile,false).then(e=>{console.log(e);}); 
              }
                     
          };
          reader.readAsArrayBuffer(file);
      }
    });    
  }

  async saveModification(){
    if(this.viewSDKClient.fileDownload!=undefined){
      Swal.fire({
        icon: 'info',
        html: `Se encontro cambios en el archivo ¿Desea guardar el archivo modificado?`,
        showCancelButton: true,
        confirmButtonText: `Guardar`,
        cancelButtonText: `Cancelar`
      }).then((result) => {
        if (result.isConfirmed) {
          this.blocked = true;
          //console.log(this.viewSDKClient.fileDownload)
          //console.log(this.document)

          const formData = new FormData();
          var fileupload: File = this.viewSDKClient.fileDownload;

          formData.append('tipo_archivo',"E");
          formData.append('file', fileupload, fileupload.name);
          formData.append('id_documento', this.document.documento.id_documento);
          formData.append('id_version',  this.document.documento.id_documento);
          formData.append('usuario_crea', this.currentUser.username);
          formData.append('order', "1");
          formData.append('listFlow',"{}");
          formData.append('isEdit',"N");

         // console.log(formData);

          this.docService.uploadDocumentos(formData)
            .then(
              data => {
                Swal.fire({
                  icon: 'info',
                  //title: 'Oops...',
                  text: (`Archivo modificado cargado correctamente`),
                  timer: 4000
                });
                console.log('DATA:  ', data);
                this.listarDocumentosSeguimiento(this.currentUser.username);
                this.cargarListaArchivos();
                this.blocked = false;
                this.viewSDKClient.fileDownload = undefined;
              },
              error => {
                console.log("error: " + error);
                this.blocked = false;
              });
        }
      });
      
    }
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

  showDialogMaximized(event, dialog: Dialog) {
    //dialog.maximized = false;
    dialog.maximize();
  }
  hideDialog() {
    this.docDialog = false;
    //this.queryInp.nativeElement.value = '';
    console.log('SEARCH: ', this.queryInp.nativeElement.value);
  }

  hideDialogDetail() {
    this.docDialogDetail = false;    
  }

}
