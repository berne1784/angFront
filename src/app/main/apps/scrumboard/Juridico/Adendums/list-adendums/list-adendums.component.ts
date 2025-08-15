import { Component, OnInit } from '@angular/core';
import { ConfirmationService, LazyLoadEvent } from 'primeng/api';
import { MessageService } from 'primeng/api';
import { FileUpload } from 'primeng/fileupload';
import { first } from 'rxjs/operators';
import Swal from "sweetalert2";
import { ListAdendumsService } from './list-adendums.service';
import { AuthenticationService } from "../../../../../../_services/authentication.service";
import {DatePipe} from '@angular/common';
import { Table } from 'primeng/table';
import { ActivatedRoute } from '@angular/router';
import { toUpper } from 'lodash';
@Component({
  selector: 'app-list-adendums',
  templateUrl: './list-adendums.component.html',
  styleUrls: ['./list-adendums.component.scss'],
  providers: [MessageService,ConfirmationService]
})
export class ListAdendumsComponent implements OnInit {
  currentUser : any;
  productDialog: boolean;
  obsSolDialog: boolean;

  contracts : any[];
  adendums: any[];

  documentsFiles: any[];
  Files: any[];
  FilesDig: any[];

  contract: any;

  selectedContract: any[];
  selectedProveedor:any[];
  selectedProceso:any[];
  selectedAdministrador:any[];
  selectedAnticipo:any[];
  selectedGarantia:any[];
  selectedCritico:any[];
  selectedVencDate:any[];
  selectedTipoDocument:any[];

  submitted: boolean;
  isNew: boolean;
  isEdit: boolean;
  existCostoFile: boolean;
  blocked: boolean;

  statuses: any[];
  status: any[];
  listContracts : any[];
  listProveedores: any[];
  listProcesos: any[];
  listAdministradores: any[];
  listAnticipo: any[];
  listGarantia: any[];
  listCritico: any[];
  listTipoContratos: any[];
  listTipoDocuments: any[];
  listDocumentsUpload:any[];
  listFileUpload:any[]; //LISTA CONTRATOS ELABORADOS
  listFileDigUpload:any[]; //LISTA CONTRATOS DIGITALIZADOS
  listObsSol: any[]; //LISTA DE OBSERVACIONES DE LAS SOLICITUDES

  readOnly : boolean;
  tipoSolicitud : number;
  estadoSolicitud : string;
  titlePage: string;
  rolSol : string;

  hideBtnSend : boolean;
  hideBtnEdit : boolean;
  hideBtnSave : boolean;
  hideBtnDev : boolean;
  hideBtnElab : boolean;
  hideBtnDig : boolean;
  hideBtnCon : boolean;
  hideUploadCon : boolean;
  hideUploadDig : boolean;
  loading: boolean;
  documentos: any[];
  totalRecords: number;


  constructor(private messageService: MessageService, 
    private confirmationService : ConfirmationService,
    private ListAdendumsService: ListAdendumsService,
    private authenticationService: AuthenticationService,
    private datePipe: DatePipe,
    private route: ActivatedRoute) { }

  ngOnInit(): void {
    console.log("ADENDUMSSSS");
    this.blocked = true;
    var tiposol = this.route.snapshot.paramMap.get('list');
    this.rolSol = this.route.snapshot.paramMap.get('rol');
    //FALTA VERIFICAR INICIO DE SESION ELSE LOGOUT.

    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
    //console.log(this.currentUser);
    this.readOnly = false;

    this.isNew = false;
    this.productDialog = false;
    this.listDocumentsUpload = null;
    this.listFileUpload = null;
    this.listFileDigUpload = null;
    this.adendums = [];

    this.listTipoContratos = [

      {label: 'SERVICIOS PROFESIONALES', value: '1'},
      {label: 'ARRIENDO', value: '2'},
      {label: 'PUBLICIDAD', value: '3'},
      {label: 'CONTRATOS DE OBRA', value: '4'},
      {label: 'DESARROLLO Y MANTENIMIENTO', value: '5'},
      {label: 'SERVICIOS COOPERATIVOS', value: '6'},
      {label: 'SERVICIOS COMPLEMENTARIOS', value: '7'},
      {label: 'CONTRATOS DE ADHESIÓN', value: '8'},
      {label: 'SERVICIO TÉCNICO ESPECIALIZADO', value: '9'},
      {label: 'CONTRATO DE COMPRA DE BIENES (MUEBLES, EQUIPOS, Y/O SUMINISTROS)', value: '10'}
    ];

    this.listAnticipo = [
      {label: 'SI', value: 'S'},
      {label: 'NO', value: 'N'}
    ];
    this.listGarantia = [
      {label: 'SI', value: 'S'},
      {label: 'NO', value: 'N'}
    ];
    this.listCritico = [
      {label: 'SI', value: 'S'},
      {label: 'NO', value: 'N'}
    ];

    this.listTipoDocuments = [
      {label: 'CÉDULA PROVEEDOR', value: '1'},
      {label: 'COSTO /  BENEFICIO', value: '2'},
      {label: 'RUC', value: '3'},
      {label: 'COTIZACIÓN', value: '4'},
      {label: 'PROPUESTA', value: '5'},
      {label: 'APROBACIONES', value: '6'},
      {label: 'OTROS', value: '7'},

    ];

    this.statuses = [
      {label: 'INGRESADO', value: '1'},
      {label: 'SOLICITADO', value: '2'},
      {label: 'DEVUELTO', value: '3'},
      {label: 'ELABORADO', value: '4'},
      {label: 'DIGITALIZADO', value: '5'},
      {label: 'REALIZADO', value: '6'},
      {label: 'ACEPTADO', value: '7'}
    ];


    switch (tiposol){
      case 'listacontratos':
        //
        break

      //EN CONTRUCCION
      case 'listaadendums':
        if (this.rolSol=='solicitud'){
          this.titlePage = 'SOLICITUD DE ADENDUM';
          this.tipoSolicitud = 1;//TIPO ADENDUM
          this.estadoSolicitud = "(2,4,5)";//ELABORADO-REALIZADO
          this.hideBtnDev = true;
          this.hideBtnElab = true;
          this.hideBtnSend = true;
          this.hideBtnSave = false;
          if (this.currentUser.juridico == 'N' && this.currentUser.lider == 'S'){
            console.log('CARGA SOLO LAS SOLICITUDES DEL LIDER DE PROCESO')
            this.contadorAdendums(this.estadoSolicitud,this.tipoSolicitud,this.currentUser.username);
          }else{
            console.log('CARGA TODAS LAS SOLICITUDES')
            this.contadorAdendums(this.estadoSolicitud,this.tipoSolicitud,'%');
          }
        }else if (this.rolSol=='consulta'){
          this.titlePage = 'ADENDUMS';
          this.tipoSolicitud = 1;//TIPO ADENDUM
          this.estadoSolicitud = "(2,3,7)";//SOLICITADO-ACEPTADO
          this.hideBtnDev = true;
          this.hideBtnElab = false;          
          if (this.currentUser.juridico == 'N' && this.currentUser.lider == 'S'){
            console.log('CARGA SOLO LAS SOLICITUDES DEL LIDER DE PROCESO')
            this.contadorAdendums(this.estadoSolicitud,this.tipoSolicitud,this.currentUser.username);
          }else{
            console.log('CARGA TODAS LAS SOLICITUDES')
            this.contadorAdendums(this.estadoSolicitud,this.tipoSolicitud,'%');
          }
        }
        break
      case 'listfiniquito':
        if (this.rolSol=='solicitud'){
          this.titlePage = 'SOLICITUD DE FINIQUITO';
          this.tipoSolicitud = 2;//TIPO FINIQUITO
          this.estadoSolicitud = "(2,4,5)";//ELABORADO-REALIZADO
          this.hideBtnDev = true;
          this.hideBtnElab = true;
          this.hideBtnSend = true;
          this.hideBtnSave = false;
          if (this.currentUser.juridico == 'N' && this.currentUser.lider == 'S'){
            console.log('CARGA SOLO LAS SOLICITUDES DEL LIDER DE PROCESO')
            this.contadorFiniquitos(this.estadoSolicitud,this.tipoSolicitud,this.currentUser.username);
          }else{
            console.log('CARGA TODAS LAS SOLICITUDES')
            this.contadorFiniquitos(this.estadoSolicitud,this.tipoSolicitud,'%');
          }
        }else if (this.rolSol=='consulta'){
          this.titlePage = 'FINIQUITOS';
          this.tipoSolicitud = 2;//TIPO ADENDUM
          this.estadoSolicitud = "(2,3,7)";//SOLICITADO-ACEPTADO
          this.hideBtnDev = true;
          this.hideBtnElab = false;          
          if (this.currentUser.juridico == 'N' && this.currentUser.lider == 'S'){
            console.log('CARGA SOLO LAS SOLICITUDES DEL LIDER DE PROCESO')
            this.contadorFiniquitos(this.estadoSolicitud,this.tipoSolicitud,this.currentUser.username);
          }else{
            console.log('CARGA TODAS LAS SOLICITUDES')
            this.contadorFiniquitos(this.estadoSolicitud,this.tipoSolicitud,'%');
          }
        }
        break
      case 'listconvenios':

        break
    }

    this.hideBtnSend = true;
    this.hideBtnSave = true;
    this.hideBtnEdit = true;
    this.hideBtnDev = true;

    this.listarProveedores("%");
    this.listarProcesos("%");
    this.blocked = false;
  }

  openNew() {
    this.listDocumentsUpload = [];
    this.isNew = true;
    this.isEdit = false; 
    this.hideBtnSend = true;
    this.hideBtnSave = false;
    this.hideBtnEdit = true;
    this.hideUploadDig = true;
    this.hideUploadCon = true; 
    this.selectedContract = null;
    this.contract = {};
    this.submitted = false;
    this.productDialog = true;
    this.readOnly = true;
    //this.loadDocuments(null);
    if (this.currentUser.juridico == 'N' && this.currentUser.lider == 'S'){
      console.log('CARGA SOLO LAS SOLICITUDES DEL LIDER DE PROCESO')
      this.listarContracts('(5)',0,this.currentUser.username);
    }else{
      console.log('CARGA TODAS LAS SOLICITUDES')
      this.listarContracts('(5)',0,'%');
    }


    

  }

  verContract(contract : any) {
    this.listFileUpload = [];
    this.readOnly = true;
    //this.listarResponsables('%');
    this.isNew = false;
    this.isEdit = false; 
    this.hideBtnSend = false;
    this.hideBtnSave = true;
    this.hideBtnEdit = true;
    this.contract = {...contract};
    this.listarResponsables(this.contract.ID_PROCESO);
    this.listarArchivosContrato(this.contract.CON_SOL_ID);
    this.listarObservacionesSolicitud(this.contract.CON_SOL_ID);
    this.productDialog = true;
    this.contract.CON_SOL_OBSERVACIONES = null;
    this.contract.CON_SOL_TIPO = this.tipoSolicitud;
    console.log(this.contract);
    if ((this.rolSol == 'solicitud')&&(this.contract.CON_EST_ID == '2')){
      this.readOnly = true;
      this.hideBtnSend = true;
      this.hideBtnDev = true;
      this.hideUploadDig = false;
      this.hideUploadCon = false; 
      this.hideBtnDig = true;
      this.hideBtnCon = true;
      this.hideBtnElab = true;
    } else if ((this.rolSol == 'solicitud')&&(this.contract.CON_EST_ID == '3')){
      this.readOnly = false;
      this.hideUploadDig = true;
      this.hideUploadCon = true; 
      this.hideBtnDig = true;
      this.hideBtnCon = true;
    }
    else if ((this.rolSol == 'consulta')&&((this.contract.CON_EST_ID == '2')||(this.contract.CON_EST_ID == '3'))){
      this.readOnly = true;
      this.hideBtnSend = true;
      this.hideBtnDev = true;
      this.hideUploadDig = true;
      this.hideUploadCon = false; 
      this.hideBtnCon = false;
    } else if ((this.rolSol == 'solicitud')&&(this.contract.CON_EST_ID == '4')){
      this.readOnly = true;
      this.hideBtnSend = false;
      this.hideBtnDev = true;
      this.hideUploadDig = true;
      this.hideUploadCon = false; 
      this.hideBtnDig = true;
      this.hideBtnCon = true;
    }else if (((this.rolSol == 'consulta')||(this.rolSol == 'solicitud'))&&(this.contract.CON_EST_ID == '5')){
      this.readOnly = true;
      this.hideBtnSend = true;
      this.hideBtnDev = true;
      this.hideUploadDig = false;
      this.hideUploadCon = false; 
      this.hideBtnDig = true;
      this.hideBtnCon = true;
      this.hideBtnElab = true;
    }else if ((this.rolSol == 'consulta')&&(this.contract.CON_EST_ID == '7')){
      this.readOnly = true;
      this.hideBtnSend = true;
      this.hideBtnDev = true;
      this.hideUploadDig = false;
      this.hideUploadCon = true; 
      this.hideBtnDig = false;
      this.hideBtnCon = true;
      this.hideBtnElab = true;
    }else{
      this.readOnly = true;
      this.hideBtnSend = true;
      this.hideBtnDev = true;
      this.hideUploadDig = true;
      this.hideUploadCon = true; 
      this.hideBtnDig = true;
      this.hideBtnCon = true;
      this.hideBtnElab = true;
    }
 
  }

  openEdit(contract : any) {
    this.readOnly = false;
    this.listarResponsables('%');
    this.isNew = false;
    this.isEdit = true; 
    this.hideBtnDig = true;
    this.hideBtnCon = true;
    this.hideBtnSend = true;
    this.hideBtnSave = true;
    this.hideBtnEdit = false;
    this.contract = {...contract};
    this.contract.CON_SOL_OBSERVACIONES = null;
    this.contract.CON_FECHA = this.datePipe.transform(this.contract.CON_FECHA,"dd/MM/yyyy");
    console.log(contract);
    //this.listarArchivosContrato(this.contract.CON_SOL_ID);
    this.listarObservacionesSolicitud(this.contract.CON_SOL_ID); 
    this.productDialog = true;
  }

//PAGINATOR TABLE
loadDocuments(event : LazyLoadEvent){
  //console.log(event);
  console.log(this.tipoSolicitud);
  this.loading = true;
  if(event==null){
    if (this.currentUser.juridico == 'N' && this.currentUser.lider == 'S'){
      console.log('CARGA SOLO LAS SOLICITUDES DEL LIDER DE PROCESO')
      //this.contadorContracts('(5)',this.tipoSolicitud,this.currentUser.username);
      if (this.tipoSolicitud == 1){
        this.listarAdendums('(5)',this.tipoSolicitud,this.currentUser.username,null,null,'');
      }else{
        this.listarFiniquitos('(5)',this.tipoSolicitud,this.currentUser.username,null,null,'');
      }
      
      this.loading=false;
    }else{
      console.log('CARGA TODAS LAS SOLICITUDES')
      if (this.tipoSolicitud == 1){
        this.listarAdendums(this.estadoSolicitud,this.tipoSolicitud,'%',null,null,'');
      }else{
        this.listarFiniquitos(this.estadoSolicitud,this.tipoSolicitud,'%',null,null,'');
      }
      this.loading=false;
    }
  }
  else{
    if (this.currentUser.juridico == 'N' && this.currentUser.lider == 'S'){
      console.log('CARGA SOLO LAS SOLICITUDES DEL LIDER DE PROCESO')
      if (this.tipoSolicitud == 1){
        this.listarAdendums('(5)',this.tipoSolicitud,this.currentUser.username,event.first+'',event.rows+'',this.getFilters(event));
      }else{
        this.listarFiniquitos('(5)',this.tipoSolicitud,this.currentUser.username,event.first+'',event.rows+'',this.getFilters(event));
      }
      this.loading=false;
    }else{
      console.log('CARGA TODAS LAS SOLICITUDES')
      //this.contadorContracts(this.estadoSolicitud,this.tipoSolicitud,'%');
      if (this.tipoSolicitud == 1){
        this.listarAdendums(this.estadoSolicitud,this.tipoSolicitud,'%',event.first+'',event.rows+'',this.getFilters(event));
      }else{
        this.listarFiniquitos(this.estadoSolicitud,this.tipoSolicitud,'%',event.first+'',event.rows+'',this.getFilters(event));
      }
      this.loading=false;
    }
  }
}

getFilters(event : any) : string{
  console.log(event);
  var filters = '';   
  if (event){   
    if ((event.filters.CON_EST_ID!=undefined)){
      if (event.filters.CON_EST_ID.value!=null){
        filters = filters + " AND S.CON_EST_ID like '%"+event.filters.CON_EST_ID.value+"%'";
      }
    }
    if (event.filters.CON_NUMERO!=undefined){
      if ((event.filters.CON_NUMERO.value!=null) || (event.filters.CON_NUMERO.value!=null) || (event.filters.CON_NUMERO.value!="")){
        if(event.filters.CON_NUMERO.value=="" || event.filters.CON_NUMERO.value==null){
          filters = filters + "";
        }else{
          filters = filters + " AND CON_NUMERO like '%"+(event.filters.CON_NUMERO.value==null ? '' : (event.filters.CON_NUMERO.value))+"%'";
          console.log(filters);
          console.log("**************************");
          console.log(event.filters.CON_NUMERO.value=="");
          console.log(event.filters.CON_NUMERO.value=="null");
          console.log(event.filters.CON_NUMERO.value==null);
          console.log(event.filters.CON_NUMERO.value==undefined);
          console.log("**************************");
        }
      }
    }
    if (event.filters.ID_PROCESO!=undefined){
      if (event.filters.ID_PROCESO.value!=null){
        filters = filters + " AND SOL_CON.ID_PROCESO like '%"+(event.filters.ID_PROCESO.value == null ? '' : event.filters.ID_PROCESO.value )+"%'";
      }
    }
    if (event.filters.ID_PROVEEDOR!=undefined){
      if (event.filters.ID_PROVEEDOR.value!=null){
        filters = filters + " AND SOL_CON.ID_PROVEEDOR like '%"+(event.filters.ID_PROVEEDOR.value == null ? '' : event.filters.ID_PROVEEDOR.value )+"%'";
      }
    }
    if (event.filters.TCON_ID!=undefined){
      if (event.filters.TCON_ID.value!=null){
        filters = filters + " AND SOL_CON.TCON_ID like '%"+(event.filters.TCON_ID.value == null ? '' : event.filters.TCON_ID.value )+"%'";
      }
    }
    if (event.filters.CON_FECHA!=undefined){
      if (event.filters.CON_FECHA.value!=null){
        console.log(this.datePipe.transform(event.filters.CON_FECHA.value,"dd/MM/yyyy"));
        
        filters = filters + " AND TRUNC(CON_FECHA) = TRUNC(TO_DATE('"+(event.filters.CON_FECHA.value == null ? '' : this.datePipe.transform(event.filters.CON_FECHA.value,"dd/MM/yyyy"))+"','DD/MM/YYYY'))";
      }
    }
    if (event.filters.CON_FECHA_VENCE!=undefined){
      if (event.filters.CON_FECHA_VENCE.value!=null){
        console.log(this.datePipe.transform(event.filters.CON_FECHA_VENCE.value,"dd/MM/yyyy"));        
        filters = filters + " AND TRUNC(CON_FECHA_VENCE) = TRUNC(TO_DATE('"+(event.filters.CON_FECHA_VENCE.value == null ? '' : this.datePipe.transform(event.filters.CON_FECHA_VENCE.value,"dd/MM/yyyy"))+"','DD/MM/YYYY'))";
      }
    }
  } 
  return filters;
}

  contadorAdendums(estado : string, tipo : number, lider : string){
    var cont = [];
  //ESTADO SOLICITUD, TIPO SOLICITUD
  this.ListAdendumsService.listAdendums(estado, tipo, lider, null, null, '')
                      .pipe(first())
                      .subscribe(
                          data => {
                            //console.log(data);
                            cont = data.jsonArray;
                            this.totalRecords = cont.length;
                            console.log("ADENDUMS SIZE: "+this.totalRecords);
                          },
                          error => {
                            cont = [];
                              console.log("ERROOOOOOORRRRRRR: "+error);

                          });
  }

  contadorFiniquitos(estado : string, tipo : number, lider : string){
    var cont = [];
    //ESTADO SOLICITUD, TIPO SOLICITUD
    this.ListAdendumsService.listFiniquitos(estado, tipo, lider, null, null, '')
                        .pipe(first())
                        .subscribe(
                            data => {
                              cont = data.jsonArray;
                              this.totalRecords = cont.length;
                              console.log("FINIQUITOS SIZE: "+this.totalRecords);
                            },
                            error => {
                              cont = [];
                                console.log("ERROOOOOOORRRRRRR: "+error);

                            });
  }

  listarAdendums(estado : string, tipo : number, lider : string, page : string, rows : string, filtros : string){
    this.adendums = [];
    this.loading = true;
    this.documentos = [];
    //ESTADO SOLICITUD, TIPO SOLICITUD
    this.ListAdendumsService.listAdendums(estado, tipo, lider, page, rows, filtros)
                        .pipe(first())
                        .subscribe(
                            data => {
                              //console.log(data);
                              this.adendums = data.jsonArray;
                              //this.totalRecords = this.documentos.length;
                              //convierte en fecha las columnas FECHA CONTRATO - FECHA VENCIMIENTO
                              this.adendums.forEach(adendum => {
                                adendum.CON_FECHA = new Date(adendum.CON_FECHA);
                                adendum.CON_FECHA_VENCE = new Date(adendum.CON_FECHA_VENCE);
                              });

                            },
                            error => {
                              this.adendums = [];
                                console.log("ERROOOOOOORRRRRRR: "+error);

                            });
  }

  listarFiniquitos(estado : string, tipo : number, lider : string, page : string, rows : string, filtros : string){
    this.adendums = [];
    this.documentos = [];
    this.loading = true;
    console.log(estado+" - "+ tipo+" - "+ lider);
    //ESTADO SOLICITUD, TIPO SOLICITUD
    this.ListAdendumsService.listFiniquitos(estado, tipo, lider, page, rows, filtros)
                        .pipe(first())
                        .subscribe(
                            data => {
                              //console.log(data);
                              this.adendums = data.jsonArray;
                              //this.totalRecords = this.documentos.length;
                              //convierte en fecha las columnas FECHA CONTRATO - FECHA VENCIMIENTO
                              this.adendums.forEach(adendum => {
                                adendum.CON_FECHA = new Date(adendum.CON_FECHA);
                                adendum.CON_FECHA_VENCE = new Date(adendum.CON_FECHA_VENCE);
                              });
                            },
                            error => {
                              this.adendums = [];
                                console.log("ERROOOOOOORRRRRRR: "+error);

                            });
  }

  listarContracts(estado : string, tipo : number, lider : string){
    this.listContracts = [];
    this.contracts = [];
    //ESTADO SOLICITUD, TIPO SOLICITUD
    this.ListAdendumsService.listContracts(estado, tipo, lider)
                        .pipe(first())
                        .subscribe(
                            data => {
                              console.log(data);
                              var lista = [];
                              this.contracts = data.jsonArray;
                              this.contracts.forEach(contract => {
                                contract.CON_FECHA = new Date(contract.CON_FECHA);
                                contract.CON_FECHA_VENCE = new Date(contract.CON_FECHA_VENCE);
                              });

                              for (let prov of data.jsonArray) {
                                lista.push({ label: (prov.CON_NUMERO), value: prov.CON_SOL_ID });
                              }
                              this.listContracts = lista;
                            },
                            error => {
                              this.listContracts = [];
                              this.contracts = [];
                                console.log("ERROOOOOOORRRRRRR: "+error);

                            });
  }

  listarProveedores(prov : string){
    this.listProveedores = null;
    this.ListAdendumsService.getProveedores(prov)
                        .pipe(first())
                        .subscribe(
                            data => {
                                //console.log(data);
                                var lista = [];
                                for (let prov of data.jsonArray) {
                                  lista.push({ label: (prov.prov_representante), value: prov.PROV_NUMERO_IDENTIFICA });
                                }
                                this.listProveedores = lista;
                            },
                            error => {
                                console.log("ERROOOOOOORRRRRRR: "+error);

                            });
  }

  listarProcesos(procesos : string){
    this.listProcesos = null;
    this.ListAdendumsService.getProcesos(procesos)
                        .pipe(first())
                        .subscribe(
                            data => {
                                //console.log(data);
                                var lista = [];
                                for (let proc of data.jsonArray) {
                                  lista.push({ label: (proc.nombre), value: proc.id_proceso});
                                }
                                this.listProcesos = lista;
                            },
                            error => {
                                console.log("ERROOOOOOORRRRRRR: "+error);

                            });
  }

  listarResponsables(procesos : string){
    this.listAdministradores = null;
    this.ListAdendumsService.getResponsables(procesos)
                        .pipe(first())
                        .subscribe(
                            data => {
                                //console.log(data);
                                var lista = [];
                                for (let proc of data.jsonArray) {
                                  lista.push({ label: (proc.responsable), value: proc.id_resp});
                                }
                                this.listAdministradores = lista;
                            },
                            error => {
                              this.messageService.add({severity:'warn', summary: 'Información', detail: error, life: 5000});
                              console.log("ERROOOOOOORRRRRRR: "+error);

                            });
  }

  onSelectContract(event : any){
    this.ListAdendumsService.verifyContract(event.value,this.tipoSolicitud+'')
                        .pipe(first())
                        .subscribe(
                            data => {
                              console.log(data);
                              this.contract = [];
                              this.contract = this.contracts.filter(f => f.CON_SOL_ID == event.value)[0];
                              this.listarResponsables(this.contract.ID_PROCESO);
                              this.hideBtnSave = false;
                            },
                            error => {
                              console.log("ERROOOOOOORRRRRRR: "+error);
                              this.messageService.add({severity:'warn', summary: 'Información', detail: error, life: 5000});
                              this.contract = [];
                              this.hideBtnSave = true;
                              return;
                            });



  }

  setEstado(estado : string){
    console.log("aquiiiiii",this.contract);
    if (estado == '4'){  //SUBE CONTRATO       
      if (this.listFileUpload.length==0){
        this.messageService.add({severity:'warn', summary: 'Información', detail: 'No se ha adjuntado el Archivo', life: 5000});
        return;
      }                                     
    } else if (estado == '5'){    //SUBE CONTRATO DIGITALIZADO CON LAS FIRMAS                                           
      if (this.listFileDigUpload.length==0){
        this.messageService.add({severity:'warn', summary: 'Información', detail: 'No se ha adjuntado el Archivo Digitalizado', life: 5000});
        return;
      }  
    } 
    this.confirmationService.confirm({
      message: '¿Está seguro de realizar esta acción?',
      header: 'Confirmación',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.blocked = true;
        this.contract.CON_FECHA = this.datePipe.transform(this.contract.CON_FECHA,"dd/MM/yyyy");
        this.contract.CON_FECHA_VENCE = this.datePipe.transform(this.contract.CON_FECHA_VENCE,"dd/MM/yyyy");
        this.contract.FECHA_CREACION = this.datePipe.transform(Date.now(),"dd/MM/yyyy HH:mm");
        this.contract.FECHA_ACTUALIZA = this.datePipe.transform(Date.now(),"dd/MM/yyyy HH:mm");
        this.contract.USUARIO_CREACION = this.currentUser.username;
        this.contract.USUARIO_ACTUALIZA = this.currentUser.idUsuario;
        this.contract.CON_EST_ID = estado;
        this.contract.SOLICITANTE = this.currentUser.fullName;
        this.contract.PROCESO = this.searchName(this.listProcesos, this.contract.ID_PROCESO);
        this.contract.ADMINISTRADOR = this.searchName(this.listAdministradores, this.contract.ID_ADMINISTRADOR);
        this.contract.PROVEEDOR = this.searchName(this.listProveedores, this.contract.ID_PROVEEDOR);

        this.ListAdendumsService.setEstado(this.contract,estado, this.contract.CON_SOL_ID)
                          .pipe(first())
                          .subscribe(
                              data => {
                                this.loadDocuments(null);
                                /*if (this.currentUser.juridico == 'N' && this.currentUser.lider == 'S') {
                                  this.listarAdendums(this.estadoSolicitud,this.tipoSolicitud,this.currentUser.username);
                                }else{
                                  this.listarAdendums(this.estadoSolicitud,this.tipoSolicitud,'%');
                                }*/
                                this.blocked = false;
                                console.log(data);
                                this.productDialog = false;
                              },
                              error => {
                                this.blocked = false;
                                console.log("ERROOOOOOORRRRRRR: "+error);
                                this.productDialog = false;
                              }); 
        if (estado == '4'){  //SUBE CONTRATO 
          this.blocked = true;                                           
          this.uploadDocumentos(this.contract, this.tipoSolicitud == 1 ? "12" : "14", this.listFileUpload);
        } else if (estado == '5'){    //SUBE CONTRATO DIGITALIZADO CON LAS FIRMAS   
          console.log(this.listFileDigUpload);     
          this.blocked = true;                                   
          this.uploadDocumentos(this.contract, this.tipoSolicitud == 1 ? "13" : "15", this.listFileDigUpload);
        }                 
      }
    });
  }

  onChangeProceso(event) {
    console.log(event);
    this.listarResponsables(event.value);
  }

  //LISTA LOS ARCHIVOS DE LOS CONTRATOS
  listarArchivosContrato( con_sol_id : string){
    this.listDocumentsUpload = null;
    this.ListAdendumsService.getArchivosContrato(con_sol_id)
                        .pipe(first())
                        .subscribe(
                            data => {
                                console.log(data);
                                var lista = [];
                                var listaCon = [];
                                var listaDig = [];
                                for (let proc of data.jsonArray) {
                                  if (proc.CON_ARC_TIPO=='12'){
                                    listaCon.push(
                                      {
                                        tipo_documento: {label: 'ADENDUM ELABORADO' , value : '12'}, 
                                        filename: proc.CON_ARC_NOMBRE,
                                        path : proc.CON_ARC_URL+proc.CON_ARC_NOMBRE    
                                      }
                                    )
                                  }else if (proc.CON_ARC_TIPO=='13'){
                                    listaDig.push(
                                      {
                                        tipo_documento: {label: 'ADENDUM DIGITALIZADO' , value : '13'}, 
                                        filename: proc.CON_ARC_NOMBRE,
                                        path : proc.CON_ARC_URL+proc.CON_ARC_NOMBRE    
                                      }
                                    )
                                  }else if (proc.CON_ARC_TIPO=='14'){
                                    listaCon.push(
                                      {
                                        tipo_documento: {label: 'FINIQUITO ELABORADO' , value : '14'}, 
                                        filename: proc.CON_ARC_NOMBRE,
                                        path : proc.CON_ARC_URL+proc.CON_ARC_NOMBRE    
                                      }
                                    )
                                  }else if (proc.CON_ARC_TIPO=='15'){
                                    listaDig.push(
                                      {
                                        tipo_documento: {label: 'FINIQUITO DIGITALIZADO' , value : '15'}, 
                                        filename: proc.CON_ARC_NOMBRE,
                                        path : proc.CON_ARC_URL+proc.CON_ARC_NOMBRE    
                                      }
                                    )
                                  }else{
                                    var tipo = this.listTipoDocuments.filter(t => t.value == proc.CON_ARC_TIPO); 
                                    lista.push(
                                              { 
                                                tipo_documento: tipo[0], 
                                                filename: proc.CON_ARC_NOMBRE,
                                                path : proc.CON_ARC_URL+proc.CON_ARC_NOMBRE
                                              });
                                  }
                                }
                                this.listDocumentsUpload = lista;
                                this.listFileUpload = listaCon;
                                this.listFileDigUpload = listaDig;
                            },
                            error => {
                                this.listDocumentsUpload = [];
                                this.listFileUpload = [];
                                this.listFileDigUpload = [];
                                console.log("ERROOOOOOORRRRRRR: "+error);

                            });
  }

   //LISTA LAS OBSERVAVIONES DE LAS SOLICITUDES
   listarObservacionesSolicitud( con_sol_id : string){
    this.listObsSol = [];
    this.ListAdendumsService.getObsevacionesSol(con_sol_id)
                        .pipe(first())
                        .subscribe(
                            data => {
                                var lista = [];
                                for (let proc of data.jsonArray) {
                                  var status = this.statuses.filter(t => t.value == proc.CON_EST_ID); 
                                  lista.push(
                                            { 
                                              status: status[0],
                                              observaciones : proc.OBSERVACIONES,
                                              fcreacion :  this.datePipe.transform(proc.FCREACION,"dd/MM/yyyy HH:mm:ss a")
                                            });
                                  
                                }
                                this.listObsSol = lista;


                            },
                            error => {
                                this.listObsSol = [];
                                console.log("ERROOOOOOORRRRRRR: "+error);

                            });
  }
  //GUARDA EL ADENDUM Y FINIQUITO
  saveContract(){
    console.log(this.contract);
    this.submitted = true;
    this.confirmationService.confirm({
      message: '¿Esta seguro de realizar esta acción?',
      header: 'Confirmación',
      icon: 'pi pi-exclamation',
      accept: () => {
        this.blocked = true;
        this.contract.ID_SOLICITANTE = this.currentUser.username;
        this.contract.USUARIO_CREA = this.currentUser.idUsuario;
        this.contract.CON_FECHA = this.datePipe.transform(this.contract.CON_FECHA,"dd/MM/yyyy");
        this.contract.CON_FECHA_VENCE = this.datePipe.transform(this.contract.CON_FECHA_VENCE,"dd/MM/yyyy");
        this.contract.FECHA_CREACION = this.datePipe.transform(Date.now(),"dd/MM/yyyy HH:mm");
        this.contract.FECHA_ACTUALIZA = this.datePipe.transform(Date.now(),"dd/MM/yyyy HH:mm");
        this.contract.USUARIO_ACTUALIZ  = this.currentUser.idUsuario;
        this.contract.USUARIO_CREACION = this.currentUser.username;
        if (this.contract.CON_EST_ID=='5'){//DIGITALIZADO
          this.contract.CON_EST_ID  = "2"; //SOLICITADO
        }else{
          console.log("CON_EST_ID != 5: "+this.contract.CON_EST_ID);
          this.contract.CON_EST_ID  = "2"; //INGRESADO
        }
        
        this.contract.CON_SOL_TIPO  = this.tipoSolicitud;

        this.contract.SOLICITANTE = this.currentUser.fullName;
        this.contract.PROCESO = this.searchName(this.listProcesos, this.contract.ID_PROCESO);
        this.contract.ADMINISTRADOR = this.searchName(this.listAdministradores, this.contract.ID_ADMINISTRADOR);
        this.contract.PROVEEDOR = this.searchName(this.listProveedores, this.contract.ID_PROVEEDOR);

        console.log(this.contract.SOLICITANTE);
        console.log(this.contract.PROCESO);
        console.log(this.contract.ADMINISTRADOR);
        console.log(this.contract.PROVEEDOR);

        this.ListAdendumsService.save(this.contract, this.isEdit ? 'E' : 'N')
        .pipe(first())
        .subscribe(
            data => {
                console.log(data);
                if (data.additionalResponse != "" || data.additionalResponse != undefined){
                  var conError = false;

                  if (!conError){
                    this.messageService.add({severity:'success', summary: 'Información', detail: 'GUARDADO CORRECTAMENTE', life: 6000});
                    this.productDialog = false;

                  }else{
                    this.messageService.add({severity:'warn', summary: 'Información', detail: 'GUARDADO CON ERRORES', life: 6000});
                    this.productDialog = false;
                  }

                }else{
                  this.messageService.add({severity:'warn', summary: 'Información', detail: data.responseMessage, life: 6000});
                }
                this.selectedContract = null;
                this.blocked = false;
                /*if(this.tipoSolicitud==1){
                  if (this.currentUser.juridico == 'N' && this.currentUser.lider == 'S'){
                    console.log('CARGA SOLO LAS SOLICITUDES DEL LIDER DE PROCESO')
                    this.listarAdendums(this.estadoSolicitud,this.tipoSolicitud,this.currentUser.username);
                  }else{
                    console.log('CARGA TODAS LAS SOLICITUDES')
                    this.listarAdendums(this.estadoSolicitud,this.tipoSolicitud,'%');
                  }
                }else{
                  if (this.currentUser.juridico == 'N' && this.currentUser.lider == 'S'){
                    console.log('CARGA SOLO LAS SOLICITUDES DEL LIDER DE PROCESO')
                    this.listarFiniquitos(this.estadoSolicitud,this.tipoSolicitud,this.currentUser.username);
                  }else{
                    console.log('CARGA TODAS LAS SOLICITUDES')
                    this.listarFiniquitos(this.estadoSolicitud,this.tipoSolicitud,'%');
                  }
                }*/
                this.loadDocuments(null);
                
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

  }


  filterDate(event , tabla : Table, campo: string){
    tabla.filter(event, campo ,'dateIs');
  }

  //METODO QUE OBTIENE EL ARCHIVO PARA LA DESCARGA
  verArchivo(path : string, filename : string) {  
    this.ListAdendumsService.descargarArchivo(path)
    .pipe(first())
    .subscribe(
        data => {
            console.log("ARCHIVO GENERADO CORRECTAMENTE");            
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
                text: (error != null ? error : 'HA OCURRIDO UN ERROR'),
                timer: 4000
            });

        });
  }

  //METODO PARA ELIMINAR LOS REGISTROS DE ARCHIVOS 
  quitarArchivo(archivo : any){
    this.confirmationService.confirm({
      message: 'Esta seguro Eliminar el archivo: ' + archivo.filename + '?',
      header: 'Confirm',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
          this.listDocumentsUpload = this.listDocumentsUpload.filter(val => val !== archivo);
          this.messageService.add({severity:'success', summary: 'Información', detail: 'Archivo Eliminado', life: 3000});
      }
  });
  }

  hideDialog() {
    this.productDialog = false;
    this.submitted = false;
    this.selectedTipoDocument = null;
  }

  showObsSolDialog() {
    this.obsSolDialog = true;
  }

  hideObsSolDialog() {
    this.obsSolDialog = false;
    this.submitted = false;
  }

  //VALIDA CARGA DE DOCUMENTOS DEL CONTRATO
  uploadsDocuments(event, fileUpload : FileUpload) {
    var tipo = this.listTipoDocuments.filter(t => t.value == this.selectedTipoDocument);   
    fileUpload.clear();

    if (this.listDocumentsUpload.filter(t=> t.tipo_documento.value == this.selectedTipoDocument).length > 0){
      this.messageService.add({severity:'warn', summary: 'Información', detail: 'Ya se encuentra cargado el archivo seleccionado', life: 5000});
      return;
    }

    for (let file of event.files) {
      var txt = "";
      try{
        txt = ((event.files[0].name).normalize('NFD').replace(/[\u0300-\u036f]/g,"").replace(new RegExp(' ', 'g'),'-'));
      }catch{
        txt = event.files[0].name;
      }
      this.listDocumentsUpload.push({tipo_documento : tipo[0], filename : txt, file: file});
    }
    
    this.existCostoFile= this.listDocumentsUpload.filter(t=> t.tipo_documento.value == '2').length > 0;
    this.documentsFiles = null;
  }

  //VALIDA CARGA DE CONTATO ELABORADO
  uploadsConFiles(event, fileUpload : FileUpload) {
    fileUpload.clear();
    if (this.tipoSolicitud==1){
      var td = {label : "ADENDUM ELABORADO" ,value : '12'};
    } else if (this.tipoSolicitud==2){
      var td = {label : "FINIQUITO ELABORADO" ,value : '14'};
    }

    for (let file of event.files) {
      var txt = "";
      try{
        txt = ((event.files[0].name).normalize('NFD').replace(/[\u0300-\u036f]/g,"").replace(new RegExp(' ', 'g'),'-'));
      }catch{
        txt = event.files[0].name;
      }
      this.listFileUpload.push({tipo_documento : td, filename : txt, file: file});
    }
  }

  //VALIDA CARGA DE CONTRATO DIGITALIZADO
  uploadsDigFiles(event, fileUpload : FileUpload) {
    fileUpload.clear();
    if (this.tipoSolicitud==1){
      var td = {label : "ADENDUM DIGITALIZADO" ,value : '13'};
    } else if (this.tipoSolicitud==2){
      var td = {label : "FINIQUITO DIGITALIZADO" ,value : '15'};
    }

    for (let file of event.files) {
      var txt = "";
      try{
        txt = ((event.files[0].name).normalize('NFD').replace(/[\u0300-\u036f]/g,"").replace(new RegExp(' ', 'g'),'-'));
      }catch{
        txt = event.files[0].name;
      }
      this.listFileDigUpload.push({tipo_documento : td, filename : txt, file: file});
    }
  }

  //ENVIA LOS CONTRATOS AL SERVIDOR
  uploadDocumentos(contract : any, tipo_archivo : string, lista : any[]){
    for (let f of lista) {
      const formData = new FormData();
      var fileupload : File = f.file;   

      var txt = "";
      try{
        txt = ((fileupload.name).normalize('NFD').replace(/[\u0300-\u036f]/g,"").replace(new RegExp(' ', 'g'),'-'));
      }catch{
        txt = fileupload.name;
      }

      formData.append('file', fileupload, txt);  
      formData.append('con_sol_id', contract.CON_SOL_ID);
      formData.append('con_arc_tipo_nombre', tipo_archivo);
      formData.append('usuario_crea', this.currentUser.idUsuario);
      console.log(formData);

      this.ListAdendumsService.uploadDocumentos(formData).toPromise().then(r => {
        console.log(r);
      }).catch(e => {
        this.ListAdendumsService.uploadDocumentos(formData).toPromise().then(r => {
        }).catch(e => {
          console.log(e);
        });
      });
      
    }    
    this.blocked = false;
  }

  searchName (lista : any[], index : string) : string {
    var name = "";
    if (lista != null) {
      name = lista.filter(t => t.value == index)[0].label;
    }
    return name;
  }

}
