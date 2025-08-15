import { DatePipe } from '@angular/common';
import { Component, OnInit, HostListener, ViewChild, Renderer2 } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ConfirmationService } from 'primeng/api';
import { MessageService } from 'primeng/api';
import { first } from 'rxjs/operators';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { ListDocsService } from '../../../servicios/list-docs.service';
import Swal from 'sweetalert2';
import { fuseAnimations } from 'src/@fuse/animations';
import { CreateDocService } from '../service/create-doc.service';
import { ViewSDKClient } from '../../../servicios/sdk-adobe.service';
import { OrderList } from 'primeng/orderlist';
import { FileUpload } from 'primeng/fileupload';
import { OverlayPanel } from 'primeng/overlaypanel';
import { upperCase } from 'lodash';
import { promise } from 'protractor';
import { ToolsComponent } from 'src/app/main/apps/tools/tools.component';
import { AesCriptography } from 'src/app/security/aes-criptography';

@Component({
  selector: 'app-create-reg',
  templateUrl: './create-reg.component.html',
  styleUrls: ['./create-reg.component.scss'],
  animations: fuseAnimations,
  providers: [MessageService, ConfirmationService],
})

export class CreateRegComponent implements OnInit {
  selectedDocumento: any;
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
  selectedTipDoc: any;
  selectedTipoVersion: any;
  selectedPermiso: any;
  totalRecords: number = 2;
  document: any;
  documents: any[];
  documentsFiles: any[];
  siglasTipDoc: string;
  siglasProcesos: string;

  listProcesos: any[];
  listDivision: any[];
  listFlow: any[];
  listTipoDoc: any[];
  listDocEsp: any[];
  listPermisos: any[];
  listOficinas: any[];
  listPermisosCargos: any[];
  listTipoVersion: any[];
  selectedPermisosCargos: any[];

  listProcesosTmp: any[];
  listTipoDocTmp: any[];
  listDocEspTmp: any[]
  listPermisosTmp: any[];
  results: string[];

  titulo: string;
  submitted: boolean;
  isSelectedTipoDoc: boolean;
  mostrarLibro: boolean;

  selectedPro: any;
  selectedProTipDocEsp: any;
  selectedAgencia: any;

  padre: any;

  numero_documento: string;

  //nuevos GDC
  selectedTipoAuth: any;
  listTipoAuth: any[];
  listProtectReg: any[];
  listUbiProtect: any[];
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
  SelectedUbiProtect: any;
  SelectedTieRet: any;
  SelectedDispFin: any;
  SelectedIdentProce: any;
  SelectedGenPro: any;
  SelectedTIpCli: any;
  SelectedTipPro: any;
  SelectedLinNeg: any;
  SelectedFlujo: any;
  SelectedUser: any;
  UserProceso: any;
  ViewObservations : boolean = false;
  SelectedresponsableDe: any;

  index: number = 0;
  ProAlm: any;
  pdfSrc: any;
  profile: any;

  num_documento_tmp: any;
  estado_tmp: any;
  tipo_tmp: any;

  isEdit: boolean;
  name_record: String;
  id_flujo_cab: String;
  nombre_flujo: String;
  checkedDoc: boolean;
  codificacion: String;
  flujoBorrado: boolean = false;
  isRectificacion: boolean = false;
  secuenciaAux: String;

  procesoDefault: string;

  @ViewChild('orderlist', { static: false }) orderList: OrderList;
  @ViewChild('op', { static: false }) over: OverlayPanel;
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
    private renderer: Renderer2,
    public tools: ToolsComponent,

  ) {
    this.docDialog = false;
    this.blocked = false;
    this.titlePage = 'CREACIÓN REGISTRO';
  }

  @HostListener('window:focus', ['$event'])
  onFocus(event: FocusEvent): void {

    this.blocked = false;


  }

  @HostListener('window:blur', ['$event'])
  onBlur(event: FocusEvent): void {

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
      name: "Nuevo Registro",
      orden: "1",
      uri: 0
    },
    {
      icon: "arrow_back",
      id: "BACK",
      idPadre: "0",
      image: "",
      name: "REGRESAR",
      orden: "3",
      uri: 0
    }];

    this.listTipoVersion = [
      { label: 'CAMBIO TOTAL DE VERSIÓN', value: 'T' },
      { label: 'CAMBIO PARCIAL DE VERSIÓN', value: 'P' },
      { label: 'EDITAR VERSIÓN', value: 'E' }
    ];

    this.listTipoAuth = [
      { label: 'JERARQUICO', value: '1' },
      { label: 'NO JERARQUICO', value: '2' }
    ];

    this.listProtectReg = [
      { label: 'Fisico', value: '1' },
      { label: 'Digital', value: '2' },
    ];

    this.listUbiProtect = [
      { label: 'Servidores Virtuales', value: '1', active: '2' },
      { label: 'No Aplica', value: '2', active: '1' },
    ];

    this.listTieRet = [
      { label: '10 Años / 15 años', value: '1' },

    ];

    this.listDispFin = [
      { label: 'Conservar y Archivar', value: '1' },
    ];

    this.listIdentProce = [
      { label: 'Crítico', value: '1' },
      { label: 'No Crítico', value: '2' },
    ];

    this.listGenPro = [
      { label: 'Producto', value: '1' },
      { label: 'Servicio', value: '2' },
      { label: 'Producto y Servicio', value: '3' },
    ];

    this.listTIpCli = [
      { label: 'Interno', value: '1' },
      { label: 'Externo', value: '2' },
      { label: 'Interno y Externo', value: '3' },
    ];

    this.listTipPro = [
      { label: 'No se', value: '1' },
    ];

    this.listLinNeg = [
      { label: 'Microfinanzas', value: '1' },
      { label: 'Minorista', value: '2' },
      { label: 'Compensación de pago', value: '3' },
      { label: 'Tarjetas', value: '4' },
      { label: 'Tesorería Tradicional', value: '5' },
      { label: 'Comercial', value: '6' },
      { label: 'Microfinanzas y Minorista', value: '7' },
      { label: 'No Aplica', value: '8' },
    ];

    this.listResponsable = [
      { label: 'Elaboracion', value: 'Elaboracion' },
      { label: 'Certificacion', value: 'Certificacion' },
      { label: 'Actualizacion', value: 'Actualizacion' },
      { label: 'Revision', value: 'Revision' },
      { label: 'Autorizacion', value: 'Autorizacion' },
      { label: 'Aprobacion', value: 'Aprobacion' },
    ];

    this.listFlow = [];
    this.listDivision = [];
    this.selectedTipDoc = {};
    this.checkedAuth = false;
    this.mostrarLibro = false;
    this.blocked = true;
    this.listFileDigUpload = [];

    if (this.CreateDocService.listFiles == undefined) {
      this.router.navigate(['boards/36/add/upload-component']);
    }

    this.uploadsDocuments(this.CreateDocService.listFiles);
    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
    this.user = 'etene';
    console.log('ESTE ES EL USUARIO: ', this.currentUser)
    //console.log(this.currentUser);

    this.readOnly = false;

    this.isNew = false;
    this.docDialog = false;
    this.listDocumentsUpload = null;
    this.listFileUpload = null;

    this.secuenciaAux = "";

    //console.log('ESTE ES EL USUARIO: ',this.currentUser.username)
    this.listarProcesos('etene');
    this.listarTipoDocumento();
    this.listarPermisos();
    this.listarCargos();
    this.blocked = false;
    this.getFlujo();
    this.onReorder("");

    this.profile = {
      userProfile: {
        name: this.currentUser.username,
        email: this.currentUser.username + '@crea.fin.ec'
      }
    }



    if (this.num_documento_tmp != undefined && this.estado_tmp != undefined && this.tipo_tmp != undefined) {
      this.isEdit = true;
      this.openNew('D');
      this.getDocumentByNum(this.num_documento_tmp);
    }

  }

  cambio(e) {
    if (e.id == 'ND') {
      this.openNew('D');
    } else if (e.id == 'NV') {
      this.openNew('V');
    } else if (e.id == 'BACK') {
      if (this.isEdit) {
        this.CreateDocService.listFiles = undefined;
        this.router.navigate(["boards/36/add/upload-component/" + this.tipo_tmp + "/" + this.num_documento_tmp + "/" + this.estado_tmp]);
      } else {
        this.router.navigate(['boards/36/add/sel-type-component']);
      }
    }
  }

  //GUARDA EL CONTRATO
  async saveRecord() {

    this.document.NUM_DOCUMENTO = this.numero_documento;

    if (this.checkedAuth || this.selectedTipDoc.exige_flujo == 'S') {
      if (this.listFlow.length == 0 && !this.flujoBorrado) {
        this.messageWarning('Error', 'No esta definido un flujo para el Tipo Documento seleccionado')
        return;
      }
    }


    if (this.checkedAuth || this.selectedTipDoc.exige_flujo == 'S') {
      if (this.listFlow.length == 0 && !this.flujoBorrado) {
        this.messageWarning('Error', 'No esta definido un flujo para el Tipo Documento seleccionado')
        return;
      }
    }

    if (this.ViewObservations) {
      if (this.document.RESUMEN.length == 0) {
      //if (this.document.RESUMEN.length == 0 || this.document.RESUMEN.length < 25) {
        this.messageWarning('Error', 'Las observaciones deben ser llenadas')
        return;
      }
    }

    var fecha_documento = null;
    var anio = null;
    this.submitted = true;

    if (!this.document.FECHA_DOCUMENTO || !this.document.ID_PROCESO || !this.document.ID_PERMISO || !this.name_record || (this.checkedDoc && !this.document.RESUMEN) || (this.checkedDoc && this.checkedAuth && !this.nombre_flujo)) {
      this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000 });
      return;
    }

    if (!this.selectedPermiso) {
      this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Tiene que especificar los permisos', life: 5000 });
      return;
    }

    console.log('saber si es edicion y el numero de doc', this.isEdit, this.document.NUM_DOCUMENTO)

    if (!this.isEdit) {
      var existe_documento = await this.docService.getDocumentByNumero(this.document.NUM_DOCUMENTO, "1").catch(
        resp => {
          console.log("RESPONSE: ", resp);
        }
      );
    }
    else{
      if(this.document.NUM_DOCUMENTO !=  this.num_documento_tmp)
      {
        var existe_documento = await this.docService.getDocumentByNumero(this.document.NUM_DOCUMENTO, "1").catch(
          resp => {
            console.log("RESPONSE: ",resp);
          }
        );
      }
    }


    if (existe_documento != undefined) {
      if (existe_documento.error == 'Ok') {
        if (existe_documento.data != null || existe_documento.data != undefined) {
          if (existe_documento.data.items.length > 0) {
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Ya existe un Registro con el código: ' + this.document.NUM_DOCUMENTO, life: 5000 });
            return;
          }
        }
      }
    }

    this.siglasProcesos = (this.listProcesos.filter(f => this.document.ID_PROCESO === f.id))[0].siglas_proceso;

    try {
      fecha_documento = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "dd/MM/yyyy");
      anio = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "yyyy");
    }
    catch
    {
      var d = (this.document.FECHA_DOCUMENTO + "").split('/');
      var fecha = new Date(d[2] + "/" + d[1] + "/" + d[0]);
      fecha_documento = this.document.FECHA_DOCUMENTO;
      anio = fecha.getFullYear();
    }

    /*if (this.document.ID_PROCESO=='JEF')
      this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.selectedAgencia.SIGLAS}-${this.selectedAgencia.NUMERO}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${anio}`;
    else 
      this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.siglasProcesos}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${anio}`;
    */

    /*if (this.document.ID_PROCESO=='JEF'){
       this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.selectedAgencia.SIGLAS}-${this.selectedAgencia.NUMERO}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${anio}`;
    }else {
      if(this.selectedTipDoc.siglas=='AC'){
        this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.siglasProcesos}-${this.zfill(Number(this.document.SECUENCIA), 3)}`;
      }else{
        this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.siglasProcesos}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${anio}`;
      }
      
    }*/
    this.document.NUM_DOCUMENTO = this.numero_documento;
    this.document.FECHA_CREACION = this.datePipe.transform(Date.now(), "dd/MM/yyyy HH:mm:ss");
    this.document.FECHA_DOCUMENTO = fecha_documento;
    this.document.USUARIO_CREACION = this.currentUser.username;
    this.document.ASUNTO = this.name_record;
    this.document.RECTIFICA = this.isRectificacion

    let flujoTmp: any = {};
    if (this.checkedAuth && !this.flujoBorrado) {
      console.log("entra a flujo tmp", this.flujoBorrado);
      if (this.SelectedFlujo != null) {
        //console.log("SELECTED FLUJO: ",this.SelectedFlujo);
        flujoTmp.tipo = this.selectedTipoAuth;//1: JERARQUICO, 2 NO JERARQUICO
        flujoTmp.tipo_flujo = "2";//1: ESPECIFICO, 2: TIPO_DOCUMENTO
        flujoTmp.detalle = this.listFlow;
        flujoTmp.id_flujo_cab = this.id_flujo_cab;
        //flujoTmp = this.SelectedFlujo;
        flujoTmp.isNew = "N";
      } else {
        flujoTmp.tipo = this.selectedTipoAuth;//1: JERARQUICO, 2 NO JERARQUICO
        flujoTmp.tipo_flujo = "1";//1: ESPECIFICO, 2: TIPO_DOCUMENTO
        flujoTmp.detalle = this.listFlow;
        flujoTmp.nombre_flujo = this.nombre_flujo;
        flujoTmp.isNew = "S";
      }
      if(!this.ViewObservations){
        this.document.ID_TIPODOCUMENTO = this.selectedTipDoc.id;
      }
      this.document.FLUJO_AUTORIZACION = flujoTmp;
    }

    if (this.listFlow.length == 0 && !this.flujoBorrado) {
      this.listFlow = [];
      /********cambio para los que no tiene  firma */
      //this.listFlow= [...this.listFlow,{nivel: '0', rol: 'AUTOR', usuario_nivel: this.currentUser.username, responsable : '', es_autor: 'S', name: this.currentUser.fullName}];
      //fin de cambio

      flujoTmp.tipo = this.selectedTipoAuth;//1: JERARQUICO, 2 NO JERARQUICO
      flujoTmp.tipo_flujo = "1";//1: ESPECIFICO, 2: TIPO_DOCUMENTO
      flujoTmp.detalle = this.listFlow;
      flujoTmp.nombre_flujo = this.nombre_flujo;
      flujoTmp.isNew = "S";
      this.document.FLUJO_AUTORIZACION = flujoTmp;
    }

    if (this.flujoBorrado) {
      this.document.ID_TIPODOCUMENTO = this.selectedTipDoc.id;
    }

    this.document.ESTADO = 1;
    this.document.ELIMINADO = "N";
    this.document.TIPO = "2";

    if (!this.isEdit) {
      this.document.VERSION_ACTUAL = '1';
      this.document.VERSION_MENOR = '0';
      this.document.REVISION = '0';
    }

    this.ProAlm.ALM_DIG = "";
    this.ProAlm.ALM_FIS = "";
    this.ProAlm.PROTECCION_REG = "";
    this.ProAlm.UBICACION_PROTECCION = "";
    this.ProAlm.TIEMPO_RETENCION = "";
    this.ProAlm.DISP_FINAL = "";

    if (this.selectedTipDoc.id == 5) {
      this.ProAlm.IDENT_PROCESO = "";
      this.ProAlm.GENERA_PROCESO = "";
      this.ProAlm.TIPO_CLIENTE = "";
      this.ProAlm.TIPO_PROCESO = "";
      this.ProAlm.LINEA_NEGOCIO = "";
    }

    this.document.PROTECCION_ALMACENAMIENTO = this.ProAlm;

    if (this.document.PERMISOSCARGO == undefined || this.document.PERMISOSCARGO == null) this.document.PERMISOSCARGO = [];

    console.log('PERMISOS CARGO: ', this.document.PERMISOSCARGO);

    console.log("ISEDIT: ", this.isEdit);
    console.log('DOCUMENTO A GUARDAR: ', this.document);

    /*  validaciones solciitadas*/
    if (this.document.NUM_DOCUMENTO == "" || this.document.NUM_DOCUMENTO == null) {
      this.messageWarning('Información', 'Aun no se ha generado una codificacion para el registro');
      return;
    }
    
    if (this.document.SECUENCIA == "" || this.document.SECUENCIA == null) {
      this.messageWarning('Información', 'Registro sin secuencia');
      return;
    }
    

    console.log('List Flow', this.listFlow);
    if (this.listFileDigUpload.length > 0) {
      this.confirmationService.confirm({
        message: this.flujoBorrado ? 'Estoy seguro de Grabar la Información, y acepto que los documentos contienen información correcta y verídica, así como también me hago responsable' +
          ' de los datos contenidos en los documentos.' : '¿Esta seguro de realizar esta acción?',
        header: 'Confirmación',
        icon: 'pi pi-exclamation',
        accept: () => {
          this.blocked = true;
          /******************************************************/

          /* var conError = false;
           var cont:number=0;
           
           for (let f of this.listFileDigUpload) {
             const formData = new FormData();
             var fileupload: File = f.file;
 
             formData.append('tipo', "D");
             formData.append('file', fileupload, f.filename);
             formData.append('id_documento', "1");
             formData.append('id_version', "1");
             formData.append('usuario_crea', this.currentUser.idUsuario);
             formData.append('listFlow',JSON.stringify(this.listFlow));
             console.log(formData);
             if (cont==1){
               this.docService.signDocumentos(formData)
               .then(
                 data => {
                   console.log('DATA:  ', data);
                   if (!conError) {
                     //this.message();
                     this.messageService.add({ severity: 'success', summary: 'Información', detail: 'GUARDADO CORRECTAMENTE', life: 6000 });
                     this.docDialog = false;
                     this.blocked = false;
 
 
                   } else {
                     this.messageService.add({ severity: 'warn', summary: 'Información', detail: 'GUARDADO CON ERRORES', life: 6000 });
                     this.docDialog = false;
                     this.blocked = false;
                   }
                   var fileURL = null;
                   this.docService.descargarDocumento(data.data)
                   .pipe(first())
                   .subscribe(
                       data => {
                           var file = new File([data],"SIGNED-"+f.filename, {type: 'application/pdf'});
                           //var file = new File([myBlob], "name");
                           //fileURL = URL.createObjectURL(file);
                           //this.pdfSrc = fileURL;
                           //this.docDialog = true;
                           this.showPdf("", file);
                       },
                       error => {
                           console.log("ERROOOOOOORRRRRRR: "+error);
                           Swal.fire({
                               icon: 'warning',
                               //title: 'Oops...',
                               text: (`No se encontró el archivo `+data.data),
                               timer: 4000
                           });
                       });
 
                 },
                 error => {
                   console.log("error: " + error);
 
                 });
             }
             cont++;
           }*/

          /************************************************/
          console.log(this.document);
          //return;
           this.docService.save(this.document, 'N')
            .pipe(first())
            .subscribe( 
              async data =>  {
                var cont = 1;
                console.log("GUARDO EL TEXTO DEL DOCUMENTO");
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
                    //formData.append('listFlow', JSON.stringify(this.listFlow));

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
                    //formData.append('listFlow',JSON.stringify(this.listFlow));
                    formData.append('listFlow',flujo);

                    formData.append('isEdit', (this.isEdit ? 'S' : 'N'));
                    console.log(formData);

                     await this.docService.uploadDocumentos(formData)
                      .then(
                        async data => {
                          console.log('DATA:  ', data);
                          //this.message();
                          //this.messageService.add({ severity: 'success', summary: 'Información', detail: 'GUARDADO CORRECTAMENTE', life: 6000 });
                          //this.docDialog = false;
                          //this.blocked = false;
                        },
                        error => {
                          console.log("error: " + error);
                          this.blocked = false;
                        });

                    cont++;



                  }
                  this.docDialog = false;
                  this.blocked = false;
                  if (this.isEdit) {
                    this.router.navigate(["boards/47/aprobacion"]);
                  } else {
                    this.router.navigate(["boards/GDC"]);
                  }

                  this.CreateDocService.listFiles = undefined;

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

  //GUARDA EL CONTRATO
  async saveUploadRecord() {
    var ID_DOCUMENTO='0';
    var ID_VERSION='0';
    //console.log(JSON.stringify(this.document));
    this.document.NUM_DOCUMENTO = this.numero_documento;

    if (this.checkedAuth || this.selectedTipDoc.exige_flujo == 'S') {
      if (this.listFlow.length == 0 && !this.flujoBorrado) {
        this.messageWarning('Error', 'No esta definido un flujo para el Tipo Documento seleccionado')
        return;
      }
    }


    if (this.checkedAuth || this.selectedTipDoc.exige_flujo == 'S') {
      if (this.listFlow.length == 0 && !this.flujoBorrado) {
        this.messageWarning('Error', 'No esta definido un flujo para el Tipo Documento seleccionado')
        return;
      }
    }

    if (this.ViewObservations) {
      if (this.document.RESUMEN.length == 0) {
      //if (this.document.RESUMEN.length == 0 || this.document.RESUMEN.length < 25) {
        this.messageWarning('Error', 'Las observaciones deben ser llenadas')
        return;
      }
    }

    var fecha_documento = null;
    var anio = null;
    this.submitted = true;

    if (!this.document.FECHA_DOCUMENTO || !this.document.ID_PROCESO || !this.document.ID_PERMISO || !this.name_record || (this.checkedDoc && !this.document.RESUMEN) || (this.checkedDoc && this.checkedAuth && !this.nombre_flujo)) {
      this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000 });
      return;
    }

    if (!this.selectedPermiso) {
      this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Tiene que especificar los permisos', life: 5000 });
      return;
    }

    console.log('saber si es edicion y el numero de doc', this.isEdit, this.document.NUM_DOCUMENTO)

    if (!this.isEdit) {
      var existe_documento = await this.docService.getDocumentByNumero(this.document.NUM_DOCUMENTO, "1").catch(
        resp => {
          console.log("RESPONSE: ", resp);
        }
      );
    }
    else{
      if(this.document.NUM_DOCUMENTO !=  this.num_documento_tmp)
      {
        var existe_documento = await this.docService.getDocumentByNumero(this.document.NUM_DOCUMENTO, "1").catch(
          resp => {
            console.log("RESPONSE: ",resp);
          }
        );
      }
    }


    if (existe_documento != undefined) {
      if (existe_documento.error == 'Ok') {
        if (existe_documento.data != null || existe_documento.data != undefined) {
          if (existe_documento.data.items.length > 0) {
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Ya existe un Registro con el código: ' + this.document.NUM_DOCUMENTO, life: 5000 });
            return;
          }
        }
      }
    }

    this.siglasProcesos = (this.listProcesos.filter(f => this.document.ID_PROCESO === f.id))[0].siglas_proceso;

    try {
      fecha_documento = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "dd/MM/yyyy");
      anio = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "yyyy");
    }
    catch
    {
      var d = (this.document.FECHA_DOCUMENTO + "").split('/');
      var fecha = new Date(d[2] + "/" + d[1] + "/" + d[0]);
      fecha_documento = this.document.FECHA_DOCUMENTO;
      anio = fecha.getFullYear();
    }

    this.document.NUM_DOCUMENTO = this.numero_documento;
    this.document.FECHA_CREACION = this.datePipe.transform(Date.now(), "dd/MM/yyyy HH:mm:ss");
    this.document.FECHA_DOCUMENTO = fecha_documento;
    this.document.USUARIO_CREACION = this.currentUser.username;
    this.document.ASUNTO = this.name_record;
    this.document.RECTIFICA = this.isRectificacion

    let flujoTmp: any = {};
    if (this.checkedAuth && !this.flujoBorrado) {
      console.log("entra a flujo tmp", this.flujoBorrado);
      if (this.SelectedFlujo != null) {
        //console.log("SELECTED FLUJO: ",this.SelectedFlujo);
        flujoTmp.tipo = this.selectedTipoAuth;//1: JERARQUICO, 2 NO JERARQUICO
        flujoTmp.tipo_flujo = "2";//1: ESPECIFICO, 2: TIPO_DOCUMENTO
        flujoTmp.detalle = this.listFlow;
        flujoTmp.id_flujo_cab = this.id_flujo_cab;
        //flujoTmp = this.SelectedFlujo;
        flujoTmp.isNew = "N";
      } else {
        flujoTmp.tipo = this.selectedTipoAuth;//1: JERARQUICO, 2 NO JERARQUICO
        flujoTmp.tipo_flujo = "1";//1: ESPECIFICO, 2: TIPO_DOCUMENTO
        flujoTmp.detalle = this.listFlow;
        flujoTmp.nombre_flujo = this.nombre_flujo;
        flujoTmp.isNew = "S";
      }
      if(!this.ViewObservations){
        this.document.ID_TIPODOCUMENTO = this.selectedTipDoc.id;
      }
      this.document.FLUJO_AUTORIZACION = flujoTmp;
    }

    if (this.listFlow.length == 0 && !this.flujoBorrado) {
      this.listFlow = [];
      /********cambio para los que no tiene  firma */
      //this.listFlow= [...this.listFlow,{nivel: '0', rol: 'AUTOR', usuario_nivel: this.currentUser.username, responsable : '', es_autor: 'S', name: this.currentUser.fullName}];
      //fin de cambio

      flujoTmp.tipo = this.selectedTipoAuth;//1: JERARQUICO, 2 NO JERARQUICO
      flujoTmp.tipo_flujo = "1";//1: ESPECIFICO, 2: TIPO_DOCUMENTO
      flujoTmp.detalle = this.listFlow;
      flujoTmp.nombre_flujo = this.nombre_flujo;
      flujoTmp.isNew = "S";
      this.document.FLUJO_AUTORIZACION = flujoTmp;
    }

    if (this.flujoBorrado) {
      this.document.ID_TIPODOCUMENTO = this.selectedTipDoc.id;
    }

    this.document.ESTADO = 1;
    this.document.ELIMINADO = "N";
    this.document.TIPO = "2";

    if (!this.isEdit) {
      this.document.VERSION_ACTUAL = '1';
      this.document.VERSION_MENOR = '0';
      this.document.REVISION = '0';
    }

    this.ProAlm.ALM_DIG = "";
    this.ProAlm.ALM_FIS = "";
    this.ProAlm.PROTECCION_REG = "";
    this.ProAlm.UBICACION_PROTECCION = "";
    this.ProAlm.TIEMPO_RETENCION = "";
    this.ProAlm.DISP_FINAL = "";

    if (this.selectedTipDoc.id == 5) {
      this.ProAlm.IDENT_PROCESO = "";
      this.ProAlm.GENERA_PROCESO = "";
      this.ProAlm.TIPO_CLIENTE = "";
      this.ProAlm.TIPO_PROCESO = "";
      this.ProAlm.LINEA_NEGOCIO = "";
    }

    this.document.PROTECCION_ALMACENAMIENTO = this.ProAlm;

    if (this.document.PERMISOSCARGO == undefined || this.document.PERMISOSCARGO == null) this.document.PERMISOSCARGO = [];

    console.log('PERMISOS CARGO: ', this.document.PERMISOSCARGO);

    console.log("ISEDIT: ", this.isEdit);
    console.log('DOCUMENTO A GUARDAR: ', this.document);

    /*  validaciones solciitadas*/
    if (this.document.NUM_DOCUMENTO == "" || this.document.NUM_DOCUMENTO == null) {
      this.messageWarning('Información', 'Aun no se ha generado una codificacion para el registro');
      return;
    }
    
    if (this.document.SECUENCIA == "" || this.document.SECUENCIA == null) {
      this.messageWarning('Información', 'Registro sin secuencia');
      return;
    }
    

    console.log('List Flow', this.listFlow);
    if (this.listFileDigUpload.length > 0) {
      this.confirmationService.confirm({
        message: this.flujoBorrado ? 'Estoy seguro de Grabar la Información, y acepto que los documentos contienen información correcta y verídica, así como también me hago responsable' +
          ' de los datos contenidos en los documentos.' : '¿Esta seguro de realizar esta acción?',
        header: 'Confirmación',
        icon: 'pi pi-exclamation',
        accept: async () => {
          this.blocked = true;
          var cont = 1;    
          var conError = false;
          //console.log(this.document);

                  for (let f of this.listFileDigUpload) {
                    const formData = new FormData();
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
                    //formData.append('listFlow', JSON.stringify(this.listFlow));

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
                    //formData.append('listFlow',JSON.stringify(this.listFlow));
                    formData.append('listFlow',flujo);

                    formData.append('isEdit', (this.isEdit ? 'S' : 'N'));
                    console.log(formData);

                    await this.docService.saveUploadDocumentos(formData)
                      .then(
                        data => {
                          console.log('DATA:  ', data);
                          console.log('cont:  ', cont);
                          let jsonObj = JSON.parse(data.data);
                          ID_DOCUMENTO = jsonObj.ID_DOCUMENTO;
                          ID_VERSION = jsonObj.ID_VERSION;
                          //this.message();
                          //this.messageService.add({ severity: 'success', summary: 'Información', detail: 'GUARDADO CORRECTAMENTE', life: 6000 });
                          //this.docDialog = false;
                          //this.blocked = false;
                        },
                        error => {
                          console.log("error: " + error);
                          this.blocked = false;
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
                  if (this.isEdit) {
                    this.router.navigate(["boards/47/aprobacion"]);
                  } else {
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


  async showPdf(div, file) {
    console.log(file);
    this.viewSDKClient.ready().then(() => {
      if (this.isValidPDF(file)) {
        const fileName = file.name;
        console.log(fileName);
        const reader = new FileReader();
        reader.onloadend = e => {
          const filePromise = Promise.resolve(e.target.result);
          /* Helper function to render the file using PDF Embed API. */
          this.viewSDKClient.previewFileUsingFilePromise(div, { embedMode: "LIGHT_BOX" }, filePromise, fileName, this.profile, false).then(() => console.log("FILE: ", this.viewSDKClient.fileDownload));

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

  async openNew(tipo: string) {
    console.log('PROCESOS: ', this.listProcesos);
    this.isNewVersion = tipo == 'V';
    this.blocked = false;
    this.selectedPermisosCargos = [];
    this.selectedPermiso = null;
    this.isNew = true;
    this.docDialog = true;
    this.ProAlm = {};
    this.document = {};
    this.document.VERSION = "1";
    this.document.ID_DOCUMENTO = "";
    this.selectedTipoVersion = null;
    this.numero_documento = this.num_documento_tmp;
    this.submitted = false;
    //this.document.FECHA_DOCUMENTO = new Date();
    this.document.ID_PROCESO = this.procesoDefault;

    console.log("DOCUMENTO: ", this.document)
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
    if (event) {
      for (let file of event) {
        //console.log(file);
        this.listFileDigUpload.push({ tipo_documento: { label: "Documento", value: '11' }, filename: this.formatString(event[cont].name), file: file, size: (Number(file.size) / (1024 * 1024)).toFixed(2) + 'MB' });
        cont++;
      }

      console.log(this.listFileDigUpload);
    }
  }


  listarProcesos(user: string) {
    this.listProcesos = null;
    this.docService.getProcesos(user)
      .pipe(first())
      .subscribe(
        async data => {
          console.log('listarProcesos:  ', data.data);
          this.listProcesos = data.data;
          //var procesoDefComp=this.listProcesos.find(x=>x.default === "1");
          //this.procesoDefault = procesoDefComp.id;
          await this.personaProceso(this.currentUser.username);
          //await this.listarSubProcesos(this.user, procesoDefComp);
        },
        error => {
          console.log("error MAO: " + error);
        });
  }

  personaProceso(user: string) {
    this.UserProceso = null;
    this.docService.getPersonaProceso(user)
      .pipe(first())
      .subscribe(
        async data => {
          this.UserProceso = data.data;
          var procesoDefComp = this.listProcesos.find(x => x.id === this.UserProceso.items[0].ID_PROCESO);
          this.procesoDefault = procesoDefComp.id;

          console.log("proceso defecto", this.procesoDefault);

          if (this.procesoDefault == 'JEF') {
            this.listarOficinas();
          }
          await this.listarSubProcesos(this.user, procesoDefComp.id);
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
          console.log('listarSubProcesos:  ', data.data);
          this.listDivision = data.data;
        },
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
          console.log('listarTipoDocumento:  ', data.data.items);
          this.listTipoDoc = data.data.items;
        }
        ,
        error => {
          console.log("error MAO: " + error);
        });
  }

  //ENVIAR DOCUMENTOS ESPECIFICOS
  /*async listarDocumentoEspecifico() {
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
  }*/

  async listarPermisos() {
    //this.listProcesos = null;
    await this.docService.listPermisos()
      .pipe(first())
      .subscribe(
        async data => {
          console.log('PERMISOOOOOSSS:  ', data.data);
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

  async getSecuencia(id_tipodocumento: string, id_proceso: string, tipo: string, anio: string) {
    await this.docService.getSecuencia(id_tipodocumento, id_proceso, tipo, anio)
      .then(
        data => {
          this.document.SECUENCIA = this.zfill(data.data, 3);
          this.secuenciaAux = this.document.SECUENCIA;
        },
        error => {
          console.log("error MAO: " + error);
        });
  }

  async getSecuencianNueva(plantillaSec: string, anio: string) {
    await this.docService.getSecuenciaNueva(plantillaSec.replace("?", ""), anio)
      .then(
        data => {
          this.document.SECUENCIA = this.zfill(data.data, 3);
          console.log('SECUENCIA nueva:  ', data.data);
          this.secuenciaAux = this.document.SECUENCIA;
        },
        error => {
          console.log("error MAO: " + error);
        });
  }

  async getFlujo() {
    var resp = await this.docService.getFlujoTipoDocumento('%', '2', this.currentUser.username);
    this.results = resp.data;
  }

  listarOficinas() {
    this.listOficinas = null;
    this.docService.getAgenciasGdc()
      .pipe(first())
      .subscribe(
        data => {
          this.listOficinas = data.data;
          console.log("agencias", this.listOficinas);
        },
        error => {
          this.messageService.add({ severity: 'warn', summary: 'Información', detail: error, life: 5000 });
          console.log("ERROOOOOOORRRRRRR: " + error);

        });
  }

  async onChangeAgencia(event) {
    var año;
    var fecha_documento;
    try {
      fecha_documento = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "dd/MM/yyyy");
      año = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "yyyy");
    } catch {
      fecha_documento = this.document.FECHA_DOCUMENTO;
      año = new Date(this.document.FECHA_DOCUMENTO).getFullYear();
    }

    this.selectedAgencia = (this.listOficinas.filter(a => event.value == a.ID))[0];
    console.log('SELECTED AGENCIA: ', this.selectedAgencia);
    this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.selectedAgencia.SIGLAS}-${this.selectedAgencia.NUMERO}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${año}`;
  }

  async onChangeProceso(event) {
    console.log(event)
    var fecha_documento;
    var año;

    this.siglasProcesos = (this.listProcesos.filter(f => event.value === f.id))[0].siglas_proceso;
    this.selectedAgencia = null;
    this.document.NUM_DOCUMENTO = null;
    this.listOficinas = null;

    await this.listarSubProcesos(this.user, event.value);

    if (this.selectedTipDoc.id != undefined) {
      console.log(this.selectedTipDoc);
      this.checkedAuth = this.selectedTipDoc.exige_flujo == 'S';
      await this.changeCodification();
    }


    /*try{
      fecha_documento  = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "dd/MM/yyyy");
      año = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "yyyy");
    }catch{
      fecha_documento = this.document.FECHA_DOCUMENTO;
      año = new Date(this.document.FECHA_DOCUMENTO).getFullYear();
    }
    if (this.document.ID_PROCESO=='JEF')
      this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.selectedAgencia.SIGLAS}-${this.selectedAgencia.NUMERO}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${año}`;
    else 
      this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.siglasProcesos}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${año}`;*/
  }

  onBlurSecuencia() {
    if (this.document.SECUENCIA) {
      this.secuenciaAux = this.document.SECUENCIA;
      console.log("llega a respaldar la secuencia", this.secuenciaAux);
    }
  }

  onChangeDivision(event) {

    var fecha_documento;
    var año;

    console.log(event);
    this.siglasProcesos = (this.listProcesos.filter(f => event.value === f.id))[0].siglas_proceso;

    this.selectedAgencia = null;
    this.document.NUM_DOCUMENTO = null;
    this.document.ID_SUCURSAL = null;
    this.listOficinas = null;

    /*try{
      fecha_documento  = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "dd/MM/yyyy");
      año = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "yyyy");
    }catch{
      fecha_documento = this.document.FECHA_DOCUMENTO;
      año = new Date(this.document.FECHA_DOCUMENTO).getFullYear();
    }
    if (this.document.ID_PROCESO=='JEF')
    this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.selectedAgencia.SIGLAS}-${this.selectedAgencia.NUMERO}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${año}`;
  else 
    this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.siglasProcesos}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${año}`;*/

  }


  onChangePermisos(event) {
    console.log("PERMISOS: ", event);
    this.selectedPermisosCargos = [];
    this.document.PERMISOSCARGO = [];
    if (event.value.permisos_adicionales == 'S') {
      this.docDialogPermisos = true;
    }
    this.document.ID_PERMISO = event.value.id;
    console.log(this.document);
  }



  async onChangeTipoDoc(event) {
    if (!this.document.ID_PROCESO) {
      this.messageWarning('Información', 'Seleccione el proceso')
      return
    }

    this.checkedAuth = this.selectedTipDoc.exige_flujo == 'S';

    await this.changeCodification();

    /*var año = null;

    await this.getSecuencia(event.value.id, this.document.ID_PROCESO,"2");
    this.siglasTipDoc = this.selectedTipDoc.siglas;
    this.mostrarLibro = this.selectedTipDoc.mostrar_libro == 'S';

    console.log(this.selectedTipDoc);

    try{
      año = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "yyyy");
    }catch{
      año = new Date(this.document.FECHA_DOCUMENTO).getFullYear();
    }

    if (this.document.ID_PROCESO=='JEF')
      this.numero_documento = `${this.selectedTipDoc.siglas}-${this.selectedAgencia.SIGLAS}-${this.selectedAgencia.NUMERO}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${año}`;
    else 
      this.numero_documento = `${this.selectedTipDoc.siglas}-${this.siglasProcesos}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${año}`;
*/
  }

  async onRowSelect(event) {

    if (!this.document.ID_PROCESO) {
      this.messageWarning('Información', 'Seleccione el proceso')
      this.selectedTipDoc = {};
      return
    }

    if (!this.document.FECHA_DOCUMENTO) {
      this.messageWarning('Información', 'Seleccione una Fecha')
      this.selectedTipDoc = {};
      return
    }

    this.disableAddBtn = true;
    this.listFlow = [];
    this.selectedTipDoc = {};
    console.log("EVENTO", event);
    this.messageService.add({ severity: 'info', summary: 'Documento Seleccionado', detail: event.data.nombre });
    this.nombre_flujo = event.data.nombre;
    var cab: any = {};
    var lista: any[] = [];
    if (event.data != undefined) {
      this.checkedAuth = true;
      this.checkedDoc = false;
      this.selectedTipDoc = this.listTipoDoc.find(e => e.id == event.data.id_tipo_documento.toString());

      this.siglasProcesos = (this.listProcesos.find(x => x.id === this.procesoDefault)).siglas_proceso;

      //cambio por nueva secuencia 13/01/2022
      //await this.getSecuencia(this.selectedTipDoc.id, this.document.ID_PROCESO,"2");

      cab = event.data;
      lista = event.data.detalle;
      console.log("LISTA: ", lista);
      this.id_flujo_cab = cab.id_flujo_cab;
      this.selectedTipoAuth = cab.tipo;
      this.SelectedFlujo = cab;
      //this.listFlow= [...this.listFlow,{nivel: '0', rol: 'AUTOR', usuario_nivel: this.currentUser.username}];
      this.listFlow = [...this.listFlow, { nivel: '0', rol: 'Responsable de Elaboración', usuario_nivel: this.currentUser.username, responsable: '', es_autor: 'S', name: this.currentUser.fullName }];
      lista.forEach(e => {
        this.listFlow = [...this.listFlow, { nivel: e.nivel, rol: e.rol, usuario_nivel: e.usuario_nivel, responsable: e.responsable, es_autor: 'N', name: e.fullName }];
        this.listFlowTmp = [...this.listFlow, { nivel: e.nivel, rol: e.rol, usuario_nivel: e.usuario_nivel, responsable: e.responsable, es_autor: 'N', name: e.fullName }];
      });

    } else {
      this.listFlow = [];
      this.listFlow = [...this.listFlow, { nivel: '0', rol: 'Responsable de Elaboración', usuario_nivel: this.currentUser.username, responsable: '', es_autor: 'S', name: this.currentUser.fullName }];
      //this.listFlow= [...this.listFlow,{nivel: '0', rol: 'AUTOR', usuario_nivel: this.currentUser.username}];
    }

    //Aqui se agrega una variable  para visualizar el campo Observaciones
    await this.isFlujoEspecial(this.document.ID_PROCESO,this.id_flujo_cab);

    //Codificacion
    await this.changeCodification();

    //console.log(this.listFlow);
    //this.searchDocument();
    //this.over.hide();
  }

  isFlujoEspecial(id_proceso,id_flujo_cab){
    return this.docService.getFlujoEspecial(id_proceso,id_flujo_cab)
            .toPromise().then( data => {
              console.log("data especial",data);
              var flujoData = data.data;
              //console.log(flujoData.length);
                if(flujoData.length>0){
                  this.document.ID_TIPODOCUMENTO = flujoData[0].id_tipodocumento;
                  this.ViewObservations = true;
                }else{
                  this.ViewObservations = false;
                }
            },
            error => {
              console.log('error getFlujoEspecial', error);
              this.ViewObservations = false;
            });
  }

  onRowUnselect(event) {
    console.log(event);
  }

  message(title: string, msg: string) {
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

  messageWarning(title: string, msg: string) {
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
    if (this.isEdit || this.num_documento_tmp) {
      console.log("regresa como si fuera edicion");
      this.CreateDocService.listFiles = undefined;
      this.router.navigate(["boards/36/add/upload-component/" + this.tipo_tmp + "/" + this.num_documento_tmp + "/" + this.estado_tmp]);
    }

  }

  hideDialogPermisosCargos() {
    this.docDialogPermisos = false;
    if (this.selectedPermisosCargos) {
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

  /*onBlurSecuencia() {

    var año = null;
    try{
      año = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "yyyy");
    }catch{
      año = new Date(this.document.FECHA_DOCUMENTO).getFullYear();
    }

    if (this.document.ID_PROCESO=='JEF')
      this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.selectedAgencia.SIGLAS}-${this.selectedAgencia.NUMERO}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${año}`;
    else 
      this.document.NUM_DOCUMENTO = `${this.selectedTipDoc.siglas}-${this.siglasProcesos}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${año}`;
  }*/

  formatString(filename: string): string {
    console.log('FILENAME: ', filename);

    var txt = "";
    try {
      txt = ((filename).normalize('NFD').replace(/[\u0300-\u036f]/g, "").replace(new RegExp(' ', 'g'), '-').replace(new RegExp(/['"]/g), "").replace(new RegExp(/[´]/g), ""));
    } catch {
      txt = filename;
    }
    console.log('FILENAME-FORMATEADO: ', txt);
    return txt;
  }

  async getFlujoTipoDocumento() {
    this.listFlow = [];
    this.listFlowTmp = [];
    await this.docService.getFlujoTipoDocumento(this.selectedTipDoc.id, '2', this.currentUser.username)
      .then(
        data => {
          var lista = [];
          var cab;
          console.log("APROBADORES: ", data);
          if (data.data[0] != undefined) {
            cab = data.data[0];
            lista = data.data[0].detalle;
            this.id_flujo_cab = cab.id_flujo_cab;
            this.selectedTipoAuth = cab.tipo;
            this.SelectedFlujo = cab;
            this.listFlow = [...this.listFlow, { nivel: '0', rol: 'Responsable de Elaboración', usuario_nivel: this.currentUser.username, responsable: '', es_autor: 'S', name: this.currentUser.fullName }];
            lista.forEach(e => {
              this.listFlow = [...this.listFlow, { nivel: e.nivel, rol: e.rol, usuario_nivel: e.usuario_nivel, responsable: e.responsable, es_autor: 'N', name: e.fullName }];
              this.listFlowTmp = [...this.listFlow, { nivel: e.nivel, rol: e.rol, usuario_nivel: e.usuario_nivel, responsable: e.responsable, es_autor: 'N', name: e.fullName }];
            });

          } else {
            this.listFlow = [];
            this.listFlow = [...this.listFlow, { nivel: '0', rol: 'Responsable de Elaboración', usuario_nivel: this.currentUser.username, responsable: '', es_autor: 'S', name: this.currentUser.fullName }];
          }
        });
  }

  async getFlujoTipoDocumentoByNum(numDocumento) {
    this.listFlow = [];
    this.listFlowTmp = [];
    await this.docService.getFlujoByNumDocumento(numDocumento)
      .then(
        data => {
          var lista = [];
          var cab;
          console.log("APROBADORES: ", data);
          if (data.data[0] != undefined) {
            cab = data.data[0];
            lista = data.data[0].detalle;
            this.id_flujo_cab = cab.id_flujo_cab;
            this.selectedTipoAuth = cab.tipo;
            this.SelectedFlujo = cab;
            this.listFlow = [...this.listFlow, { nivel: '0', rol: 'Responsable de Elaboración', usuario_nivel: this.currentUser.username, responsable: '', es_autor: 'S', name: this.currentUser.fullName }];
            lista.forEach(e => {
              this.listFlow = [...this.listFlow, { nivel: e.nivel, rol: e.rol, usuario_nivel: e.usuario_nivel, responsable: e.responsable, es_autor: 'N', name: e.fullName }];
              this.listFlowTmp = [...this.listFlow, { nivel: e.nivel, rol: e.rol, usuario_nivel: e.usuario_nivel, responsable: e.responsable, es_autor: 'N', name: e.fullName }];
            });

          } else {
            this.listFlow = [];
            this.listFlow = [...this.listFlow, { nivel: '0', rol: 'Responsable de Elaboración', usuario_nivel: this.currentUser.username, responsable: '', es_autor: 'S', name: this.currentUser.fullName }];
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
        error => {
          console.log(error);
        });
  }



  handleChange(e) {
    this.index = e.index;
  }

  addFlujo() {
    console.log(this.selectedTipoAuth);
    if (!this.selectedTipoAuth) {
      this.messageWarning('Información', 'Seleccione el Tipo de flujo')
      return;
    }

    if (!this.SelectedresponsableDe) {
      this.messageWarning('Información', 'Seleccione el Responsable de')
      return;
    }

    if (!this.SelectedUser) {
      this.messageWarning('Información', 'Seleccione el Usuario')
      return;
    }

    if (this.SelectedUser) {
      console.log(this.SelectedUser);
      if (this.listFlow.length == 0) {
        this.listFlow = [...this.listFlow, { nivel: '0', rol: 'Responsable de Elaboración', usuario_nivel: this.currentUser.username, responsable: '', es_autor: 'S', name: this.currentUser.fullName }];
        this.listFlow = [...this.listFlow, { nivel: 1, rol: this.SelectedUser.rol, usuario_nivel: this.SelectedUser.username, responsable: this.SelectedresponsableDe, es_autor: 'N', name: this.SelectedUser.name }];
      } else {
        this.listFlow = [...this.listFlow, { nivel: 1, rol: this.SelectedUser.rol, usuario_nivel: this.SelectedUser.username, responsable: this.SelectedresponsableDe, es_autor: 'N', name: this.SelectedUser.name }];
      }

      this.onReorder("");
    }
  }

  deleteFile(flow) {
    //console.log(file);
    let index = this.listFlow.findIndex(f => f.username == flow.username);
    this.listFlow.splice(index, 1);
    this.onReorder("");
  }

  onReorder(event) {
    if (this.selectedTipDoc.exige_flujo == 'S') {
      console.log(event);
      var cont = 1;
      if (this.listFlow != undefined) {
        this.listFlow.forEach(e => {
          e.order = cont;
          cont++;
        });
      }
    } else {
      //this.listFlow = [];
      //this.listFlow = [...this.listFlow,this.listFlowTmp];
    }
  }

  onSelectionChange(event) {
    console.log(event);
  }

  onHide(event) {
    if (this.isEdit) {
      this.CreateDocService.listFiles = undefined;
      this.router.navigate(["boards/36/add/list-files-component/" + this.tipo_tmp + "/" + this.num_documento_tmp + "/" + this.estado_tmp]);
    }
  }


  onKey(event: KeyboardEvent) {
    //console.log(event.keyCode);
    if ((event.keyCode > 47 && (event.keyCode < 58)) || (event.keyCode > 64 && (event.keyCode < 91)) || (event.keyCode > 96 && (event.keyCode < 123)) || (event.keyCode == 150)) {
      var año = null;
      console.log(this.document.FECHA_DOCUMENTO);
      try {
        año = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "yyyy");
      } catch {
        año = new Date(this.document.FECHA_DOCUMENTO).getFullYear();
      }
      console.log(año);
      this.numero_documento = upperCase((event.target as HTMLInputElement).value.trim());
      this.numero_documento = ((this.numero_documento).normalize('NFD').replace(/[\u0300-\u036f]/g, "").replace(new RegExp(' ', 'g'), '-').replace(new RegExp(/['"]/g), "").replace(new RegExp(/[´]/g), ""));
      if (this.checkedDoc) {
        this.numero_documento = this.numero_documento + `-CREA-${año}`;
      } else {
        this.numero_documento = this.numero_documento + `-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${año}`;
      }

    } else {
      this.numero_documento += '';
    }

    this.document.NUM_DOCUMENTO = this.numero_documento;

  }



  onChangeDoc(event) {
    console.log(event);
    this.codificacion = "";
    this.numero_documento = "";
    this.document.SECUENCIA = "";
    this.document.NUM_DOCUMENTO = "";
    this.document.RESUMEN = "";
    this.nombre_flujo = "";
    this.selectedTipDoc = {};
    this.disableAddBtn = false;
    this.listFlow = [];
    if (event.checked) {
      this.listTipoDoc = this.listTipoDoc.filter(x => x.id == 4) //filtrar para obtener solo registros para que no ingresen otros documentos
    }
    else {
      this.listarTipoDocumento();
    }
  }

  async onChangeAuth(event) {
    console.log(event);
    if (event.checked) {
      await this.getUserByUsername('');
    } else {
      this.listUsers = [];
    }

  }

  async getDocumentByNum(numero_documento: string) {
    //console.log('DOCUMENTO INICIAL ', this.document);
    this.blocked = true;
    await this.docService.getDocumentByNumero(numero_documento, "1")
      .then(
        async data => {
          console.log('DOCUMENTOS:::: ', data.data.items[0]);
          this.document = data.data.items[0];
          this.name_record = this.document.ASUNTO;
          this.document.FECHA_DOCUMENTO = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "dd/MM/yyyy");
          this.document.FECHA_CREACION = this.datePipe.transform(this.document.FECHA_CREACION, "dd/MM/yyyy HH:mm:ss");
          this.document.VERSION_COMPLETA = `${this.document.VERSION_ACTUAL}.${this.document.VERSION_MENOR}.${this.document.REVISION}`;
          this.selectedTipDoc = this.listTipoDoc.find(e => e.id == this.document.ID_TIPODOCUMENTO);
          this.ProAlm.ALM_DIG = this.document.ALM_DIGITAL;
          this.ProAlm.ALM_FIS = this.document.ALM_FISICO;

          this.SelectedProtectReg = this.listProtectReg.find(e => e.value == Number(this.document.PROTECCION_REG));
          this.SelectedUbiProtect = this.listUbiProtect.find(e => e.value == Number(this.document.UBICACION_PROTECCION));
          this.SelectedTieRet = this.listTieRet.find(e => e.value == Number(this.document.TIEMPO_RETENCION));
          this.SelectedDispFin = this.listDispFin.find(e => e.value == Number(this.document.DISP_FINAL));
          this.checkedAuth = true;

          if (this.selectedTipDoc.id == 5) {
            this.SelectedIdentProce = this.listIdentProce.find(e => e.value == Number(this.document.IDENT_PROCESO));
            this.SelectedGenPro = this.listGenPro.find(e => e.value == Number(this.document.GENERA_PROCESO));
            this.SelectedTIpCli = this.listTIpCli.find(e => e.value == Number(this.document.TIPO_CLIENTE));
            this.SelectedTipPro = this.listTipPro.find(e => e.value == Number(this.document.TIPO_PROCESO));
            this.SelectedLinNeg = this.listLinNeg.find(e => e.value == Number(this.document.LINEA_NEGOCIO));
          }

          this.selectedPermiso = this.listPermisosTmp.find(e => e.id == Number(this.document.ID_PERMISO));

          //await this.getFlujoTipoDocumento();

          await this.getFlujoTipoDocumentoByNum(numero_documento);

          this.disableAddBtn = true;
          this.isRectificacion = true;   //cuando se va a rectificar un documento y con esto evitamos la duplicación.
          this.secuenciaAux = this.document.SECUENCIA;

          console.log('Secuencia Auxiliar', this.secuenciaAux);

          if (this.document.ID_PROCESO == 'JEF') {
            this.listarOficinas();
          }

          this.blocked = false;

        },
        error => {
          this.message('Error', error);
          this.blocked = false;
          this.messageService.add({ severity: 'warn', summary: 'Error', detail: error, life: 5000 });
          console.log("error: " + error);
        });
  }

  async changeCodification() {

    if (!this.document.ID_PROCESO) {
      this.messageWarning('Información', 'Seleccione el proceso')
      this.selectedTipDoc = {};
      return
    }
    var año = null;


    this.siglasTipDoc = this.selectedTipDoc.siglas;
    this.mostrarLibro = this.selectedTipDoc.mostrar_libro == 'S';

    try {
      año = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "yyyy");
    } catch {
      año = new Date(this.document.FECHA_DOCUMENTO).getFullYear();
    }

    if (this.document.ID_PROCESO == 'JEF') {
      if (!this.selectedDocumento.secuencia) {
        console.log('secuencia normal');
        await this.getSecuencia(this.selectedTipDoc.id, this.document.ID_PROCESO, "2", año);
        var secuencia = this.zfill(Number(this.document.SECUENCIA), 3);
        this.numero_documento = `${this.selectedTipDoc.siglas}-${this.siglasProcesos}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${año}`;
      }
      else {
        await this.getSecuencianNueva(this.selectedDocumento.secuencia.replace("?", ""), año);
        var secuencia = this.zfill(Number(this.document.SECUENCIA), 3);
        this.numero_documento = `${this.selectedDocumento.secuencia.replace("?", secuencia)}-CREA-${año}`;
      }
    }
    else {
      //aqui arma la secuencia normalmente
      //this.numero_documento = `${this.selectedTipDoc.siglas}-${this.siglasProcesos}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${año}`;


      if (this.checkedDoc) {
        await this.getSecuencia(this.selectedTipDoc.id, this.document.ID_PROCESO, "2", año);
        this.siglasProcesos = this.listProcesos.filter(x => x.id == this.document.ID_PROCESO)[0].siglas_proceso
        this.numero_documento = `${this.selectedTipDoc.siglas}-${this.siglasProcesos}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${año}`;
      }
      else {
        if (!this.selectedDocumento.secuencia) {
          console.log('secuencia normal');
          await this.getSecuencia(this.selectedTipDoc.id, this.document.ID_PROCESO, "2", año);
          var secuencia = this.zfill(Number(this.document.SECUENCIA), 3);
          this.numero_documento = `${this.selectedTipDoc.siglas}-${this.siglasProcesos}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${año}`;
        }
        else {
          await this.getSecuencianNueva(this.selectedDocumento.secuencia.replace("?", ""), año);
          var secuencia = this.zfill(Number(this.document.SECUENCIA), 3);
          this.numero_documento = `${this.selectedDocumento.secuencia.replace("?", secuencia)}-CREA-${año}`;
        }
      }
    }
  }

  changeYearSec() {
    if (this.numero_documento) {
      var año = null;

      try {
        año = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "yyyy");
      } catch {
        año = new Date(this.document.FECHA_DOCUMENTO).getFullYear();
      }

      this.numero_documento = this.numero_documento.slice(0, this.numero_documento.length - 4) + año;
    }
    console.log('se ejecuta el cambio de secuencia', this.numero_documento)
  }

  changeSec(event) {
    if (!this.document.ID_PROCESO) {
      this.messageWarning('Información', 'Seleccione el proceso')
      this.selectedTipDoc = {};
      return
    }

    console.log("numero de documento para ver si entra al metodo", (this.numero_documento));

    /*if (this.numero_documento) {
      console.log("documento secuencia", this.document.SECUENCIA);
      var re = new RegExp("" + this.secuenciaAux);
      console.log("respaldo secuencia", re);
      this.numero_documento = this.numero_documento.replace(re, this.document.SECUENCIA);
      console.log("documento secuencia nuevo", this.numero_documento);
      this.secuenciaAux = this.document.SECUENCIA;
      return;
    }*/

    var año = null;

    this.siglasTipDoc = this.selectedTipDoc.siglas;
    this.mostrarLibro = this.selectedTipDoc.mostrar_libro == 'S';

    try {
      año = this.datePipe.transform(this.document.FECHA_DOCUMENTO, "yyyy");
    } catch {
      año = new Date(this.document.FECHA_DOCUMENTO).getFullYear();
    }

    if (this.document.ID_PROCESO == 'JEF') {
      if (!this.selectedDocumento.secuencia || this.selectedDocumento.secuencia != undefined) {
        console.log('secuencia normal');
        var secuencia = this.zfill(Number(this.document.SECUENCIA), 3);
        this.numero_documento = `${this.selectedTipDoc.siglas}-${this.siglasProcesos}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${año}`;
      }
      else {
        var secuencia = this.zfill(Number(this.document.SECUENCIA), 3);
        this.numero_documento = `${this.selectedDocumento.secuencia.replace("?", secuencia)}-CREA-${año}`;
      }
    }
    else {
      //aqui arma la secuencia normalmente
      //this.numero_documento = `${this.selectedTipDoc.siglas}-${this.siglasProcesos}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${año}`;
      if (this.checkedDoc) {
        this.siglasProcesos = this.listProcesos.filter(x => x.id == this.document.ID_PROCESO)[0].siglas_proceso
        this.numero_documento = `${this.selectedTipDoc.siglas}-${this.siglasProcesos}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${año}`;
      }
      else {
        if (!this.selectedDocumento.secuencia) {
          console.log('secuencia normal nueva');
          var secuencia = this.zfill(Number(this.document.SECUENCIA), 3);
          this.numero_documento = `${this.selectedTipDoc.siglas}-${this.siglasProcesos}-${this.zfill(Number(this.document.SECUENCIA), 3)}-CREA-${año}`;
        }
        else {
          var secuencia = this.zfill(Number(this.document.SECUENCIA), 3);
          this.numero_documento = `${this.selectedDocumento.secuencia.replace("?", secuencia)}-CREA-${año}`;
        }
      }
    }
  }

  borrarFlujo() {
    this.confirmationService.confirm({
      message: '¿Esta seguro de eliminar el flujo?',
      header: 'Confirmación',
      icon: 'pi pi-exclamation',
      accept: () => {
        this.listFlow = [];
        this.listFlowTmp = [];
        this.flujoBorrado = true;
      }
    });
  }
}
