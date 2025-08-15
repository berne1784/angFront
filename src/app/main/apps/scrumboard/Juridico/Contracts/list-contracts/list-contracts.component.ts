import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { ConfirmationService, LazyLoadEvent } from 'primeng/api';
import { MessageService } from 'primeng/api';
import { FileUpload } from 'primeng/fileupload';
import { first } from 'rxjs/operators';
import Swal from "sweetalert2";
import { ListContractsService } from './list-contracts.service';
import { ListDocsService } from '../../../GestionDocumental/servicios/list-docs.service';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { SicService } from 'src/app/_services/sic.service';
import {DatePipe} from '@angular/common';
import { Table } from 'primeng/table';
import { ActivatedRoute } from '@angular/router';
import { iif } from 'rxjs';
import { ContractsService } from '../Services/Contracts.service';
import { DataBalanceService } from '../../../../scrumboard/databalance/Services/dataBalance.service';
import {
  PDFProgressData,
  PdfViewerComponent,
  PDFDocumentProxy,
  PDFSource,
} from 'ng2-pdf-viewer';

import { ViewSDKClient } from '../../../GestionDocumental/servicios/sdk-adobe.service';

@Component({
  selector: 'app-list-contracts',
  templateUrl: './list-contracts.component.html',
  styleUrls: ['./list-contracts.component.scss'],
  providers: [MessageService,ConfirmationService]
})
export class ListContractsComponent implements OnInit {
  currentUser : any;
  productDialog: boolean;
  obsSolDialog: boolean;

  contracts: any[];

  documentsFiles: any[];
  Files: any[];
  FilesDig: any[];
  docDialog: boolean;

  contract: any;

  selectedContracts: any[];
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
  listProveedores: any[];
  listProcesos: any[];
  listAdministradores: any[];
  listAnticipo: any[];
  listTipoProveedor: any[];
  listGarantia: any[];
  listCritico: any[];
  listTipoContratos: any[];
  listTipoDocuments: any[];
  listDocumentsUpload:any[];
  listRiesgoDocumentacion:any[];
  listRiesgoLegislacion:any[];
  listRiesgoCapacidad:any[];
  listFileUpload:any[]; //LISTA CONTRATOS ELABORADOS
  listFileDigUpload:any[]; //LISTA CONTRATOS DIGITALIZADOS
  listObsSol: any[]; //LISTA DE OBSERVACIONES DE LAS SOLICITUDES

  readOnly : boolean;
  readOnlyRiesgo : boolean;
  tipoSolicitud : number;
  estadoSolicitud : string;
  titlePage: string;
  rolSol : string;

  hideBtnArch : boolean;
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
  contratos: any[];
  totalRecords : number;
  upload : boolean;
  profile:any;

  @ViewChild(PdfViewerComponent) private pdfComponent: PdfViewerComponent;
  @ViewChild('queryInp') queryInp: ElementRef;
  @ViewChild('dt') dt;

  constructor(private messageService: MessageService, 
    private confirmationService : ConfirmationService,
    private listContractsService: ListContractsService,
    private authenticationService: AuthenticationService,
    public SicService: SicService,
    private datePipe: DatePipe,
    private route: ActivatedRoute,
    public dataService: ContractsService,
    public dataService2: DataBalanceService,
    private viewSDKClient: ViewSDKClient,
    private docService: ListDocsService) { }

  ngOnInit(): void {
    this.blocked = true;
    var tiposol = this.route.snapshot.paramMap.get('list');
    this.rolSol = this.route.snapshot.paramMap.get('rol');
    //FALTA VERIFICAR INICIO DE SESION ELSE LOGOUT.

    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
    //console.log(this.currentUser);
    this.readOnly = false;
    this.readOnlyRiesgo = false;

    this.isNew = false;
    this.productDialog = false;
    this.listDocumentsUpload = null;
    this.listFileUpload = null;
    this.listFileDigUpload = null;

    this.profile = {
      userProfile: {
        name: this.currentUser.username,
        email: this.currentUser.username+'@crea.fin.ec'
      }
    }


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

    this.listTipoProveedor = [
      {label: 'Persona Natural', value: 'PN'},
      {label: 'Persona Jurídica', value: 'PJ'}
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
      {label: 'ARCHIVADO', value: '6'}
    ];

    this.listRiesgoDocumentacion = [
      {label: 'ALTO', value: 'ALTO'},
      {label: 'MEDIO', value: 'MEDIO'},
      {label: 'BAJO', value: 'BAJO'}
    ];
    
    this.listRiesgoLegislacion = [
      {label: 'ALTO', value: 'ALTO'},
      {label: 'MEDIO', value: 'MEDIO'},
      {label: 'BAJO', value: 'BAJO'}
    ];
    
    this.listRiesgoCapacidad = [
      {label: 'ALTO', value: 'ALTO'},
      {label: 'MEDIO', value: 'MEDIO'},
      {label: 'BAJO', value: 'BAJO'}
    ];

    switch (tiposol){
      case 'listacontratos':
        //console.log('rolSol',this.rolSol);
        if (this.rolSol=='solicitud'){
          this.titlePage = 'SOLICITUD DE CONTRATO';
          this.tipoSolicitud = 0;//TIPO CONTRATO
          this.estadoSolicitud = "(1,3)";//INGRESADA-DEVUELTA-ELABORADA
          this.hideBtnDev = true;
          this.hideBtnElab = true;
          //this.listContracts(this.estadoSolicitud,this.tipoSolicitud,'%',null,null,null);
        }else if (this.rolSol=='consulta'){
          this.titlePage = 'CONTRATOS';
          this.tipoSolicitud = 0;//TIPO CONTRATO
          this.estadoSolicitud = "(2,5,6)";//SOLICITADO-DIGITALIZADO
          this.hideBtnDev = false;
          this.hideBtnElab = false;
          console.log('USERRR: ', this.currentUser);
                    
          if (this.currentUser.juridico == 'N' && this.currentUser.lider == 'S'){

            var detalle: any = [];
            this.dataService2.getProcesobyuser(this.currentUser.username).subscribe(async resp => {
              if (resp.error = 'Ok') {
                console.log(resp);
                if (resp.data != null){
                  resp.data.forEach(element => {
                    if (element.defecto == '1') {
                      detalle.push(element.id_proceso);
                    }
                    //console.log("procesos",detalle);
                    console.log('CARGA SOLO LAS SOLICITUDES DEL LIDER DE PROCESO');
                    var procesos = detalle.join("','");
                    console.log("string procesos",procesos);
                    var filters = " OR ID_PROCESO in ('"+ procesos +"') ";
                    this.contadorContracts('(5)',this.tipoSolicitud,this.currentUser.username,filters);
                    //this.listContracts('(5)',this.tipoSolicitud,this.currentUser.username,null,null,null);


                  });
                }    
              }
            });
            
          }else{
            console.log('CARGA TODAS LAS SOLICITUDES');
            var filters = "";
            this.contadorContracts(this.estadoSolicitud,this.tipoSolicitud,'%',filters);
            //this.listContracts(this.estadoSolicitud,this.tipoSolicitud,'%',null,null,null);
          }
        }
        break

      //EN CONTRUCCION
      case 'listaadendums':
        this.titlePage = 'SOLICITUD DE ADENDUM';
        this.tipoSolicitud = 1;//TIPO ADENDUM
        this.estadoSolicitud = "1";//SOLICITADO
        break
      case 'listfiniquito':
        this.titlePage = 'SOLICITUD DE FINIQUITO';
        this.tipoSolicitud = 2;//TIPO FINIQUITO
        this.estadoSolicitud = "1";//SOLICITADO
        break
      case 'listconvenios':
        this.titlePage = 'SOLICITUD DE CONVENIO';
        this.tipoSolicitud = 3;//TIPO CONVENIO
        this.estadoSolicitud = "1";//SOLICITADO
        break
    }

    this.hideBtnSend = true;
    this.hideBtnSave = true;
    this.hideBtnEdit = true;
    this.hideBtnArch = true;

    this.listarProveedores("%");
    this.listarProcesos("%");
    this.blocked = false;
  }

  openNew() {
    this.listDocumentsUpload = [];
    this.isNew = true;
    this.isEdit = false; 
    this.readOnly = false;
    this.hideBtnSend = true;
    this.hideBtnSave = false;
    this.hideBtnEdit = true;
    this.hideBtnDig = true;
    this.hideUploadDig = true;
    this.hideUploadCon = true; 
    this.selectedContracts = null;
    this.contract = {};
    this.submitted = false;
    this.productDialog = true;
    this.contract.CON_FECHA = this.datePipe.transform(Date.now(),"dd/MM/yyyy");
    console.log(this.contract);
  }

  verContract(contract : any) {
    console.log('inicio ver contrato');
    console.log(this.currentUser.username);
    if(this.currentUser.username==="vcalle"){ //quemado solo visualizar
      this.readOnly = true;
      this.hideBtnSend = true;
      this.readOnlyRiesgo = true;
      this.hideBtnDev = true;
      this.hideUploadDig = false;
      this.hideUploadCon = false; 
      this.hideBtnDig = true;
      this.hideBtnCon = true;
      this.hideBtnElab = true;
      this.hideBtnArch = true;
    }

    
    this.listFileUpload = [];
    this.readOnly = true;
    //this.listarResponsables('%');
    this.isNew = false;
    this.isEdit = false; 
    this.hideBtnSend = false;
    this.hideBtnSave = true;
    this.hideBtnArch = true;
    this.hideBtnEdit = true;
    this.contract = {...contract};
    this.listarResponsables(this.contract.ID_PROCESO);
    this.listarArchivosContrato(this.contract.CON_SOL_ID);
    this.listarObservacionesSolicitud(this.contract.CON_SOL_ID);
    this.productDialog = true;
    this.contract.CON_SOL_OBSERVACIONES = null;
    if ((this.rolSol == 'solicitud')&&(this.contract.CON_EST_ID == '3')){
      this.readOnly = false;
      this.hideUploadDig = true;
      this.hideUploadCon = true; 
      this.hideBtnDig = true;
      this.hideBtnCon = true;
    }
    else if ((this.rolSol == 'consulta')&&(this.contract.CON_EST_ID == '2')){
      console.log('this rol');
    console.log(this.currentUser.username);
      if(this.currentUser.username==="vcalle"){ //quemado solo visualizar
        
        this.readOnly = true;
        this.hideBtnDev = true;
        this.hideUploadDig = true;
        this.hideUploadCon = true; 
        this.hideBtnCon = true;
        this.hideBtnDig = true;
        this.hideBtnSend = true;
      }else{
        this.readOnly = true;
        this.readOnlyRiesgo = false;
        this.hideBtnSend = true;
        this.hideBtnDev = false;
        this.hideUploadDig = false;
        this.hideUploadCon = false; 
        this.hideBtnCon = false;
        this.hideBtnDig = false;
      }
      
    } else if ((this.rolSol == 'solicitud')&&(this.contract.CON_EST_ID == '4')){
      this.readOnly = true;
      this.hideBtnSend = true;
      this.hideBtnDev = true;
      this.hideUploadDig = true;
      this.hideUploadCon = false; 
      this.hideBtnDig = true;
      this.hideBtnCon = true;
    }else if ((this.rolSol == 'consulta')&&(this.contract.CON_EST_ID == '5')){
      if(this.currentUser.username==="vcalle"){ //quemado solo visualizar
        this.readOnly = true;
        this.hideBtnSend = true;
        this.readOnlyRiesgo = true;
        this.hideBtnDev = true;
        this.hideUploadDig = false;
        this.hideUploadCon = false; 
        this.hideBtnDig = true;
        this.hideBtnCon = true;
        this.hideBtnElab = true;
        this.hideBtnArch = true;
      }else{
        this.readOnly = true;
        this.hideBtnSend = true;
        this.readOnlyRiesgo = true;
        this.hideBtnDev = true;
        this.hideUploadDig = false;
        this.hideUploadCon = false; 
        this.hideBtnDig = true;
        this.hideBtnCon = true;
        this.hideBtnElab = true;
        this.hideBtnArch = false;
      }
    }else if ((this.rolSol == 'solicitud')&&(this.contract.CON_EST_ID == '5')){
      this.hideBtnSend = true;
      this.readOnlyRiesgo = true;
      this.hideUploadDig = false;
      this.hideBtnDig = true;
    }else if ((this.rolSol == 'consulta')&&(this.contract.CON_EST_ID == '6')){
      this.hideUploadDig = false;
      this.hideBtnDig = true;
      this.hideBtnDev = true;
      this.hideBtnSend = true;
    }else{
      this.hideBtnDig = true;
      this.hideBtnCon = true;
      this.hideUploadDig = true;
      this.hideUploadCon = true; 
    }
  }

  openEdit(contract : any) {
    this.readOnly = false;
    console.log(contract);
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
    this.listarArchivosContrato(this.contract.CON_SOL_ID);
    this.listarObservacionesSolicitud(this.contract.CON_SOL_ID); 
    this.productDialog = true;
  }

  //PAGINATOR TABLE
  loadContratos(event : LazyLoadEvent){
    console.log("evento",event);
    this.loading = true;
    if(event==null){
      if (this.currentUser.juridico == 'N' && this.currentUser.lider == 'S'){
        var detalle: any = [];
        this.dataService2.getProcesobyuser(this.currentUser.username).subscribe(async resp => {
          if (resp.error = 'Ok') {
            console.log(resp);
            if (resp.data != null){
              resp.data.forEach(element => {
                if (element.defecto == '1') {
                  detalle.push(element.id_proceso);
                }
              });
              //console.log("procesos",detalle);
              console.log('CARGA SOLO LAS SOLICITUDES DEL LIDER DE PROCESO');
              var procesos = detalle.join("','");
              console.log("string procesos",procesos);
              var filters = " OR ID_PROCESO in ('"+ procesos +"') ";
              //this.contadorContracts('(5)',this.tipoSolicitud,this.currentUser.username);
              this.listContracts('(5,6)',this.tipoSolicitud,this.currentUser.username,null,null,filters);
              this.loading=false;
            }
          }
        });
      }else{
        console.log('CARGA TODAS LAS SOLICITUDES')
        //this.contadorContracts(this.estadoSolicitud,this.tipoSolicitud,'%');
        this.listContracts(this.estadoSolicitud,this.tipoSolicitud,'%',null,null,'');
        this.loading=false;
      }
    }
    else{
      if (this.currentUser.juridico == 'N' && this.currentUser.lider == 'S'){

        var detalle: any = [];
        this.dataService2.getProcesobyuser(this.currentUser.username).subscribe(async resp => {
          if (resp.error = 'Ok') {
            console.log(resp);
            if (resp.data != null){
              resp.data.forEach(element => {
                if (element.defecto == '1') {
                  detalle.push(element.id_proceso);
                }
              });
              //console.log("procesos",detalle);
              console.log('CARGA SOLO LAS SOLICITUDES DEL LIDER DE PROCESO');
              var procesos = detalle.join("','");
              console.log("string procesos",procesos);
              var filters = " OR ID_PROCESO in ('"+ procesos +"') ";
              //this.contadorContracts('(5)',this.tipoSolicitud,this.currentUser.username);
              var filtersUser = this.getFilters(event);
              if (filtersUser!=""){
                this.listContracts('(5)',this.tipoSolicitud,this.currentUser.username,null,null,filters + ') AND ( 1=1 ' +  filtersUser + ' ');
              }else{
                this.listContracts('(5)',this.tipoSolicitud,this.currentUser.username,null,null,filters);
              }
              this.loading=false;
            }
          }
        });
      }else if(this.currentUser.juridico == 'S'){
        console.log('CARGA TODAS LAS SOLICITUDES')
        //this.contadorContracts(this.estadoSolicitud,this.tipoSolicitud,'%');
        this.listContracts(this.estadoSolicitud,this.tipoSolicitud,'%',event.first+'',event.rows+'',this.getFilters(event));
        this.loading=false;
      }
      else{
        console.log('CARGA TODAS LAS SOLICITUDES')
        //this.contadorContracts(this.estadoSolicitud,this.tipoSolicitud,'%');
        this.listContracts('(1,3)',this.tipoSolicitud,'%',null,null,'');
        this.loading=false;
      }
    }
    /*if(event==null){
      this.contracts = this.contratos.slice(0, 10);
      this.loading=false;
    }else{  
      setTimeout(() => {
        this.contracts = this.contratos.slice(event.first, (event.first + event.rows));
        this.loading=false;
      }, 250);
    }*/
  }

  getFilters(event : any) : string{
    console.log(event);
    var filters = '';   
    if (event){   
      if ((event.filters.CON_EST_ID!=undefined)){
        if (event.filters.CON_EST_ID.value!=null){
          filters = filters + " AND CON_EST_ID like '%"+event.filters.CON_EST_ID.value+"%'";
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
          filters = filters + " AND ID_PROCESO like '%"+(event.filters.ID_PROCESO.value == null ? '' : event.filters.ID_PROCESO.value )+"%'";
        }
      }
      if (event.filters.ID_PROVEEDOR!=undefined){
        if (event.filters.ID_PROVEEDOR.value!=null){
          filters = filters + " AND ID_PROVEEDOR like '%"+(event.filters.ID_PROVEEDOR.value == null ? '' : event.filters.ID_PROVEEDOR.value )+"%'";
        }
      }
      if (event.filters.TCON_ID!=undefined){
        if (event.filters.TCON_ID.value!=null){
          filters = filters + " AND TCON_ID like '%"+(event.filters.TCON_ID.value == null ? '' : event.filters.TCON_ID.value )+"%'";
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
  
  listContracts(estado : string, tipo : number, lider : string, page : string, rows : string, filtros : string){
    this.contracts = [];
    this.contratos = [];
    //ESTADO SOLICITUD, TIPO SOLICITUD
    this.listContractsService.listContracts(estado, tipo, lider, page, rows, filtros)
                        .pipe(first())
                        .subscribe(
                            data => {
                              console.log('CONTRATOS: ',data);
                              this.contracts = data.jsonArray;
                              //console.log(this.contracts.length);
                              //this.totalRecords = this.contracts.length;
                              //console.log(this.totalRecords);
                              //convierte en fecha las columnas FECHA CONTRATO - FECHA VENCIMIENTO
                              this.contracts.forEach(contract => {
                                contract.CON_FECHA = new Date(contract.CON_FECHA);
                                contract.CON_FECHA_VENCE = new Date(contract.CON_FECHA_VENCE);
                              });
                              //this.loadContratos(null);
                            },
                            error => {
                              this.contracts = [];
                                console.log("ERROOOOOOORRRRRRR: "+error);

                            });
  }

  contadorContracts(estado : string, tipo : number, lider : string, filtros: string){
    this.contracts = [];
    this.contratos = [];
    //ESTADO SOLICITUD, TIPO SOLICITUD
    console.log('estadosssss',estado);
    this.listContractsService.listContracts(estado, tipo, lider, null, null, filtros)
                        .pipe(first())
                        .subscribe(
                            data => {
                              //console.log(data);
                              this.contratos = data.jsonArray;
                              this.totalRecords = this.contratos.length;
                              console.log(this.totalRecords);
                              //convierte en fecha las columnas FECHA CONTRATO - FECHA VENCIMIENTO
                              /*this.contracts.forEach(contract => {
                                contract.CON_FECHA = new Date(contract.CON_FECHA);
                                contract.CON_FECHA_VENCE = new Date(contract.CON_FECHA_VENCE);
                              });*/
                              //this.loadContratos(null);
                            },
                            error => {
                              this.contratos = [];
                                console.log("ERROOOOOOORRRRRRR: "+error);

                            });
  }

  listarProveedores(prov : string){
    this.listProveedores = null;
    this.listContractsService.getProveedores(prov)
                        .pipe(first())
                        .subscribe(
                            data => {
                                console.log(data);
                                var lista = [];
                                for (let prov of data.jsonArray) {
                                  lista.push({ label: (prov.PROV_NOMBRES_RAZON_SOC), value: prov.PROV_NUMERO_IDENTIFICA });
                                }
                                this.listProveedores = lista;
                            },
                            error => {
                                console.log("ERROOOOOOORRRRRRR: "+error);
                            });
  }

  listarProcesos(procesos : string){
    this.listProcesos = null;
    this.listContractsService.getProcesos(procesos)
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
    console.log('procesos*****: ',procesos);
    this.listAdministradores = null;
    this.listContractsService.getResponsables(procesos)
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

  setEstado(estado : string){
    
    if (estado == '4'){  //SUBE CONTRATO        
      if (this.listFileUpload.length==0){
        this.messageService.add({severity:'warn', summary: 'Información', detail: 'No se ha adjuntado el Contrato', life: 5000});
        return;
      }                                     
    } else if (estado == '5'){    //SUBE CONTRATO DIGITALIZADO CON LAS FIRMAS                                           
      if (!this.contract.RIESGO_LEGAL||!this.contract.RIESGO_DOCUMENTACION||!this.contract.RIESGO_LEGISLACION||!this.contract.RIESGO_CAPACIDAD){
        this.messageService.add({severity:'warn', summary: 'Información', detail: 'Los campos riesgos son obligatorios', life: 5000});
        this.submitted = true;
        return;
      } 
      if (this.listFileDigUpload.length==0){
        this.messageService.add({severity:'warn', summary: 'Información', detail: 'No se ha adjuntado el Contrato Digitalizado', life: 5000});
        return;
      } 
    }
    this.confirmationService.confirm({
      message: '¿Está seguro de realizar esta acción?',
      header: 'Confirmación',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.blocked = true;
        //debugger;
        this.contract.CON_FECHA = this.datePipe.transform(this.contract.CON_FECHA,"dd/MM/yyyy");
        this.contract.CON_FECHA_VENCE = this.datePipe.transform(this.contract.CON_FECHA_VENCE,"dd/MM/yyyy");
        
        this.contract.FECHA_CREACION = this.datePipe.transform(Date.now(),"dd/MM/yyyy HH:mm");
        this.contract.FECHA_ACTUALIZA = this.datePipe.transform(Date.now(),"dd/MM/yyyy HH:mm");
        this.contract.USUARIO_CREACION = this.currentUser.username;
        this.contract.CON_EST_ID = estado;
        this.contract.SOLICITANTE = this.currentUser.fullName;
        this.contract.PROCESO = this.searchName(this.listProcesos, this.contract.ID_PROCESO);
        this.contract.ADMINISTRADOR = this.searchName(this.listAdministradores, this.contract.ID_ADMINISTRADOR);
        this.contract.PROVEEDOR = this.searchName(this.listProveedores, this.contract.ID_PROVEEDOR);

        console.log('CONTRATO A GUARDAR: ', this.contract);
        

        this.listContractsService.setEstado(this.contract,estado, this.contract.CON_SOL_ID)
                          .pipe(first())
                          .subscribe(
                              data => {
                                var existFiles = false;
                                var tipo_archivo = "";
                                var lista : any[];
                                if (estado == '4'){  //SUBE CONTRATO 
                                  console.log(this.listFileUpload); 
                                  tipo_archivo = "10";
                                  lista = this.listFileUpload;
                                  existFiles = true;
                                  //this.blocked = true;                                           
                                  //this.uploadDocumentos(this.contract, "10", this.listFileUpload);
                                } else if (estado == '5'){    //SUBE CONTRATO DIGITALIZADO CON LAS FIRMAS   
                                  console.log(this.listFileDigUpload);     
                                  tipo_archivo = "11";
                                  lista = this.listFileDigUpload;
                                  existFiles = true;
                                  //this.blocked = true;                                   
                                  //this.uploadDocumentos(this.contract, "11", this.listFileDigUpload);
                                }  
                                if(existFiles){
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
                                    formData.append('con_sol_id', this.contract.CON_SOL_ID);
                                    formData.append('con_arc_tipo_nombre', tipo_archivo);
                                    formData.append('usuario_crea', this.currentUser.idUsuario);
                                    console.log(formData);
                              
                                    //this.uploadDocumentos(formData);
                                    this.listContractsService.uploadDocumentos(formData).toPromise().then(r => {
                                      console.log(r);
                                    }).catch(e => {
                                      this.listContractsService.uploadDocumentos(formData).toPromise().then(r => {
                                      }).catch(e => {
                                        console.log(e);
                                      });
                                    });
                                    
                                  }  

                                }

                                this.loadContratos(null);
                                this.blocked = false;
                                console.log("DATA: ",data);
                                this.productDialog = false;

                       
                              },
                              error => {
                                this.blocked = false;
                                console.log("ERROOOOOOORRRRRRR: ",error);
                                this.productDialog = false;
                              });                
      }
    });
  }

  async uploadDocumentos(formData:any){
    await this.listContractsService.uploadDocumentos(formData).subscribe(async resp => {
      if (resp.error = 'Ok') {
        console.log(resp);
      } else {
        console.log('error')
      }
    }, err => {
      console.error(err);
    });
  }


  onChangeProceso(event) {
    console.log(event);
    this.listarResponsables(event.value);
  }


  //LISTA LOS ARCHIVOS DE LOS CONTRATOS
  listarArchivosContrato( con_sol_id : string){
    this.listDocumentsUpload = null;
    this.listContractsService.getArchivosContrato(con_sol_id)
                        .pipe(first())
                        .subscribe(
                            data => {
                                console.log(data);
                                var lista = [];
                                var listaCon = [];
                                var listaDig = [];
                                for (let proc of data.jsonArray) {
                                  //console.log('ARCHIVO: '+proc.CON_ARC_TIPO);
                                  if (proc.CON_ARC_TIPO=='10'){
                                    listaCon.push(
                                      {
                                        tipo_documento: {label: 'CONTRATO ELABORADO' , value : '10'}, 
                                        filename: proc.CON_ARC_NOMBRE,
                                        path : proc.CON_ARC_URL+proc.CON_ARC_NOMBRE    
                                      }
                                    )
                                  }else if (proc.CON_ARC_TIPO=='11'){
                                    listaDig.push(
                                      {
                                        tipo_documento: {label: 'CONTRATO DIGITALIZADO' , value : '11'}, 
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
    this.listContractsService.getObsevacionesSol(con_sol_id)
                        .pipe(first())
                        .subscribe(
                            data => {
                                var lista = [];
                                for (let proc of data.jsonArray) {
                                  var status = this.statuses.filter(t => t.value == proc.CON_EST_ID); 
                                  console.log("proc.FCREACION: "+proc.FCREACION);
                                  lista.push(
                                            { 
                                              status: status[0],
                                              observaciones : proc.OBSERVACIONES,
                                              fcreacion : this.datePipe.transform(proc.FCREACION,"dd/MM/yyyy HH:mm:ss a")
                                            });
                                  
                                }
                                this.listObsSol = lista;
                            },
                            error => {
                                this.listObsSol = [];
                                console.log("ERROOOOOOORRRRRRR: "+error);

                            });
  }
  //GUARDA EL CONTRATO
  saveContract(){
    this.submitted = true;
    if ( this.tipoSolicitud == 0){//VALIDACION SOLICITUD CONTRATO
      if (!this.contract.CON_FECHA||!this.contract.CON_FECHA_VENCE||!this.contract.TCON_ID||!this.contract.ID_PROVEEDOR||!this.contract.ID_PROCESO||!this.contract.ID_ADMINISTRADOR||!this.contract.CON_ANTICIPO||!this.contract.CON_GARANTIA||!this.contract.CON_CRITICO||!this.contract.CON_VALOR_TOTAL){
        return;
      }
  
      if (this.listDocumentsUpload.length == 0){
        this.messageService.add({severity:'warn', summary: 'Información', detail: 'No se ha adjuntado ningun Documento', life: 5000});
        return;
      }
    }

    //VERIFICAR SI EXISTE DOCUMENTO DE COSTO/BENEFICIO
    this.existCostoFile= this.listDocumentsUpload.filter(t=> t.tipo_documento.value == '2').length > 0;

    if (this.existCostoFile) {

      this.confirmationService.confirm({
        message: '¿Esta seguro de realizar esta acción?',
        header: 'Confirmación',
        icon: 'pi pi-exclamation',
        accept: () => {

          this.blocked = true;
          this.contract.ID_SOLICITANTE = this.currentUser.username;
          this.contract.USUARIO_CREA = this.currentUser.idUsuario;
          //this.contract.CON_FECHA = this.datePipe.transform(this.contract.CON_FECHA,"dd/MM/yyyy");
          this.contract.CON_FECHA_VENCE = this.datePipe.transform(this.contract.CON_FECHA_VENCE,"dd/MM/yyyy");
          this.contract.FECHA_CREACION = this.datePipe.transform(Date.now(),"dd/MM/yyyy HH:mm");
          this.contract.FECHA_ACTUALIZA = this.datePipe.transform(Date.now(),"dd/MM/yyyy HH:mm");
          this.contract.USUARIO_ACTUALIZA  = this.currentUser.idUsuario;
          this.contract.USUARIO_CREACION = this.currentUser.username;
          if (this.contract.CON_EST_ID=='3'){//DEVUELTO
            this.contract.CON_EST_ID  = "2"; //SOLICITADO
          }else{
            this.contract.CON_EST_ID  = "1"; //INGRESADO
          }
          
          this.contract.CON_SOL_TIPO  = this.tipoSolicitud;

          this.contract.SOLICITANTE = this.currentUser.fullName;
          this.contract.PROCESO = this.searchName(this.listProcesos, this.contract.ID_PROCESO);
          this.contract.ADMINISTRADOR = this.searchName(this.listAdministradores, this.contract.ID_ADMINISTRADOR);
          this.contract.PROVEEDOR = this.searchName(this.listProveedores, this.contract.ID_PROVEEDOR);
          this.contract.LISTFILES = JSON.stringify(this.listDocumentsUpload);

          this.listContractsService.save(this.contract, this.isEdit ? 'E' : 'N')
          .pipe(first())
          .subscribe(
              data => {
                  console.log(data);
                  if (data.additionalResponse != "" || data.additionalResponse != undefined){
                    var conError = false;

                    //SI ES EDICION, FILTRA UNICAMENTE LOS ARCHIVOS QUE CONTIENEN ARCHIVOS FISICOS CARGADOS
                    if (this.isEdit){
                      this.listDocumentsUpload = this.listDocumentsUpload.filter(f=> f.file != undefined);
                    }
                    for (let f of this.listDocumentsUpload) {
                      const formData = new FormData();
                      var fileupload : File = f.file;   

                      var txt = "";
                      try{
                        txt = ((fileupload.name).normalize('NFD').replace(/[\u0300-\u036f]/g,"").replace(new RegExp(' ', 'g'),'-'));
                      }catch{
                        txt = fileupload.name;
                      }

                      console.log('size: ',fileupload.size);

                      formData.append('file', fileupload, txt);  
                      formData.append('con_sol_id', data.additionalResponse);
                      formData.append('con_arc_tipo_nombre', f.tipo_documento.value);
                      formData.append('usuario_crea', this.currentUser.idUsuario);
                      console.log(formData);

                      //var archivosNOCargados = [];
                      this.listContractsService.uploadDocumentos(formData).toPromise().then(r => {
                        console.log(r);
                      }).catch(e => {
                        //console.log(e);
                        this.listContractsService.uploadDocumentos(formData).toPromise().then(r => {
                          console.log(r);
                        }).catch(e => {
                          conError = true;
                        });
                      });
                     
                    }

                    if (!conError){
                      this.messageService.add({severity:'success', summary: 'Información', detail: 'GUARDADO CORRECTAMENTE', life: 6000});
                      this.productDialog = false;
                      this.blocked = false;

                    }else{
                      this.messageService.add({severity:'warn', summary: 'Información', detail: 'GUARDADO CON ERRORES', life: 6000});
                      this.productDialog = false;
                      this.blocked = false;
                    }

                  }else{
                    this.messageService.add({severity:'warn', summary: 'Información', detail: data.responseMessage, life: 6000});
                    this.blocked = false;
                  }
                  this.selectedTipoDocument = null; 
                  this.loadContratos(null);                 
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
      this.messageService.add({severity:'warn', summary: 'Información', detail: 'Falta adjuntar el documento de Costo / Beneficio', life: 5000});
      return;
    }

  }


  filterDate(event , tabla : Table, campo: string){
    console.log(event);
    tabla.filter(event, campo ,'dateIs');
  }

  //visualizarDocumento
  visualizarDoc(path : string, filename : string) {
    console.log('***visualizarDoc: ',this.currentUser.username);  
    if(this.currentUser.username==="vcalle"){ //quemado solo visualizar
      //alert('Unicamente en modo visualización: ');//path+filename);
      var document = {'filename':filename,'path':path};
      this.viewDocument(document,''); //Visualiza el doc
    }else{
      //alert('descargapdf');
      this.verArchivo(path,filename); //Descarga el archivo
    }
  }

  //METODO QUE OBTIENE EL ARCHIVO PARA LA DESCARGA
  verArchivo(path : string, filename : string) {  
    console.log(path);
    console.log(filename);
    this.listContractsService.descargarArchivo(path)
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

            //window.open(fileURL);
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

  viewDocument(document: any, tipo: String) {
    //console.log(document);
    var nameFile = "";
    var filename = "";
    var path = "";
    //document = this.documents.find(e=>((e.documento.num_documento = document.num_documento) && (e.estado == 'APR') && (e.nivel == listaAprobados.length)));
    console.log(document);
    alert(JSON.stringify(document));
    nameFile = document.filename;
    filename = document.filename;
    path = document.path;

    var extension = filename.substring(filename.lastIndexOf('.'),filename.length);
    //var posicion = path.lastIndexOf('/');
    //var nombre = path.substring( posicion + "/".length , filename.length ); 
    if (extension === '.pdf') {

      var fileURL = null;
      console.log("error de path",path + nameFile);

      //this.docService.descargarDocumento(`${path}${nameFile}`)
      this.docService.descargarDocumento(`${path}`)
      .pipe(first())
      .subscribe(
          data => {
              var file = new File([data],filename, {type: 'application/pdf'});
              fileURL = URL.createObjectURL(file);

              this.showPdf("pdf-div2", file,tipo);
              
              /*if(this.viewSDKClient.fileDownload!=undefined && (this.viewSDKClient.fileDownload.name == filename)){
                this.showPdf("pdf-div2", this.viewSDKClient.fileDownload,tipo)
                console.log("EXISTEN CAMBIOS");
                //console.log(this.viewSDKClient.fileDownload.name);
                //console.log(document.filename);
              }else{
                console.log("NO EXISTEN CAMBIOS");
                this.showPdf("pdf-div2", file,tipo)
              } */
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
        html: `No es posible visualizar <b>${nameFile}</b>.¿Desea descargar el archivo?`,
        showCancelButton: true,
        confirmButtonText: `Descargar`,
        cancelButtonText: `Cerrar`
      }).then((result) => {
        if (result.isConfirmed) {
            this.verArchivo(path, filename); //DESCARGA ARCHIVO
        }
      });
    }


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

  archivarContract(contract : any){
    var contrato = null;
    if(contract != undefined){
      console.log(contract);
      contrato = contract;

    }else{
      console.log(this.selectedContracts.length);
      console.log(this.selectedContracts);
      contrato = this.selectedContracts;
    }

    this.confirmationService.confirm({
      message: 'Esta seguro de Archivar este Contrato?',
      header: 'Confirmación',
      icon: 'pi pi-exclamation',
      accept: () => {
          this.messageService.add({severity:'success', summary: 'Successful', detail: 'Contrato Archivado', life: 3000});
      }
  });

  }
//VALIDA CARGA DE DOCUMENTOS DEL CONTRATO
  uploadsDocuments(event, fileUpload : FileUpload) {
    var tipo = this.listTipoDocuments.filter(t => t.value == this.selectedTipoDocument);   
    fileUpload.clear();
    //console.log(event.files[0])
    if (this.listDocumentsUpload.filter(t=> t.tipo_documento.value == this.selectedTipoDocument).length > 0){
      this.messageService.add({severity:'warn', summary: 'Información', detail: 'Ya se encuentra cargado el archivo seleccionado', life: 5000});
      return;
    }

    console.log('aquii1');
    for (let file of event.files) {
      var txt = "";
      try{
        console.log('aquii2');
        txt = ((event.files[0].name).normalize('NFD').replace(/[\u0300-\u036f]/g,"").replace(new RegExp(' ', 'g'),'-'));
      }catch{
        console.log('aquii3');
        txt = event.files[0].name;
      }
      console.log('SIZE: ',file.length);
      console.log(txt);
      this.listDocumentsUpload.push({tipo_documento : tipo[0], filename : txt, file: file});
    }
    
    this.existCostoFile= this.listDocumentsUpload.filter(t=> t.tipo_documento.value == '2').length > 0;
    this.documentsFiles = null;
  }

  //VALIDA CARGA DE CONTATO ELABORADO
  uploadsConFiles(event, fileUpload : FileUpload) {
    fileUpload.clear();
    console.log('aquii1');
    for (let file of event.files) {
      var txt = "";
      try{
        console.log('aquii2');
        txt = ((event.files[0].name).normalize('NFD').replace(/[\u0300-\u036f]/g,"").replace(new RegExp(' ', 'g'),'-'));
      }catch{
        console.log('aquii3');
        txt = event.files[0].name;
      }

      console.log('SIZE: ',file);
      this.listFileUpload.push({tipo_documento : {label : "CONTRATO ELABORADO" ,value : '10'}, filename : txt, file: file});
    }
  }

  //VALIDA CARGA DE CONTRATO DIGITALIZADO
  uploadsDigFiles(event, fileUpload : FileUpload) {
    fileUpload.clear();
    for (let file of event.files) {
      var txt = "";
      try{
        txt = ((event.files[0].name).normalize('NFD').replace(/[\u0300-\u036f]/g,"").replace(new RegExp(' ', 'g'),'-'));
      }catch{
        txt = event.files[0].name;
      }

      this.listFileDigUpload.push({tipo_documento : {label : "CONTRATO DIGITALIZADO" ,value : '11'}, filename : txt, file: file});
    }
  }

  searchName (lista : any[], index : string) : string {
    //console.log("Lista" , lista);
    //console.log("indice",index);
    
    var name = "";
    if (lista != null) {
      name = lista.filter(t => t.value == index)[0].label;
    }
    return name;
  }

  deleteSelectedProducts() {
    this.confirmationService.confirm({
        message: 'Are you sure you want to delete the selected products?',
        header: 'Confirm',
        icon: 'pi pi-exclamation-triangle',
        accept: () => {
            this.contracts = this.contracts.filter(val => !this.selectedContracts.includes(val));
            this.selectedContracts = null;
            this.messageService.add({severity:'success', summary: 'Successful', detail: 'Contractss Deleted', life: 3000});
        }
    });
  }

  // Cambio para generar reporte de contrato
  generarReporte() {
    this.dataService.getreport(proceso => "", proveedor => "", tipo_contrato => "", fcontratodesde => "", fcontratohasta => "", fvencimientodesde => "", fvencimientohasta => "", "1").pipe(first()).subscribe(resp => {
      //console.log(resp);
      //window.open(resp.response, '_blank');
      var curUser = this.authenticationService.currentUserValue;
      this.SicService.getResponseFile(resp.response,curUser.token).pipe(first()).subscribe(respFile => {
        //console.log("Reponse File",respFile);
        var filename = resp.response.substring(resp.response.lastIndexOf('/')+1);
        let binaryData = [];
        binaryData.push(respFile);
        let downloadLink = document.createElement('a');
        downloadLink.href = window.URL.createObjectURL(new Blob(binaryData, { type: 'blob' }));
        downloadLink.setAttribute('download', filename);
        downloadLink.click();
      });
    }, err => {
      console.log('Error al generar reporte: ' + err);
    });
  }
}