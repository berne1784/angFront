import { Component, OnInit } from '@angular/core';
import { ConfirmationService, LazyLoadEvent } from 'primeng/api';
import { MessageService } from 'primeng/api';
import { FileUpload } from 'primeng/fileupload';
import { first } from 'rxjs/operators';
import Swal from "sweetalert2";
import { ListConveniosService } from './list-convenios.service';
import { AuthenticationService } from "../../../../../../_services/authentication.service";
import {DatePipe} from '@angular/common';
import { Table } from 'primeng/table';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-list-convenios',
  templateUrl: './list-convenios.component.html',
  styleUrls: ['./list-convenios.component.scss'],
  providers: [MessageService,ConfirmationService]
})
export class ListConveniosComponent implements OnInit {
  currentUser : any;
  productDialog: boolean;
  obsSolDialog: boolean;

  contracts: any[];
  convenios: any[];

  documentsFiles: any[];
  Files: any[];
  FilesDig: any[];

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
  loading: boolean;

  statuses: any[];
  status: any[];
  listProveedores: any[];
  listProcesos: any[];
  listAdministradores: any[];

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

  totalRecords : number;


  constructor(private messageService: MessageService, 
    private confirmationService : ConfirmationService,
    private ListConveniosService: ListConveniosService,
    private authenticationService: AuthenticationService,
    private datePipe: DatePipe,
    private route: ActivatedRoute) { }

  ngOnInit(): void {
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

        break

      //EN CONTRUCCION
      case 'listaadendums':

        break
      case 'listfiniquito':

        break
      case 'listconvenios':
        this.listarResponsables('%');
        if (this.rolSol=='solicitud'){
          this.titlePage = 'SOLICITUD DE CONVENIOS';
          this.tipoSolicitud = 3;//TIPO CONTRATO
          this.estadoSolicitud = "(2,4)";//SOLICITADA-ELABORADA
          this.hideBtnDev = true;
          this.hideBtnElab = true;
          this.contadorConvenios(this.estadoSolicitud,this.tipoSolicitud,'%');
        }else if (this.rolSol=='consulta'){
          this.titlePage = 'CONVENIOS';
          this.tipoSolicitud = 3;//TIPO CONTRATO
          this.estadoSolicitud = "(2,5)";//SOLICITADO-DIGITALIZADO
          this.hideBtnDev = false;
          this.hideBtnElab = false;          
          if (this.currentUser.juridico == 'N' && this.currentUser.lider == 'S'){
            console.log('CARGA SOLO LAS SOLICITUDES DEL LIDER DE PROCESO')
            this.contadorConvenios('(5)',this.tipoSolicitud,this.currentUser.username);
          }else{
            console.log('CARGA TODAS LAS SOLICITUDES')
            this.contadorConvenios(this.estadoSolicitud,this.tipoSolicitud,'%');
          }
        }
        break
    }

    this.hideBtnSend = true;
    this.hideBtnSave = true;
    this.hideBtnEdit = true;

    this.listarProveedores("%");
    this.listarProcesos("%");
    this.blocked = false;
  }

  openNew() {
    this.readOnly = false;
    this.listDocumentsUpload = [];
    this.isNew = true;
    this.isEdit = false; 
    this.hideBtnSend = true;
    this.hideBtnSave = false;
    this.hideBtnEdit = true;
    this.hideUploadDig = true;
    this.hideUploadCon = true; 
    this.selectedContracts = null;
    this.contract = {};
    this.submitted = false;
    this.productDialog = true;
    this.contract.FDESDE = this.datePipe.transform(Date.now(),"dd/MM/yyyy HH:mm");   
    //console.log(this.contract.FDESDE);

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
    //this.listarResponsables(this.contract.ID_PROCESO);
    this.listarArchivosContrato(this.contract.CON_SOL_ID);
    this.listarObservacionesSolicitud(this.contract.CON_SOL_ID);
    this.contract.CON_SOL_OBSERVACIONES = null;
    if ((this.rolSol == 'solicitud')&&(this.contract.CON_EST_ID == '2')){
      this.readOnly = true;
      this.hideBtnSend = true;
      this.hideBtnDev = true;
      this.hideUploadDig = true;
      this.hideUploadCon = true; 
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
      this.hideBtnSend = true;
      this.hideBtnDev = true;
      this.hideUploadDig = false;
      this.hideUploadCon = false; 
      this.hideBtnDig = false;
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
    this.productDialog = true;

  }

  openEdit(contract : any) {
    this.readOnly = false;
    console.log(contract);
    //this.listarResponsables('%');
    this.isNew = false;
    this.isEdit = true; 
    this.hideBtnDig = true;
    this.hideBtnCon = true;
    this.hideBtnSend = true;
    this.hideBtnSave = true;
    this.hideBtnEdit = false;
    this.contract = {...contract};
    this.contract.CON_SOL_OBSERVACIONES = null;
    this.listarArchivosContrato(this.contract.CON_SOL_ID);
    this.listarObservacionesSolicitud(this.contract.CON_SOL_ID); 
    this.productDialog = true;
  }

  //PAGINATOR TABLE
  loadConvenios(event : LazyLoadEvent){
    console.log(event);
    this.loading = true;
    if(event==null){
      if (this.currentUser.juridico == 'N' && this.currentUser.lider == 'S'){
        console.log('CARGA SOLO LAS SOLICITUDES DEL LIDER DE PROCESO')
        //this.contadorContracts('(5)',this.tipoSolicitud,this.currentUser.username);
        this.listConvenios('(5)',this.tipoSolicitud,this.currentUser.username,null,null,'');
        this.loading=false;
      }else{
        console.log('CARGA TODAS LAS SOLICITUDES')
        //this.contadorContracts(this.estadoSolicitud,this.tipoSolicitud,'%');
        this.listConvenios(this.estadoSolicitud,this.tipoSolicitud,'%',null,null,'');
        this.loading=false;
      }
    }
    else{
      if (this.currentUser.juridico == 'N' && this.currentUser.lider == 'S'){
        console.log('CARGA SOLO LAS SOLICITUDES DEL LIDER DE PROCESO')
        //this.contadorContracts('(5)',this.tipoSolicitud,this.currentUser.username);
        this.listConvenios('(5)',this.tipoSolicitud,this.currentUser.username,event.first+'',event.rows+'',this.getFilters(event));
        this.loading=false;
      }else{
        console.log('CARGA TODAS LAS SOLICITUDES')
        //this.contadorContracts(this.estadoSolicitud,this.tipoSolicitud,'%');
        this.listConvenios(this.estadoSolicitud,this.tipoSolicitud,'%',event.first+'',event.rows+'',this.getFilters(event));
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
          filters = filters + " AND CON_EST_ID like '%"+event.filters.CON_EST_ID.value+"%'";
        }
      }
      if (event.filters.ID_ADMINISTRADOR!=undefined){
        if ((event.filters.ID_ADMINISTRADOR.value!=null) || (event.filters.ID_ADMINISTRADOR.value!=null) || (event.filters.ID_ADMINISTRADOR.value!="")){
          if(event.filters.ID_ADMINISTRADOR.value=="" || event.filters.ID_ADMINISTRADOR.value==null){
            filters = filters + "";
          }else{
            filters = filters + " AND ID_ADMINISTRADOR like '%"+(event.filters.ID_ADMINISTRADOR.value==null ? '' : (event.filters.ID_ADMINISTRADOR.value))+"%'";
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
      if (event.filters.FDESDE!=undefined){
        if (event.filters.FDESDE.value!=null){
          console.log(this.datePipe.transform(event.filters.FDESDE.value,"dd/MM/yyyy"));
          
          filters = filters + " AND TRUNC(FDESDE) = TRUNC(TO_DATE('"+(event.filters.FDESDE.value == null ? '' : this.datePipe.transform(event.filters.FDESDE.value,"dd/MM/yyyy"))+"','DD/MM/YYYY'))";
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

  
  listConvenios(estado : string, tipo : number, lider : string, page : string, rows : string, filtros : string){
    this.contracts = [];
    this.convenios = [];
    //ESTADO SOLICITUD, TIPO SOLICITUD
    this.loading = true;
    this.ListConveniosService.listConvenios(estado, tipo, lider, page, rows, filtros)
                        .pipe(first())
                        .subscribe(
                            data => {
                              
                              //console.log(data);
                              this.contracts = data.jsonArray;
                              //convierte en fecha las columnas FECHA CONTRATO - FECHA VENCIMIENTO
                              this.contracts.forEach(contract => {
                                contract.FDESDE = this.datePipe.transform(contract.FDESDE,"dd/MM/yyyy");
                                contract.FHASTA = this.datePipe.transform(contract.FHASTA,"dd/MM/yyyy");
                              });
                              //this.loadConvenios(null);
                            },
                            error => {
                              this.contracts = [];
                                console.log("ERROOOOOOORRRRRRR: "+error);

                            });
    //this.loading = true;
  }

  contadorConvenios(estado : string, tipo : number, lider : string){
    this.contracts = [];
    //ESTADO SOLICITUD, TIPO SOLICITUD
    this.ListConveniosService.listConvenios(estado, tipo, lider, null, null, '')
                        .pipe(first())
                        .subscribe(
                            data => {
                              //console.log(data);
                              this.contracts = data.jsonArray;
                              this.totalRecords = this.contracts.length;
                              //console.log(this.totalRecords);
                            },
                            error => {
                              this.contracts = [];
                                console.log("ERROOOOOOORRRRRRR: "+error);

                            });
  }

  listarProveedores(prov : string){
    this.listProveedores = null;
    this.ListConveniosService.getProveedores(prov)
                        .pipe(first())
                        .subscribe(
                            data => {
                                //console.log(data);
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
    this.ListConveniosService.getProcesos(procesos)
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
    this.ListConveniosService.getResponsables(procesos)
                        .pipe(first())
                        .subscribe(
                            data => {
                                console.log(data);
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
    try{
      this.contract.FDESDE = this.datePipe.transform(this.contract.FDESDE,"dd/MM/yyyy");
    }catch{
      console.log("FORMAT DATE");
    }
    console.log(estado);
    if (estado == '4'){  //SUBE CONTRATO       
      if (this.listFileUpload.length==0){
        this.messageService.add({severity:'warn', summary: 'Información', detail: 'No se ha adjuntado el Contrato', life: 5000});
        return;
      }                                     
    } else if (estado == '5'){    //SUBE CONTRATO DIGITALIZADO CON LAS FIRMAS                                           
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
        //this.contract.FDESDE = this.datePipe.transform(this.contract.FDESDE,"dd/MM/yyyy HH:mm");
        this.contract.FHASTA = this.datePipe.transform(this.contract.FHASTA,"dd/MM/yyyy");
        this.contract.FECHA_CREACION = this.datePipe.transform(Date.now(),"dd/MM/yyyy HH:mm");
        this.contract.FECHA_ACTUALIZA = this.datePipe.transform(Date.now(),"dd/MM/yyyy HH:mm");
        this.contract.USUARIO_CREACION = this.currentUser.username;
        this.contract.CON_EST_ID = estado;
        this.contract.SOLICITANTE = this.currentUser.fullName;
        this.contract.PROCESO = this.searchName(this.listProcesos, this.contract.ID_PROCESO);
        this.contract.ADMINISTRADOR = this.searchName(this.listAdministradores, this.contract.ID_ADMINISTRADOR);
        this.contract.PROVEEDOR = this.searchName(this.listProveedores, this.contract.ID_PROVEEDOR);

        this.ListConveniosService.setEstado(this.contract,estado, this.contract.CON_SOL_ID)
                          .pipe(first())
                          .subscribe(
                              data => {
                                this.loadConvenios(null);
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
          this.uploadDocumentos(this.contract, "16", this.listFileUpload);
        } else if (estado == '5'){    //SUBE CONTRATO DIGITALIZADO CON LAS FIRMAS   
          console.log(this.listFileDigUpload);     
          this.blocked = true;                                   
          this.uploadDocumentos(this.contract, "17", this.listFileDigUpload);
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
    this.ListConveniosService.getArchivosContrato(con_sol_id)
                        .pipe(first())
                        .subscribe(
                            data => {
                                //console.log(data);
                                var lista = [];
                                var listaCon = [];
                                var listaDig = [];
                                for (let proc of data.jsonArray) {
                                  //console.log('ARCHIVO: '+proc.CON_ARC_TIPO);
                                  if (proc.CON_ARC_TIPO=='16'){
                                    listaCon.push(
                                      {
                                        tipo_documento: {label: 'CONVENIO ELABORADO' , value : '16'}, 
                                        filename: proc.CON_ARC_NOMBRE,
                                        path : proc.CON_ARC_URL+proc.CON_ARC_NOMBRE    
                                      }
                                    )
                                  }else if (proc.CON_ARC_TIPO=='17'){
                                    listaDig.push(
                                      {
                                        tipo_documento: {label: 'CONVENIO DIGITALIZADO' , value : '17'}, 
                                        filename: proc.CON_ARC_NOMBRE,
                                        path : proc.CON_ARC_URL+proc.CON_ARC_NOMBRE    
                                      }
                                    )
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
     //console.log(con_sol_id);
    this.listObsSol = [];
    this.ListConveniosService.getObsevacionesSol(con_sol_id)
                        .pipe(first())
                        .subscribe(
                            data => {
                                //console.log(data);
                                var lista = [];
                                for (let proc of data.jsonArray) {
                                  var status = this.statuses.filter(t => t.value == proc.CON_EST_ID); 
                                  //console.log(status);
                                  lista.push(
                                            { 
                                              status: status[0],
                                              observaciones : proc.OBSERVACIONES,
                                              fcreacion :  this.datePipe.transform(proc.FCREACION,"dd/MM/yyyy HH:mm:ss a")
                                            });
                                  
                                }
                                //console.log(lista);
                                this.listObsSol = lista;


                            },
                            error => {
                                this.listObsSol = [];
                                console.log("ERROOOOOOORRRRRRR: "+error);

                            });
  }
  //GUARDA EL CONTRATO
  saveContract(){
    try{
      this.contract.FDESDE = this.datePipe.transform(this.contract.FDESDE,"dd/MM/yyyy");
    }catch{
      console.log("FORMAT DATE");
    }

    console.log(this.contract);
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

    this.confirmationService.confirm({
      message: '¿Esta seguro de realizar esta acción?',
      header: 'Confirmación',
      icon: 'pi pi-exclamation',
      accept: () => {
        this.blocked = true;
        this.contract.ID_SOLICITANTE = this.currentUser.username;
        this.contract.USUARIO_CREA = this.currentUser.idUsuario;
        
        //this.contract.FDESDE = this.datePipe.transform(this.contract.FDESDE,"dd/MM/yyyy");
        this.contract.FHASTA = this.datePipe.transform(this.contract.FHASTA,"dd/MM/yyyy");
        this.contract.FECHA_CREACION = this.datePipe.transform(Date.now(),"dd/MM/yyyy HH:mm");
        this.contract.FECHA_ACTUALIZA = this.datePipe.transform(Date.now(),"dd/MM/yyyy HH:mm");
        this.contract.USUARIO_ACTUALIZ  = this.currentUser.idUsuario;
        this.contract.USUARIO_CREACION = this.currentUser.username;

        this.contract.CON_EST_ID  = "2"; //INGRESADO
        
        this.contract.CON_SOL_TIPO  = this.tipoSolicitud;

        this.contract.SOLICITANTE = this.currentUser.fullName;
        this.contract.PROCESO = this.searchName(this.listProcesos, this.contract.ID_PROCESO);
        this.contract.ADMINISTRADOR = this.searchName(this.listAdministradores, this.contract.ID_ADMINISTRADOR);
        this.contract.PROVEEDOR = this.searchName(this.listProveedores, this.contract.ID_PROVEEDOR);
        //this.contract.LISTFILES = JSON.stringify(this.listDocumentsUpload);

        console.log(this.contract.PROCESO);
        console.log(this.contract.ADMINISTRADOR);
        console.log(this.contract.PROVEEDOR);

        this.ListConveniosService.save(this.contract, this.isEdit ? 'E' : 'N')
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

                    formData.append('file', fileupload, txt); 
                    formData.append('con_sol_id', data.additionalResponse);
                    formData.append('con_arc_tipo_nombre', f.tipo_documento.value);
                    formData.append('usuario_crea', this.currentUser.idUsuario);
                    console.log(formData);

                    //var archivosNOCargados = [];
                    this.ListConveniosService.uploadDocumentos(formData).toPromise().then(r => {
                      console.log(r);
                    }).catch(e => {
                      //console.log(e);
                      this.ListConveniosService.uploadDocumentos(formData).toPromise().then(r => {
                        console.log(r);
                      }).catch(e => {
                        conError = true;
                      });
                    });
                    
                  }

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
                this.selectedTipoDocument = null;
                this.blocked = false;
                this.listConvenios(this.estadoSolicitud,this.tipoSolicitud,'%',null,null,'');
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
    console.log(tabla);
    tabla.filter(event, campo ,'dateIs');
  }

  //METODO QUE OBTIENE EL ARCHIVO PARA LA DESCARGA
  verArchivo(path : string, filename : string) {  
    this.ListConveniosService.descargarArchivo(path)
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
          //this.contracts = this.contracts.filter(val => !this.selectedContracts.includes(val));
          //this.selectedContracts = null;
          this.messageService.add({severity:'success', summary: 'Successful', detail: 'Contrato Archivado', life: 3000});
      }
  });

  }

  //VALIDA CARGA DE CONTATO ELABORADO
  uploadsConFiles(event, fileUpload : FileUpload) {
    fileUpload.clear();
    for (let file of event.files) {
      var txt = "";
      try{
        txt = ((event.files[0].name).normalize('NFD').replace(/[\u0300-\u036f]/g,"").replace(new RegExp(' ', 'g'),'-'));
      }catch{
        txt = event.files[0].name;
      }
      this.listFileUpload.push({tipo_documento : {label : "CONVENIO ELABORADO" ,value : '16'}, filename : txt, file: file});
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
      this.listFileDigUpload.push({tipo_documento : {label : "CONVENIO DIGITALIZADO" ,value : '17'}, filename : txt, file: file});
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

      //var archivosNOCargados = [];
      this.ListConveniosService.uploadDocumentos(formData).toPromise().then(r => {
        console.log(r);
      }).catch(e => {
        this.ListConveniosService.uploadDocumentos(formData).toPromise().then(r => {
        }).catch(e => {
          console.log(e);
        });
      });
      
    }    
    this.blocked = false;
  }

  searchName (lista : any[], index : string) : string {
    //console.log(lista, index);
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

}
