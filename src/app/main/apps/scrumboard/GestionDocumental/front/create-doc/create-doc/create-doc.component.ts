import { DatePipe } from '@angular/common';
import { Component, OnInit,HostListener, ViewEncapsulation, ViewChild, Renderer2  } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ConfirmationService } from 'primeng/api';
import { MessageService } from 'primeng/api';
import { FileUpload } from 'primeng/fileupload';
import { first } from 'rxjs/operators';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { ListDocsService } from '../../../servicios/list-docs.service';
import Swal from 'sweetalert2';
import { fuseAnimations } from 'src/@fuse/animations';
import { CreateDocService } from '../service/create-doc.service';
import { ViewSDKClient } from '../../../servicios/sdk-adobe.service';
import { OrderList } from 'primeng/orderlist';
import { ThrowStmt } from '@angular/compiler';
import { OverlayPanel } from 'primeng/overlaypanel';
import { Console } from 'console';
import { AesCriptography } from 'src/app/security/aes-criptography';

@Component({
  selector: 'app-create-doc',
  templateUrl: './create-doc.component.html',
  styleUrls: ['./create-doc.component.scss'],
  animations   : fuseAnimations,
  providers: [MessageService,ConfirmationService],
})
export class CreateDocVerComponent implements OnInit {

  @ViewChild('op', {static: false}) over: OverlayPanel;

  selectedDocumento:any;
  isNewVersion: boolean;
  checkedAuth: boolean;
  disableAddBtn: boolean;
  blocked: boolean;
  docDialog: boolean;
  docDialogPermisos: boolean;
  docDialogNV: boolean;
  titlePage: String;
  currentUser: any;
  readOnly: boolean;
  isNew: boolean;
  listDocumentsUpload: any;
  listFileUpload: any;
  listFileDigUpload: any;
  selectedDocs: any[];
  selectedTipDoc : any;
  selectedTipoVersion:any;
  selectedPermiso : any;
  totalRecords: number=2;
  document : any;
  documents : any[];
  documentsFiles: any[];
  siglasTipDoc : string;
  siglasProcesos : string;

  listProcesos: any[];
  listDivision: any[];
  listFlow: any[];
  listTipoDoc: any[];
  listDocEsp: any[];
  listPermisos: any[];
  listOficinas: any[];
  listPermisosCargos : any[];
  listTipoVersion: any[];
  selectedPermisosCargos : any[];

  listProcesosTmp: any[];
  listTipoDocTmp: any[];
  listDocEspTmp: any[]
  listPermisosTmp: any[];
  results : any[];

  titulo: string;
  submitted: boolean;
  isSelectedTipoDoc: boolean;
  mostrarLibro : boolean;

  selectedPro:any;
  selectedProTipDocEsp:any;
  selectedAgencia:any;

  padre: any;

  numero_documento: string;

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

  SelectedTipoAuth: any;
  SelectedProtectReg: any;
  SelectedUbiProtect : any;
  SelectedTieRet: any;
  SelectedDispFin: any;
  SelectedIdentProce: any;
  SelectedGenPro: any;
  SelectedTIpCli: any;
  SelectedTipPro: any;
  SelectedLinNeg: any;
  SelectedFlujo: any;
  SelectedUser: any;
  SelectedresponsableDe: any;
  UserProceso :any;

  nombre_flujo: string;
  flujosDocumentos : string[];

  index:number = 0;
  ProAlm: any;
  pdfSrc:any;
  profile:any;

  num_documento_tmp: any;
  estado_tmp: any;
  tipo_tmp: any;

  isEdit: boolean;

  id_flujo_cab: String;
  checkedDoc:boolean;

  procesoDefault : string;

  flujoEliminado : boolean = false;
  numFlujosEliminados : number = 0;
  

  @ViewChild('orderlist', {static: false}) orderList: OrderList;
  user: string;
  constructor(
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
    private docService: ListDocsService,
    private authenticationService: AuthenticationService,
    private datePipe: DatePipe,
    private route: ActivatedRoute,
    private router: Router,
    private CreateDocService: CreateDocService,
    private viewSDKClient: ViewSDKClient,
    private renderer:Renderer2,
    

  ) {
    this.docDialog = false;
    this.blocked = false;
    this.titlePage = 'CREACIÓN DOCUMENTO';
  }

  @HostListener('window:focus', ['$event'])
  onFocus(event: 	FocusEvent): void {

    this.blocked = false;


  }

  @HostListener('window:blur', ['$event'])
  onBlur(event: 	FocusEvent): void {

    this.blocked = true;


  }

  ngOnInit(): void {
    this.disableAddBtn = false;
    this.isEdit = false;
    this.tipo_tmp = this.route.snapshot.paramMap.get('tipo');
    this.num_documento_tmp = this.route.snapshot.paramMap.get('documento');
    this.estado_tmp = this.route.snapshot.paramMap.get('estado');

    this.padre = [{
      icon: "add_box",
      id: "ND",
      idPadre: "0",
      image: "",
      name: "Nuevo Documento",
      orden: "1",
      uri:0
    },
    {
      icon: "edit",
      id: "NV",
      idPadre: "0",
      image: "",
      name: "Nueva Versión",
      orden: "2",
      uri:0
    },
    {
      icon: "arrow_back",
      id: "BACK",
      idPadre: "0",
      image: "",
      name: "REGRESAR",
      orden: "3",
      uri:0
    }];

    this.listTipoVersion = [
      {label: 'CAMBIO TOTAL DE VERSIÓN', value: 'T'},
      {label: 'CAMBIO PARCIAL DE VERSIÓN', value: 'P'},
      {label: 'EDITAR VERSIÓN', value: 'E'}
    ];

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
      {label: 'Certificacion', value: 'Certificacion'},
      {label: 'Elaboracion', value: 'Elaboracion'},
      {label: 'Revision', value: 'Revision'},      
      {label: 'Aprobacion', value: 'Aprobacion'},
    ];

    this.listFlow = [];
    this.selectedTipDoc = {};
    this.checkedAuth = false;
    this.mostrarLibro = false;
    this.blocked = true;
    this.listFileDigUpload = [];
    if(this.CreateDocService.listFiles == undefined){
      this.router.navigate(['boards/36/add/upload-component']);
    }
    this.uploadsDocuments(this.CreateDocService.listFiles);
    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
    this.user = 'etene';
    //console.log(this.currentUser);

    this.readOnly = false;

    this.isNew = false;
    this.docDialog = false;
    this.listDocumentsUpload = null;
    this.listFileUpload = null;


    this.listarProcesos('etene');
    this.listarTipoDocumento();
    this.getFlujos();
    //this.listarDocumentoEspecifico();
    this.listarPermisos();
    this.listarCargos();
    this.blocked = false;
    this.onReorder("");

    this.profile = {
      userProfile: {
        name: this.currentUser.username,
        email: this.currentUser.username+'@crea.fin.ec'
      }
    }

    if(this.num_documento_tmp!=undefined && this.estado_tmp!=undefined && this.tipo_tmp != undefined){
      this.isEdit = true;
      this.openNew('D');
      this.getDocumentByNum(this.num_documento_tmp);
    }

    this.selectedTipDoc.exige_flujo='N';
  
  }

  cambio(e){
    if (e.id == 'ND'){
      this.openNew('D');
    }else if (e.id == 'NV'){
      //  this.openNV();
      this.openNew('V');
    }else if (e.id == 'BACK'){
      if(this.isEdit){
        this.CreateDocService.listFiles = undefined;
        this.router.navigate(["boards/36/add/upload-component/"+this.tipo_tmp+"/"+this.num_documento_tmp+"/"+this.estado_tmp]);
      }else{
        this.router.navigate(['boards/36/add/sel-type-component']);
      }
      
    }
  }

 
 // this.numFlujosEliminados=this.numFlujosEliminados +1;

  //GUARDA TRANSACCIONAL DEL DOCUMENTO
  async saveUploadDocument() {
    var ID_DOCUMENTO='0';
    var ID_VERSION='0';
    //console.log(JSON.stringify(this.document));
    console.log(this.listFileDigUpload);
    if (this.checkedAuth || this.selectedTipDoc.exige_flujo=='S'){
      if (this.listFlow.length==0 && !this.flujoEliminado ){
        this.messageWarning('Error','No esta definido un flujo para el Tipo Documento seleccionado')
        return;
      }
    }
    console.log(this.selectedTipDoc);
    
    var fecha_documento = null;
    var anio = null;
    this.submitted = true;
    this.siglasProcesos = (this.listProcesos.filter(f => this.document.ID_PROCESO === f.id))[0].siglas_proceso;
    //this.isSelectedTipoDoc = (Object.entries(this.selectedTipDoc).length === 0);
    
    if (!this.document.FECHA_DOCUMENTO || !this.document.ID_PROCESO || !this.selectedTipDoc || (Object.entries(this.selectedTipDoc).length === 0)
      || !this.document.ID_PERMISO || !this.document.ASUNTO || !this.document.RESUMEN ) {
        
        this.messageService.add({severity:'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000});
        return;
    }
    
    if (this.listFileDigUpload.length == 0) {
      this.messageService.add({ severity: 'warn', summary: 'Información', detail: 'Falta adjuntar el Archivo', life: 5000 });
      return;
    }
    console.log(this.document.FECHA_DOCUMENTO);

    try{
      fecha_documento  = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "dd/MM/yyyy");
      anio = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "yyyy");
    }catch{
      var d = (this.document.FECHA_DOCUMENTO+"").split('/');
      var fecha = new Date(d[2]+"/"+d[1]+"/"+d[0]);
      console.log(fecha);
      fecha_documento = this.document.FECHA_DOCUMENTO;
      anio = fecha.getFullYear();
    }
    

    if (this.document.ID_PROCESO=='JEF'){
      this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.selectedAgencia.SIGLAS}-${this.selectedAgencia.NUMERO}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${anio}`;
    }else {
      if(this.selectedTipDoc.siglas=='FO'){
        this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.siglasProcesos}-${this.zfill(Number(this.document.SECUENCIA), 3)}`;
      }else{
        this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.siglasProcesos}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${anio}`;
      }
      
    }

    this.document.FECHA_CREACION = this.datePipe.transform(Date.now(), "dd/MM/yyyy HH:mm:ss");
    this.document.FECHA_DOCUMENTO = fecha_documento;
    this.document.USUARIO_CREACION = this.currentUser.username;
    console.log(this.SelectedFlujo);
    let flujoTmp:any = {};
    if (this.checkedAuth){     
      if(this.SelectedFlujo != null){
        //console.log("SELECTED FLUJO: ",this.SelectedFlujo);
        flujoTmp.tipo = this.selectedTipoAuth;//1: JERARQUICO, 2 NO JERARQUICO
        flujoTmp.tipo_flujo = "2";//1: ESPECIFICO, 2: TIPO_DOCUMENTO
        flujoTmp.detalle = this.listFlow;
        flujoTmp.id_flujo_cab = this.id_flujo_cab;
        //flujoTmp = this.SelectedFlujo;
        flujoTmp.isNew = "N";
      }else{
        flujoTmp.tipo = "1";//1: JERARQUICO, 2 NO JERARQUICO
        flujoTmp.tipo_flujo = "1";//1: ESPECIFICO, 2: TIPO_DOCUMENTO
        flujoTmp.detalle = this.listFlow;
        flujoTmp.nombre_flujo = this.document.ASUNTO;//NOMBRE DEL FLUJO ES EL NOMBRE DEL DOCUMENTO
        flujoTmp.isNew = "S";
      }
      console.log("entra a id_tipo_documento: ");
      this.document.FLUJO_AUTORIZACION = flujoTmp;
    }
    this.document.ID_TIPODOCUMENTO = this.selectedTipDoc.id;

    if(this.listFlow.length==0)
    {
      this.listFlow= [];

      if (this.checkedAuth){ //valid que envie en blanco el flujo si se ha cambiado entre si/no
        this.document.FLUJO_AUTORIZACION = flujoTmp;
      }else{
        this.document.FLUJO_AUTORIZACION = null;
      }

    }

    this.document.ESTADO = 1;
    this.document.ELIMINADO = "N";
    this.document.TIPO = "1";
    if(!this.isEdit){
      this.document.VERSION_ACTUAL = '1';
      this.document.VERSION_MENOR = '0';
      this.document.REVISION = '0';
    } 

    this.ProAlm.PROTECCION_REG = this.SelectedProtectReg.value;
    this.ProAlm.UBICACION_PROTECCION = this.SelectedUbiProtect.value;
    this.ProAlm.TIEMPO_RETENCION = this.SelectedTieRet.value;
    this.ProAlm.DISP_FINAL = this.SelectedDispFin.value;

    if(this.selectedTipDoc.id == 5){
      this.ProAlm.IDENT_PROCESO = this.SelectedIdentProce.value;
      this.ProAlm.GENERA_PROCESO = this.SelectedGenPro.value;
      this.ProAlm.TIPO_CLIENTE = this.SelectedTIpCli.value;
      this.ProAlm.TIPO_PROCESO = this.SelectedTipPro.value;
      this.ProAlm.LINEA_NEGOCIO = this.SelectedLinNeg.value;
    }

    this.document.PROTECCION_ALMACENAMIENTO = this.ProAlm;

    if (this.document.PERMISOSCARGO == undefined || this.document.PERMISOSCARGO == null ) this.document.PERMISOSCARGO = [];
    
    console.log('PERMISOS CARGO: ', this.document.PERMISOSCARGO);

    console.log('DOCUMENTO A GUARDAR: ',this.document);
    
    if (this.listFileDigUpload.length > 0) {
      this.confirmationService.confirm({
        message: '¿Esta seguro de realizar esta acción?',
        header: 'Confirmación',
        icon: 'pi pi-exclamation',
        accept: async ()=> {
          this.blocked = true;    
          var cont = 1;    
          var conError = false;
          for (let f of this.listFileDigUpload) {
            let formData = new FormData();
            var fileupload: File = f.file;
            formData.append('tipo_archivo', cont == 1 ? "P" : "A");
            if (cont==1){
              formData.append('data', JSON.stringify(this.document));
            }else{
              formData.append('id_documento', ID_DOCUMENTO);
              formData.append('id_version', ID_VERSION);
            }
            formData.append('file', fileupload, f.filename);
            formData.append('usuario_crea', this.currentUser.username);
            formData.append('order', f.file.order);
            var criptography = new AesCriptography();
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
            let flujo = criptography.encrypt(JSON.stringify(this.listFlow).replace('á',String.fromCharCode(a.charCodeAt(0)))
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
            //formData.append('listFlow',JSON.stringify(flujo));
            if (this.checkedAuth){ //valida que envie un flujo
              formData.append('listFlow',flujo);
            }else{
              formData.append('listFlow',null);
            }
            formData.append('isEdit',(this.isEdit ? 'S' : 'N'));
            console.log(formData);

            await this.docService.saveUploadDocumentos(formData)
              .then(
                data => {
                  console.log('DATA:  ', data);
                  console.log('cont:  ', cont);
                  let jsonObj = JSON.parse(data.data);
                  ID_DOCUMENTO = jsonObj.ID_DOCUMENTO;
                  ID_VERSION = jsonObj.ID_VERSION;
                },
                error => {
                  console.log("error: " + error);
                  conError=true;
                });

            
                cont++;
          }
          if (!conError){
            //this.message();
            this.messageService.add({severity:'success', summary: 'Información', detail: 'GUARDADO CORRECTAMENTE', life: 6000});
            this.docDialog = false;
            this.blocked = false;
          }else{
            this.messageService.add({severity:'warn', summary: 'Información', detail: 'GUARDADO CON ERRORES', life: 6000});
            this.docDialog = false;
            this.blocked = false;

          }
          if(this.isEdit){
            this.router.navigate(["boards/47/aprobacion"]);
          }else{
            this.router.navigate(["boards/GDC"]);
          }
          this.CreateDocService.listFiles = undefined;
        }
      });
    } else {
        this.blocked = false;
        this.messageService.add({ severity: 'warn', summary: 'Información', detail: 'Falta adjuntar el Archivo', life: 5000 });
        return;
    }

  }

  //GUARDA EL DOCUMENTO
  async saveDocument() {
    //console.log(JSON.stringify(this.document));
    console.log(this.listFileDigUpload);
    if (this.checkedAuth || this.selectedTipDoc.exige_flujo=='S'){
      if (this.listFlow.length==0 && !this.flujoEliminado ){
        this.messageWarning('Error','No esta definido un flujo para el Tipo Documento seleccionado')
        return;
      }
    }
    console.log(this.selectedTipDoc);
    
    var fecha_documento = null;
    var anio = null;
    this.submitted = true;
    this.siglasProcesos = (this.listProcesos.filter(f => this.document.ID_PROCESO === f.id))[0].siglas_proceso;
    //this.isSelectedTipoDoc = (Object.entries(this.selectedTipDoc).length === 0);
    
    if (!this.document.FECHA_DOCUMENTO || !this.document.ID_PROCESO || !this.selectedTipDoc || (Object.entries(this.selectedTipDoc).length === 0)
      || !this.document.ID_PERMISO || !this.document.ASUNTO || !this.document.RESUMEN ) {
        
        this.messageService.add({severity:'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000});
        return;
    }
    
    if (this.listFileDigUpload.length == 0) {
      this.messageService.add({ severity: 'warn', summary: 'Información', detail: 'Falta adjuntar el Archivo', life: 5000 });
      return;
    }
    console.log(this.document.FECHA_DOCUMENTO);

    try{
      fecha_documento  = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "dd/MM/yyyy");
      anio = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "yyyy");
    }catch{
      var d = (this.document.FECHA_DOCUMENTO+"").split('/');
      var fecha = new Date(d[2]+"/"+d[1]+"/"+d[0]);
      console.log(fecha);
      fecha_documento = this.document.FECHA_DOCUMENTO;
      anio = fecha.getFullYear();
    }
    

    if (this.document.ID_PROCESO=='JEF'){
      this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.selectedAgencia.SIGLAS}-${this.selectedAgencia.NUMERO}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${anio}`;
    }else {
      if(this.selectedTipDoc.siglas=='FO'){
        this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.siglasProcesos}-${this.zfill(Number(this.document.SECUENCIA), 3)}`;
      }else{
        this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.siglasProcesos}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${anio}`;
      }
      
    }

    this.document.FECHA_CREACION = this.datePipe.transform(Date.now(), "dd/MM/yyyy HH:mm:ss");
    this.document.FECHA_DOCUMENTO = fecha_documento;
    this.document.USUARIO_CREACION = this.currentUser.username;
    console.log(this.SelectedFlujo);
    let flujoTmp:any = {};
    if (this.checkedAuth){     
      if(this.SelectedFlujo != null){
        //console.log("SELECTED FLUJO: ",this.SelectedFlujo);
        flujoTmp.tipo = this.selectedTipoAuth;//1: JERARQUICO, 2 NO JERARQUICO
        flujoTmp.tipo_flujo = "2";//1: ESPECIFICO, 2: TIPO_DOCUMENTO
        flujoTmp.detalle = this.listFlow;
        flujoTmp.id_flujo_cab = this.id_flujo_cab;
        //flujoTmp = this.SelectedFlujo;
        flujoTmp.isNew = "N";
      }else{
        flujoTmp.tipo = "1";//1: JERARQUICO, 2 NO JERARQUICO
        flujoTmp.tipo_flujo = "1";//1: ESPECIFICO, 2: TIPO_DOCUMENTO
        flujoTmp.detalle = this.listFlow;
        flujoTmp.nombre_flujo = this.document.ASUNTO;//NOMBRE DEL FLUJO ES EL NOMBRE DEL DOCUMENTO
        flujoTmp.isNew = "S";
      }
      console.log("entra a id_tipo_documento: ");
      this.document.FLUJO_AUTORIZACION = flujoTmp;
    }
    this.document.ID_TIPODOCUMENTO = this.selectedTipDoc.id;

    if(this.listFlow.length==0)
    {
      this.listFlow= [];
      /*this.listFlow= [...this.listFlow,{nivel: '0', rol: 'AUTOR', usuario_nivel: this.currentUser.fullName, responsable : '', es_autor: 'S'}];

      flujoTmp.tipo = "1";//1: JERARQUICO, 2 NO JERARQUICO
      flujoTmp.tipo_flujo = "1";//1: ESPECIFICO, 2: TIPO_DOCUMENTO
      flujoTmp.detalle = this.listFlow;
      flujoTmp.nombre_flujo = this.document.ASUNTO;//NOMBRE DEL FLUJO ES EL NOMBRE DEL DOCUMENTO
      flujoTmp.isNew = "S";*/

      if (this.checkedAuth){ //valid que envie en blanco el flujo si se ha cambiado entre si/no
        this.document.FLUJO_AUTORIZACION = flujoTmp;
      }else{
        this.document.FLUJO_AUTORIZACION = null;
      }

    }

    this.document.ESTADO = 1;
    this.document.ELIMINADO = "N";
    this.document.TIPO = "1";
    if(!this.isEdit){
      this.document.VERSION_ACTUAL = '1';
      this.document.VERSION_MENOR = '0';
      this.document.REVISION = '0';
    } 

    this.ProAlm.PROTECCION_REG = this.SelectedProtectReg.value;
    this.ProAlm.UBICACION_PROTECCION = this.SelectedUbiProtect.value;
    this.ProAlm.TIEMPO_RETENCION = this.SelectedTieRet.value;
    this.ProAlm.DISP_FINAL = this.SelectedDispFin.value;

    if(this.selectedTipDoc.id == 5){
      this.ProAlm.IDENT_PROCESO = this.SelectedIdentProce.value;
      this.ProAlm.GENERA_PROCESO = this.SelectedGenPro.value;
      this.ProAlm.TIPO_CLIENTE = this.SelectedTIpCli.value;
      this.ProAlm.TIPO_PROCESO = this.SelectedTipPro.value;
      this.ProAlm.LINEA_NEGOCIO = this.SelectedLinNeg.value;
    }

    this.document.PROTECCION_ALMACENAMIENTO = this.ProAlm;

    if (this.document.PERMISOSCARGO == undefined || this.document.PERMISOSCARGO == null ) this.document.PERMISOSCARGO = [];
    
    console.log('PERMISOS CARGO: ', this.document.PERMISOSCARGO);

    console.log('DOCUMENTO A GUARDAR: ',this.document);
    
    if (this.listFileDigUpload.length > 0) {
      this.confirmationService.confirm({
        message: '¿Esta seguro de realizar esta acción?',
        header: 'Confirmación',
        icon: 'pi pi-exclamation',
        accept: async ()=> {
          this.blocked = true;        
          this.docService.save(this.document, 'N')
            .pipe(first())
            .subscribe(
              async data => {
                var cont = 1;
                console.log(data);
                if (data != "" || data != undefined) {
                  var conError = false;
                  var resp = JSON.parse(data.data);
                  console.log('RESPUESTA: ', resp);

                  for (let f of this.listFileDigUpload) {
                    const formData = new FormData();
                    var fileupload: File = f.file;

                    formData.append('tipo_archivo', cont == 1 ? "P" : "A");
                    formData.append('file', fileupload, f.filename);
                    formData.append('id_documento', resp.ID_DOCUMENTO);
                    formData.append('id_version', resp.ID_VERSION);
                    formData.append('usuario_crea', this.currentUser.username);
                    formData.append('order', f.file.order);
                    var criptography = new AesCriptography();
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
                    let flujo = criptography.encrypt(JSON.stringify(this.listFlow).replace('á',String.fromCharCode(a.charCodeAt(0)))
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
                    //formData.append('listFlow',JSON.stringify(flujo));
                    if (this.checkedAuth){ //valida que envie un flujo
                      formData.append('listFlow',flujo);
                    }else{
                      formData.append('listFlow',null);
                    }
                    formData.append('isEdit',(this.isEdit ? 'S' : 'N'));
                    console.log(formData);

                    this.docService.uploadDocumentos(formData)
                      .then(
                        async data => {
                          console.log('DATA:  ', data);
                        },
                        error => {
                          console.log("error: " + error);
                          this.blocked = false;
                        });

                    
                        cont++;
                  }
                  this.docDialog = false;
                  this.blocked = false;
                  if(this.isEdit){
                    this.router.navigate(["boards/47/aprobacion"]);
                  }else{
                    this.router.navigate(["boards/GDC"]);
                  }

                } else {
                  this.messageService.add({ severity: 'warn', summary: 'Información', detail: data.responseMessage, life: 6000 });
                }
              },
              error => {
                this.blocked = false;
                console.log("ERROOOOOOORRRRRRR: " + error);
                Swal.fire({
                  icon: 'warning',
                  text: (error != null ? error : 'HA OCURRIDO UN ERROR'),
                  timer: 4000
                });
              });
        }
      });
    } else {
        this.blocked = false;
        this.messageService.add({ severity: 'warn', summary: 'Información', detail: 'Falta adjuntar el Archivo', life: 5000 });
        return;
    }

  }


  async showPdf(div, file){
    console.log(file);
    this.viewSDKClient.ready().then(() => {
      if (this.isValidPDF(file)) {
          const fileName = file.name;
          console.log(fileName);
          const reader = new FileReader();
          reader.onloadend = e => {
              const filePromise = Promise.resolve(e.target.result);
              /* Helper function to render the file using PDF Embed API. */
              new ViewSDKClient().previewFileUsingFilePromise(div,{embedMode: "LIGHT_BOX"}, filePromise, fileName,this.profile,false).then(()=>console.log("FILE: ",this.viewSDKClient.fileDownload));
              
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

    //GUARDA la Version
  async saveVersion() {
    this.submitted = true;
    
    if (!this.selectedTipoVersion || !this.document.FECHA_DOCUMENTO || !this.document.RESUMEN || !this.selectedPermiso) {
        this.messageService.add({severity:'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000});
        return;
    }

    this.document.FECHA_CREACION = this.datePipe.transform(Date.now(),"dd/MM/yyyy HH:mm:ss");    
    this.document.USUARIO_CREACION = this.currentUser.username;
    this.document.ID_TIPO_VERSION = this.selectedTipoVersion;
    if (this.document.PERMISOSCARGO == undefined || this.document.PERMISOSCARGO == null ) this.document.PERMISOSCARGO = [];
    //this.document.ID_PRO_TIPDOC_ESP = this.selectedProTipDocEsp.id;
    //this.document.ESTADO = 1;
    //this.document.ELIMINADO = 1;
    
    console.log(this.document);

    let item = this.listTipoVersion.find(x => x.value == this.document.ID_TIPO_VERSION)
    var TipoVersion = item ? item.label : null;

    if(this.listFileDigUpload.length>0){
      this.confirmationService.confirm({
        message: '¿Esta seguro de realizar esta acción: (' + TipoVersion +' )?',
        header: 'Confirmación',
        icon: 'pi pi-exclamation',
        accept: () => {
          try{
          this.document.FECHA_DOCUMENTO = this.datePipe.transform(this.document.FECHA_DOCUMENTO,"dd/MM/yyyy");
          } catch{
            this.document.FECHA_DOCUMENTO = this.document.FECHA_DOCUMENTO;
          }
          this.blocked = true;
          this.docService.saveVersion(this.document, 'N')
          .pipe(first())
          .subscribe(
              data => {
                  console.log(data);
                  if (data != "" || data != undefined){
                    var conError = false;
      
                    var resp = JSON.parse(data.data);
                    console.log('RESPUESTA: ',resp);

                    console.log('Es Edicion',this.isEdit);
                    //SI ES EDICION, FILTRA UNICAMENTE LOS ARCHIVOS QUE CONTIENEN ARCHIVOS FISICOS CARGADOS
                    /*if (this.isEdit){
                      this.listDocumentsUpload = this.listDocumentsUpload.filter(f=> f.file != undefined);
                    }*/
                    for (let f of this.listFileDigUpload) {
                      const formData = new FormData();
                      var fileupload : File = f.file;   
                      console.log("name: ",fileupload.name);
                      formData.append('tipo_archivo', "V");
                      formData.append('file', fileupload, f.filename);
                      formData.append('id_documento', resp.ID_DOCUMENTO);
                      formData.append('id_version', resp.ID_VERSION);
                      formData.append('usuario_crea', this.currentUser.idUsuario);
                      formData.append('order', f.file.order);
                      //formData.append('listFlow',JSON.stringify(this.listFlow));
                      var criptography = new AesCriptography();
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
                      let flujo = criptography.encrypt(JSON.stringify(this.listFlow).replace('á',String.fromCharCode(a.charCodeAt(0)))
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
                      formData.append('listFlow',flujo);
                      formData.append('isEdit',(this.isEdit ? 'S' : 'N'));
                      console.log(formData);
      
                      //var archivosNOCargados = [];
                      this.docService.uploadDocumentos(formData)
                      .then(
                        data => {
                          console.log('DATA:  ', data);
                          if (!conError){
                            //this.message();
                            this.messageService.add({severity:'success', summary: 'Información', detail: 'GUARDADO CORRECTAMENTE', life: 6000});
                            this.docDialog = false;
                            this.blocked = false;
                          }else{
                            this.messageService.add({severity:'warn', summary: 'Información', detail: 'GUARDADO CON ERRORES', life: 6000});
                            this.docDialog = false;
                            this.blocked = false;

                          }
                          this.router.navigate(["boards/GDC"]);
                          this.docDialogNV = false;
                        },
                        error => {
                          console.log("error: " + error);
                
                      });         
                    } 
                  }else{
                    this.messageService.add({severity:'warn', summary: 'Información', detail: data.responseMessage, life: 6000});
                  }
                  //this.selectedTipoDocument = null; 
                  //this.loadContratos(null);                 
                  //this.listContracts(this.estadoSolicitud,this.tipoSolicitud,'%',null,null,null);
              },
              error => {
                  this.blocked = false;
                  console.log("ERROOOOOOORRRRRRR: "+error);
                  Swal.fire({
                      icon: 'warning',
                      text: (error != null ? error : 'HA OCURRIDO UN ERROR'),
                      timer: 4000
                  });
              });
        }
      });
    }else{
      this.blocked = false;
      this.messageService.add({severity:'warn', summary: 'Información', detail: 'Falta adjuntar el Archivo', life: 5000});
      return;
    }
  }

  async saveUploadVersion() {
    var ID_DOCUMENTO='0';
    var ID_VERSION='0';
    this.submitted = true;
    
    if (!this.selectedTipoVersion || !this.document.FECHA_DOCUMENTO || !this.document.RESUMEN || !this.selectedPermiso) {
        this.messageService.add({severity:'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000});
        return;
    }

    this.document.FECHA_CREACION = this.datePipe.transform(Date.now(),"dd/MM/yyyy HH:mm:ss");    
    this.document.USUARIO_CREACION = this.currentUser.username;
    this.document.ID_TIPO_VERSION = this.selectedTipoVersion;
    if (this.document.PERMISOSCARGO == undefined || this.document.PERMISOSCARGO == null ) this.document.PERMISOSCARGO = [];
    //this.document.ID_PRO_TIPDOC_ESP = this.selectedProTipDocEsp.id;
    //this.document.ESTADO = 1;
    //this.document.ELIMINADO = 1;
    
    console.log(this.document);

    let item = this.listTipoVersion.find(x => x.value == this.document.ID_TIPO_VERSION)
    var TipoVersion = item ? item.label : null;

    if(this.listFileDigUpload.length>0){
      this.confirmationService.confirm({
        message: '¿Esta seguro de realizar esta acción: (' + TipoVersion +' )?',
        header: 'Confirmación',
        icon: 'pi pi-exclamation',
        accept: async() => {
          var cont = 1;
          var conError = false;
          try{
            this.document.FECHA_DOCUMENTO = this.datePipe.transform(this.document.FECHA_DOCUMENTO,"dd/MM/yyyy");
          } catch{
            this.document.FECHA_DOCUMENTO = this.document.FECHA_DOCUMENTO;
          }
          this.blocked = true;
          
          console.log('Es Edicion',this.isEdit);
          //SI ES EDICION, FILTRA UNICAMENTE LOS ARCHIVOS QUE CONTIENEN ARCHIVOS FISICOS CARGADOS
          /*if (this.isEdit){
            this.listDocumentsUpload = this.listDocumentsUpload.filter(f=> f.file != undefined);
          }*/
          for (let f of this.listFileDigUpload) {
            const formData = new FormData();
            var fileupload : File = f.file;   
            console.log("name: ",fileupload.name);
            //console.log("document2",this.document);
            formData.append('tipo_archivo', "V"+cont.toString());
            if (cont==1){
              formData.append('data', JSON.stringify(this.document));
            }else{
              formData.append('id_documento', ID_DOCUMENTO);
              formData.append('id_version', ID_VERSION);
            }
            formData.append('file', fileupload, f.filename);
            formData.append('usuario_crea', this.currentUser.idUsuario);
            formData.append('order', f.file.order);
            //formData.append('listFlow',JSON.stringify(this.listFlow));
            var criptography = new AesCriptography();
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
            let flujo = criptography.encrypt(JSON.stringify(this.listFlow).replace('á',String.fromCharCode(a.charCodeAt(0)))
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
            formData.append('listFlow',flujo);
            formData.append('isEdit',(this.isEdit ? 'S' : 'N'));
            console.log(formData);

            //var archivosNOCargados = [];
            await this.docService.saveUploadVersion(formData,'N')
            .then(
              data => {
                console.log('DATA:  ', data);
                console.log('cont:  ', cont);
                let jsonObj = JSON.parse(data["data"]);
                ID_DOCUMENTO = jsonObj.ID_DOCUMENTO;
                ID_VERSION = jsonObj.ID_VERSION;
              },
              error => {
                console.log("error: " + error);
                conError=true;
            });         

            cont++;

          } 

          if (!conError){
            //this.message();
            this.messageService.add({severity:'success', summary: 'Información', detail: 'GUARDADO CORRECTAMENTE', life: 6000});
            this.docDialog = false;
            this.blocked = false;
          }else{
            this.messageService.add({severity:'warn', summary: 'Información', detail: 'GUARDADO CON ERRORES', life: 6000});
            this.docDialog = false;
            this.blocked = false;

          }
          this.router.navigate(["boards/GDC"]);
          this.docDialogNV = false; 
          this.CreateDocService.listFiles = undefined;
        }
      });
    }else{
      this.blocked = false;
      this.messageService.add({severity:'warn', summary: 'Información', detail: 'Falta adjuntar el Archivo', life: 5000});
      return;
    }
  }

  openNV(){
    this.docDialogNV = true;
    this.numero_documento = "";
    this.document = {};
  }

  async openNew(tipo: string) {
    //console.log('PROCESOS: ', this.listProcesos);
    this.isNewVersion = tipo == 'V';
    this.blocked = false;
    this.selectedPermisosCargos = [];
    this.selectedPermiso = null;
    this.isNew = true;

    this.isEdit ==true;//cambio para prueba de edicion
    
    //this.docDialog = true;
    if(tipo=="D")
    {
      this.docDialog = true;
    }
    else
    {
      this.docDialogNV=true;
    }

    this.ProAlm = {};
    this.document = {};
    this.document.VERSION = "1";
    this.document.ID_DOCUMENTO = "";
    this.selectedTipoVersion = null;
    this.numero_documento =  this.num_documento_tmp;
    this.document.FECHA_DOCUMENTO = new Date();
    this.submitted = false;
    this.document.ID_PROCESO = this.procesoDefault;
    console.log('llega proceso defecto', this.document.ID_PROCESO);
  }

  //METODO PARA ELIMINAR LOS REGISTROS DE ARCHIVOS 
  quitarArchivo(fileUpload: FileUpload) {
    this.listFileDigUpload = [];
    fileUpload.clear();
  }

  uploadsDocuments(event) {
    console.log(event);
    this.listFileDigUpload = [];
    //fileUpload.clear();
    var cont = 0;
    if(event)
    {
      for (let file of event) 
      {
        //console.log(file);
        this.listFileDigUpload.push({tipo_documento : {label : "Documento" ,value : '11'}, filename : this.formatString(event[cont].name), file: file, size: (Number(file.size) / (1024*1024)).toFixed(2)+ 'MB'});
        cont++;
      }

      console.log(this.listFileDigUpload);
    }
  }
  

  /*async listarProcesos(user: string) {
    this.listProcesos = null;
    await this.docService.getProcesos(user)
      .pipe(first())
      .subscribe(
        async data => {            
          this.listProcesos = data.data;
          this.procesoDefault = (this.listProcesos.find(x=>x.default === "1")).id;
          }
         
        ,
        error => {
          console.log("error MAO: " + error);
        });
  }*/

  async listarProcesos(user: string) {
    this.listProcesos = null;
    await this.docService.getProcesos(user)
      .pipe(first())
      .subscribe(
        async data => {      
          console.log('listarProcesos:  ',data.data);
          this.listProcesos = data.data;
          var procesoDefComp=this.listProcesos.find(x=>x.default === "1");          
          this.procesoDefault = procesoDefComp.id;
          await this.personaProceso(this.currentUser.username) ;
          await this.listarSubProcesos(this.user, procesoDefComp);
          }
         
        ,
        error => {
          console.log("error MAO: " + error);
        });
  }

  async listarSubProcesos(user: string, id_proceso: string) {
    this.listDivision = null;
    await this.docService.getSubProcesos(user, id_proceso)
      .pipe(first())
      .subscribe(
        async data => {      
          console.log('listarSubProcesos:  ',data.data);
          this.listDivision = data.data;
          }
         
        ,
        error => {
          console.log("error MAO: " + error);
        });
  }

  async personaProceso(user: string) {
    this.UserProceso = null;
    await this.docService.getPersonaProceso(user)
      .pipe(first())
      .subscribe(
        async data => {                
          this.UserProceso = data.data;
          console.log('llega error', this.UserProceso.items[0].ID_PROCESO);
          var procesoDefComp=this.listProcesos.find(x=>x.id === this.UserProceso.items[0].ID_PROCESO);
          console.log('proces',procesoDefComp.id);
          this.procesoDefault = procesoDefComp.id;

          if(this.procesoDefault == 'JEF'){
            this.listarOficinas();
          }   

          await this.listarSubProcesos(this.user, procesoDefComp.id);
          }       
        ,
        error => {
          console.log("error MAO: " + error);
        });
  }


  //TIPO DE DOCUMENTOS
  async listarTipoDocumento() {
    //this.listProcesos = null;
    await this.docService.listTypeDoc('N')
      .pipe(first())
      .subscribe(
        async data => {      
          //console.log('listarTipoDocumento:  ',data.data.items);
          this.listTipoDoc = data.data.items;
          }
         
        ,
        error => {
          console.log("error MAO: " + error);

        });
  }

  //ENVIAR DOCUMENTOS ESPECIFICOS
  async listarDocumentoEspecifico() {
    //this.listProcesos = null;
    await this.docService.listDocEsp()
      .pipe(first())
      .subscribe(
        async data => {      
         // console.log('listarDocumentoEspecifico:  ',data.data.items);
          this.listDocEspTmp = data.data.items;
          }
          
        ,
        error => {
          console.log("error MAO: " + error);

        });
  }

  async listarPermisos() {
    //this.listProcesos = null;
    await this.docService.listPermisos()
      .pipe(first())
      .subscribe(
        async data => {      
          //console.log('PERMISOOOOOSSS:  ',data.data);
          this.listPermisosTmp = data.data.items;
          }
          
        ,
        error => {
          console.log("error MAO: " + error);

        });
  }

  async listarCargos() {
    //this.listProcesos = null;
    await this.docService.listCargos()
      .pipe(first())
      .subscribe(
        async data => {      
          //console.log('CARGOS:  ',data.data);
          this.listPermisosCargos = data.data;
          }
          
        ,
        error => {
          console.log("error MAO: " + error);
        });
  }

  async getSecuencia(id_tipodocumento : string, id_proceso: string, tipo: string, anio: string) {
    await this.docService.getSecuencia(id_tipodocumento, id_proceso, tipo, anio)
      .then(
        data => {
          this.document.SECUENCIA = this.zfill(data.data, 3);
          console.log('SECUENCIA completa:  ', data.data);
        },
        error => {
          console.log("error MAO: " + error);
      });
  }

  
  async getDocumentByNum(numero_documento : string) {
   
    this.blocked= true;
    await this.docService.getDocumentByNumero(numero_documento, "1")
      .then(
        async data => {
          //console.log('DOCUMENTOS:::: ', data.data.items[0]);      
          this.document = data.data.items[0];
          //console.log('LISTA TIPO DOCUMENTOS ', this.listTipoDocTmp);
          console.log('documento', this.document);
          this.document.FECHA_DOCUMENTO = this.datePipe.transform(this.document.FECHA_DOCUMENTO,"dd/MM/yyyy");
          this.document.FECHA_CREACION = this.datePipe.transform(this.document.FECHA_CREACION,"dd/MM/yyyy HH:mm:ss");
          this.document.VERSION_COMPLETA = `${this.document.VERSION_ACTUAL}.${this.document.VERSION_MENOR}.${this.document.REVISION}`;

          this.selectedTipDoc = this.listTipoDoc.find(e=> e.id == this.document.ID_TIPODOCUMENTO);
          this.ProAlm.ALM_DIG = this.document.ALM_DIGITAL;
          this.ProAlm.ALM_FIS = this.document.ALM_FISICO;

          this.SelectedProtectReg = this.listProtectReg.find(e=>e.value == Number(this.document.PROTECCION_REG));
          this.SelectedUbiProtect = this.listUbiProtect.find(e=>e.value == Number(this.document.UBICACION_PROTECCION));
          this.SelectedTieRet = this.listTieRet.find(e=>e.value == Number(this.document.TIEMPO_RETENCION));
          this.SelectedDispFin = this.listDispFin.find(e=>e.value == Number(this.document.DISP_FINAL));
          this.checkedAuth = true;
      
          if(this.selectedTipDoc.id == 5){
            this.SelectedIdentProce = this.listIdentProce.find(e=>e.value == Number(this.document.IDENT_PROCESO));
            this.SelectedGenPro =this.listGenPro.find(e=>e.value == Number(this.document.GENERA_PROCESO));
            this.SelectedTIpCli = this.listTIpCli.find(e=>e.value == Number(this.document.TIPO_CLIENTE));
            this.SelectedTipPro= this.listTipPro.find(e=>e.value == Number(this.document.TIPO_PROCESO));
            this.SelectedLinNeg= this.listLinNeg.find(e=>e.value == Number(this.document.LINEA_NEGOCIO));
          }

          this.selectedPermiso = this.listPermisosTmp.find(e=>e.id == Number(this.document.ID_PERMISO));
          
          await this.getFlujoIdDocumento()

          //cambio para cargar los flujos de cada documento y no del tipo de dcumento
            //await this.getFlujoTipoDocumento();
          //fin cambio

          if(this.document.ID_PROCESO=='JEF'){
            this.listarOficinas();
          }
          this.blocked = false;

        },
        error => {
          this.message('Error', error);
          this.blocked = false;
          this.messageService.add({severity:'warn', summary: 'Error', detail: error, life: 5000});
          console.log("error: " + error);
      });
  }

  listarOficinas(){
    this.listOficinas = null;
    this.docService.getAgenciasGdc()
      .pipe(first())
      .subscribe(
          data => {
              this.listOficinas = data.data;
              console.log("agencias",this.listOficinas);
          },
          error => {
            this.messageService.add({severity:'warn', summary: 'Información', detail: error, life: 5000});
            console.log("ERROOOOOOORRRRRRR: "+error);

          });
  }

  async onChangeAgencia(event){
    var año;
    var fecha_documento;
    
    try{
      fecha_documento  = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "dd/MM/yyyy");
      año = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "yyyy");
    }catch{
      fecha_documento = this.document.FECHA_DOCUMENTO;
      año = new Date(this.document.FECHA_DOCUMENTO).getFullYear();
    }

    this.selectedAgencia = (this.listOficinas.filter(a => event.value == a.ID))[0];
    console.log('SELECTED AGENCIA: ', this.selectedAgencia);
    this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.selectedAgencia.SIGLAS}-${this.selectedAgencia.NUMERO}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${año}`;
  }

  async onChangeProceso(event) {
    
    var fecha_documento;
    var año;
    console.log(event);
    if(event.value == 'JEF'){
      this.listarOficinas();
    }   
    this.siglasProcesos = (this.listProcesos.filter(f => event.value === f.id))[0].siglas_proceso;
    this.selectedAgencia = null;
    this.document.NUM_DOCUMENTO = null;
    this.listOficinas = null;

    

    try{
      fecha_documento  = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "dd/MM/yyyy");
      año = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "yyyy");
    }catch{
      fecha_documento = this.document.FECHA_DOCUMENTO;
      año = new Date(this.document.FECHA_DOCUMENTO).getFullYear();
    }

    await this.getSecuencia(this.selectedTipDoc.id, this.document.ID_PROCESO,"1", año);
    await this.listarSubProcesos(this.user, event.value);

    if (this.document.ID_PROCESO=='JEF'){
      //console.log("agencia",this.selectedAgencia);
      //this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.selectedAgencia.SIGLAS}-${this.selectedAgencia.NUMERO}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${año}`;
    }else {
      if(this.selectedTipDoc.siglas=='FO'){
        this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.siglasProcesos}-${this.zfill(Number(this.document.SECUENCIA), 3)}`;
      }else{
        this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.siglasProcesos}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${año}`;
      }
      
    }

  }

 
  onChangeDivision(event) {

    var fecha_documento;
    var año;

    console.log(event);
    if(event.value == 'JEF'){
      this.listarOficinas();
    }   
    this.siglasProcesos = (this.listProcesos.filter(f => event.value === f.id))[0].siglas_proceso;
    this.selectedAgencia = null;
    this.document.NUM_DOCUMENTO = null;
    this.document.ID_SUCURSAL = null;
    this.listOficinas = null;

    try{
      fecha_documento  = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "dd/MM/yyyy");
      año = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "yyyy");
    }catch{
      fecha_documento = this.document.FECHA_DOCUMENTO;
      año = new Date(this.document.FECHA_DOCUMENTO).getFullYear();
    }

    if (this.document.ID_PROCESO=='JEF'){
      this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.selectedAgencia.SIGLAS}-${this.selectedAgencia.NUMERO}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${año}`;
    }else {
      if(this.selectedTipDoc.siglas=='FO'){
        this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.siglasProcesos}-${this.zfill(Number(this.document.SECUENCIA), 3)}`;
      }else{
        this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.siglasProcesos}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${año}`;
      }
     
    }

  }

  async onChangeDocEsp(event) {
    this.selectedProTipDocEsp = null;
    this.siglasTipDoc = this.selectedTipDoc.siglas;
    console.log(this.document.ID_PROCESO,this.selectedTipDoc.id,event.value);
    this.docService.listProTipDocEsp(this.document.ID_PROCESO,this.selectedTipDoc.id,event.value)
    .pipe(first())
    .subscribe(
      data => {  
        var lista  = [];
        lista =  data.data.items;    
        console.log("aquiiiiiiii2: ",lista);   
         //LLENA EL COMBO CON LOS PROCESOS 
        var DocEspArray = [];
        var DocEsp = [];
        this.selectedProTipDocEsp = lista[0];
      },
      error => {
        
        console.log("error MAO: " + error);
      });
  }
  
  

  onChangePermisos(event) {
    console.log("PERMISOS: ",event);
    this.selectedPermisosCargos = [];
    this.document.PERMISOSCARGO = [];
    if (event.value.permisos_adicionales == 'S'){
      this.docDialogPermisos = true;
    }
    this.document.ID_PERMISO = event.value.id;
    console.log(this.document);
  }



  async onChangeTipoDoc(event) {
    var año = null;

    try{
      año = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "yyyy");
    }catch{
      año = new Date(this.document.FECHA_DOCUMENTO).getFullYear();
    }

    await this.getSecuencia(event.value.id, this.document.ID_PROCESO,"1", año );
    this.siglasTipDoc = this.selectedTipDoc.siglas;
    this.mostrarLibro = this.selectedTipDoc.mostrar_libro == 'S';

    console.log(this.selectedTipDoc);
    

    if (this.document.ID_PROCESO=='JEF'){
      this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.selectedAgencia.SIGLAS}-${this.selectedAgencia.NUMERO}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${año}`;
    }else {
      if(this.selectedTipDoc.siglas=='FO'){
        this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.siglasProcesos}-${this.zfill(Number(this.document.SECUENCIA), 3)}`;
      }else{
        this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.siglasProcesos}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${año}`;
      }
     
    }
      

    this.listDocEsp = [];

    this.checkedAuth = true;
    this.SelectedFlujo = null;
    await this.getFlujoTipoDocumento();

    if(this.selectedTipDoc.exige_flujo=='S'){
      await this.getUserByUsername('');
      //MODIFICAR STYLE ORDERLIST 
      this.renderer.removeStyle(this.orderList.el.nativeElement.children[0].children[0], 'display');
    }else{
      await this.getUserByUsername('');
      //MODIFICAR STYLE ORDERLIST 
      //this.renderer.removeClass(this.orderList.el.nativeElement.children[0].children[0], 'p-orderlist-controls');
      this.renderer.setStyle(this.orderList.el.nativeElement.children[0].children[0], 'display','none');
    }
  }

  search(event : any){
    //console.log(event);
    this.results = [];
    var lista = [];
    this.docService.searchTemas(event.query)
    .pipe(first())
    .subscribe(
      data => {       
          console.log(data.data.items);
          this.results = data.data.items;
      },
      error => {
        console.log("error MAO: " + error);
      });
  }

  async searchDocument(){
    if (!this.numero_documento)
    {
        this.message("Error","Ingrese un numero de Documento a Bucsar");
        return ;
    }
    this.blocked = true;
    await this.getDocumentByNum(this.numero_documento.trim().toUpperCase());
  }

  message(title: string, msg :string) {
    Swal.fire({
      title: title,
      text: msg,
      icon: 'info',
      toast: false,
      position: 'center',
      showConfirmButton: false,
      timer: 2000,
      timerProgressBar: true,
      onOpen: (toast) => {
        toast.addEventListener('mouseenter', Swal.stopTimer)
        toast.addEventListener('mouseleave', Swal.resumeTimer)
        var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
        zippi.play();
      }
    })
  }

  messageWarning(title: string, msg :string) {
    Swal.fire({
      title: title,
      text: msg,
      icon: 'warning',
      toast: false,
      position: 'center',
      showConfirmButton: false,
      timer: 2000,
      timerProgressBar: true,
      onOpen: (toast) => {
        toast.addEventListener('mouseenter', Swal.stopTimer)
        toast.addEventListener('mouseleave', Swal.resumeTimer)
        var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
        zippi.play();
      }
    })
  }

  hideDialog() {
    this.docDialog = false;
    this.docDialogPermisos = false;
    this.submitted = false;
    if(this.isEdit){
      this.CreateDocService.listFiles = undefined;
      this.router.navigate(["boards/36/add/upload-component/"+this.tipo_tmp+"/"+this.num_documento_tmp+"/"+this.estado_tmp]);
    }

  }

  hideDialogPermisosCargos(){
    this.docDialogPermisos = false;
    if (this.selectedPermisosCargos){
      this.document.PERMISOSCARGO = this.selectedPermisosCargos;
    }
    console.log(this.document);
  }

  zfill(number, width) {
    var numberOutput = Math.abs(number); /* Valor absoluto del número */
    var length = number.toString().length; /* Largo del número */ 
    var zero = "0"; /* String de cero */  
    
    if (width <= length) {
      if (number < 0) {
        return ("-" + numberOutput.toString());
      } else {
          return numberOutput.toString(); 
      }
    } else {
        if (number < 0) {
          return ("-" + (zero.repeat(width - length)) + numberOutput.toString()); 
        } else {
          return ((zero.repeat(width - length)) + numberOutput.toString()); 
        }
    }
  }

  
  hideDialogNV() {
    this.docDialogNV = false;
    this.submitted = false;
  }

  onBlurSecuencia() {

    var año = null;
    try{
      año = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "yyyy");
    }catch{
      año = new Date(this.document.FECHA_DOCUMENTO).getFullYear();
    }

    if (this.document.ID_PROCESO=='JEF'){
      this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.selectedAgencia.SIGLAS}-${this.selectedAgencia.NUMERO}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${año}`;
    }else {
      if(this.selectedTipDoc.siglas=='FO'){
        this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.siglasProcesos}-${this.zfill(Number(this.document.SECUENCIA), 3)}`;
      }else{
        this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.siglasProcesos}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${año}`;
      }
     
    }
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

  async getFlujoTipoDocumento() {
    this.listFlow = [];
    this.listFlowTmp = [];
    console.log("tipo documento:",this.selectedTipDoc);
    await this.docService.getFlujoTipoDocumento(this.selectedTipDoc.id,'1',this.currentUser.username)
    .then(
      data => {  
        var lista  = [];
        var cab;
        console.log("APROBADORES: ",data);
        if(data.data[0] != undefined){
          //this.disableAddBtn = true;
          cab = data.data[0];
          lista =  data.data[0].detalle;    
          this.id_flujo_cab = cab.id_flujo_cab;
          this.selectedTipoAuth = cab.tipo;
          this.SelectedFlujo = cab;
          //this.listFlow= [...this.listFlow,{nivel: '0', rol: 'AUTOR', usuario_nivel: this.currentUser.username}];
          this.listFlow= [...this.listFlow,{nivel: '0', rol: 'AUTOR', usuario_nivel: this.currentUser.username, responsable : '', es_autor: 'S', name: this.currentUser.fullName}];
          lista.forEach(e=>{
            this.listFlow= [...this.listFlow,{nivel: e.nivel, rol: e.rol, usuario_nivel: e.usuario_nivel, responsable : e.responsable, es_autor: 'N', name: e.name}];
            this.listFlowTmp = [...this.listFlow,{nivel: e.nivel, rol: e.rol, usuario_nivel: e.usuario_nivel, responsable : e.responsable, es_autor: 'N', name:e.name}];
          });
          
        }else{
          this.listFlow = [];
          this.listFlow= [...this.listFlow,{nivel: '0', rol: 'AUTOR', usuario_nivel: this.currentUser.username, responsable : '', es_autor: 'S', name: this.currentUser.fullName}];
          //this.listFlow= [...this.listFlow,{nivel: '0', rol: 'AUTOR', usuario_nivel: this.currentUser.username}];
        }
      });
  }


  async getFlujoIdDocumento() {
    this.listFlow = [];
    this.listFlowTmp = [];
    console.log("Documento:",this.selectedTipDoc);
    await this.docService.getFlujoIdDocumento(this.document.ID_DOCUMENTO,'1',this.currentUser.username)
    .then(
      data => {  
        var lista  = [];
        var cab;
        console.log("APROBADORES: ",data);
        if(data.data[0] != undefined){
          //this.disableAddBtn = true;
          cab = data.data[0];
          lista =  data.data[0].detalle;    
          this.id_flujo_cab = cab.id_flujo_cab;
          this.selectedTipoAuth = cab.tipo;
          this.SelectedFlujo = cab;
          //this.listFlow= [...this.listFlow,{nivel: '0', rol: 'AUTOR', usuario_nivel: this.currentUser.username}];
          if(lista.length > 0)
          {
            this.listFlow= [...this.listFlow,{nivel: '0', rol: 'AUTOR', usuario_nivel: this.currentUser.username, responsable : '', es_autor: 'S', name: this.currentUser.fullName}];
            lista.forEach(e=>{
              this.listFlow= [...this.listFlow,{nivel: e.nivel, rol: e.rol, usuario_nivel: e.usuario_nivel, responsable : e.responsable, es_autor: 'N', name: e.name}];
              this.listFlowTmp = [...this.listFlow,{nivel: e.nivel, rol: e.rol, usuario_nivel: e.usuario_nivel, responsable : e.responsable, es_autor: 'N', name:e.name}];
            });
          }
          
        }else{
          this.listFlow = [];
          this.listFlow= [...this.listFlow,{nivel: '0', rol: 'AUTOR', usuario_nivel: this.currentUser.username, responsable : '', es_autor: 'S', name: this.currentUser.fullName}];
          //this.listFlow= [...this.listFlow,{nivel: '0', rol: 'AUTOR', usuario_nivel: this.currentUser.username}];
        }
      });
  }

  async getUserByUsername(username) {
    this.listUsers = [];
    await this.docService.getUserByUsername(username)
    .then(
      data => {  
        this.listUsers = data.data;
      },
      error =>{
        console.log(error);
      });
  }

  handleChange(e) {   
    this.index = e.index;
  }

  addFlujo(){
    console.log(this.SelectedUser);
    this.listFlow= [...this.listFlow,{nivel: 1, name:this.SelectedUser.name ,rol: this.SelectedUser.rol, usuario_nivel: this.SelectedUser.username, responsable: this.SelectedresponsableDe, es_autor: 'N'}];
    this.onReorder("");
  }

  deleteFile(flow){
    //console.log(file);
    let index = this.listFlow.findIndex(f=>f.username == flow.username);
    this.listFlow.splice(index, 1);
    this.onReorder("");
    this.flujoEliminado=true;
    this.numFlujosEliminados=this.numFlujosEliminados +1;
  }

  onReorder(event){
    if (this.selectedTipDoc.exige_flujo == 'S'){
      console.log(event);
      var cont = 1;
      if(this.listFlow != undefined){
        this.listFlow.forEach(e=>{
          e.order = cont;
          cont++;
        });
      }
    }else{
      //this.listFlow = [];
      //this.listFlow = [...this.listFlow,this.listFlowTmp];
    }
  }

  onSelectionChange(event){
    console.log(event);
  }

  onHide(event){
    if(this.isEdit){
      this.CreateDocService.listFiles = undefined;
      this.router.navigate(["boards/36/add/list-files-component/"+this.tipo_tmp+"/"+this.num_documento_tmp+"/"+this.estado_tmp]);
    }
  }

 /********************************cambios para que pueda elegir un flujo creado *************************************/
 async getFlujos(){
  var resp = await this.docService.getFlujosParaDocumentos();
  this.results = resp.data.items;
  this.flujosDocumentos=this.results;
  //console.log("Flujos para Documentos",this.results);
}

async onRowSelect(event){

  if(!this.document.ID_PROCESO)
  {
    this.messageWarning('Información', 'Seleccione el proceso')
    this.selectedTipDoc = {};
    return
  }

  this.disableAddBtn = true;
  this.listFlow = [];
  this.nombre_flujo = event.data.NOMBRE;

  var cab: any = {};
  var lista: any[] = [];
  var fecha_documento;
  var año;

  if(event.data != undefined)
  {
    this.checkedAuth = true;
    this.checkedDoc = false;
    //this.selectedTipDoc = this.listTipoDoc.find(e=> e.id == event.data.id_tipo_documento);
    //await this.getSecuencia(this.selectedTipDoc.id, this.document.ID_PROCESO,"2");
    cab = event.data;
    lista =  event.data.flujos;    

    this.selectedTipDoc = this.listTipoDoc.filter(x=> x.id == cab.id_tipo_Documento)[0];

    this.siglasTipDoc = this.selectedTipDoc.siglas;
    this.mostrarLibro = this.selectedTipDoc.mostrar_libro == 'S';

    this.siglasProcesos = (this.listProcesos.find(x=>x.id===this.procesoDefault)).siglas_proceso;

    //this.selectedAgencia = null;
    //this.document.NUM_DOCUMENTO = null;
    //this.listOficinas = null;
    
    this.id_flujo_cab = cab.idCabecera;
    this.selectedTipoAuth = cab.tipo_flujo;
    this.SelectedFlujo = cab;
    this.selectedTipDoc.id = cab.id_tipo_Documento;
    //this.listFlow= [...this.listFlow,{nivel: '0', rol: 'AUTOR', usuario_nivel: this.currentUser.username}];
    this.listFlow= [...this.listFlow,{nivel: '0', rol: 'AUTOR', usuario_nivel: this.currentUser.username, responsable : '', es_autor: 'S', name: this.currentUser.fullName}];
    console.log("flujos:--> " , lista);
    lista.forEach(e=>{
      this.listFlow= [...this.listFlow,{nivel: e.nivel, rol: e.rol, usuario_nivel: e.usuario_nivel, responsable : e.responsable, es_autor: 'N', name:e.name}];
      this.listFlowTmp = [...this.listFlow,{nivel: e.nivel, rol: e.rol, usuario_nivel: e.usuario_nivel, responsable : e.responsable, es_autor: 'N', name:e.name}];
    });    
  }
  else
  {
    this.listFlow = [];
    this.listFlow= [...this.listFlow,{nivel: '0', rol: 'AUTOR', usuario_nivel: this.currentUser.username, responsable : '', es_autor: 'S', name: this.currentUser.fullName}];
  }

   /*para elegir automaticamente el proceso*/
   if(this.document.ID_PROCESO.value == 'JEF')
   {
    this.listarOficinas();
   }   
    //this.selectedAgencia = null;
    //this.document.NUM_DOCUMENTO = null;
    //this.listOficinas = null;    

    try
    {
      fecha_documento  = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "dd/MM/yyyy");
      año = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "yyyy");
    }
    catch
    {
      fecha_documento = this.document.FECHA_DOCUMENTO;
      año = new Date(this.document.FECHA_DOCUMENTO).getFullYear();
    }

    await this.getSecuencia(this.selectedTipDoc.id, this.document.ID_PROCESO,"1", año);
    
    await this.listarSubProcesos(this.user, this.procesoDefault);  

    if (this.document.ID_PROCESO=='JEF'){
      this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.selectedAgencia.SIGLAS}-${this.selectedAgencia.NUMERO}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${año}`;
    }
    else 
    {
      if(this.selectedTipDoc.siglas=='FO'){
        this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.siglasProcesos}-${this.zfill(Number(this.document.SECUENCIA), 3)}`;
      }
      else
      {
        this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.siglasProcesos}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${año}`;
      }      
    }
   /**********************************************************************************************************************************************************************************************/

  //console.log(this.listFlow);
  //this.searchDocument();
  this.over.hide();
}

onRowUnselect(event){
  this.listFlow=[];
  this.listFlowTmp=[];
  this.nombre_flujo = "";    
}

borraflujo(){
  this.confirmationService.confirm({
    message: '¿Esta seguro de eliminar el flujo?',
    header: 'Confirmación',
    icon: 'pi pi-exclamation',
    accept: () => {
      this.listFlow=[];
      this.listFlowTmp=[];
    }
  });
}

 /**********************************fin de cambios*******************************************************************/ 
}
