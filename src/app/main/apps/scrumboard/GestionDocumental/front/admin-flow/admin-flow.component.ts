import { DatePipe } from '@angular/common';
import { Component, OnInit, NgModule, Renderer2,ViewChild,ElementRef  } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {DropdownModule} from 'primeng/dropdown';
import { FormsModule } from '@angular/forms';
import { ListDocsService } from '../../servicios/list-docs.service';
import { first } from 'rxjs/operators';
import { Console } from 'console';
import {InputSwitchModule} from 'primeng/inputswitch';
import { OrderList } from 'primeng/orderlist';
import { ConfirmationService } from 'primeng/api';
import { MessageService } from 'primeng/api';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-admin-flow',
  templateUrl: './admin-flow.component.html',
  styleUrls: ['./admin-flow.component.scss'],
  providers: [MessageService,ConfirmationService],
})


export class AdminFlowComponent implements OnInit {

  totalRecords: number = 0;
  listTable: any[] = [];
  selectedObj: any;
  totalRegistros: number=0;
  blocked: boolean;
  viewDialog: boolean = false;
  esRegistro: boolean = false;
  isEdit : boolean;
  registro : any;
  listTipoDoc: any[];
  documentosAprobados: any[];
  listProcesos: any[];
  listProcesosTmp: any[];
  listTipoDocTmp: any[];
  selectedTipDoc : any;
  selectedDocApr : any;
  document : any;

  checkedAuth: boolean = true;
  prueba: boolean = true;
  selectedTipoAuth : any;
  SelectedUser: any;
  SelectedresponsableDe: any;
  listFlow: any[];
  disableAddBtn: boolean;
  SelectedFlujo: any;
  listTipoAuth: any[];
  listResponsable:any[];
  listUsers:any[];
  currentUser: any;
  submitted: boolean;
  id_flujo_cab: string;
  docDialog: boolean;
  selectedPermiso:string ="1";
  selectedActivo:string ="S";

  perm1: string = "";
  perm2: string = "";

  @ViewChild('orderlist', {static: false}) orderList: OrderList;

  constructor(
    public service:ListDocsService ,
    private datePipe: DatePipe,
    private renderer:Renderer2,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    private authenticationService:AuthenticationService,
    private router: Router
  ) {}

  ngOnInit() {
    this.listarProcesos('etene');
    this.listarTipoDocumento();
    this.initList();
    this.document={};
    this.disableAddBtn = false;
    this.checkedAuth = true;
    this.listFlow=[];

    this.listTipoAuth = [
      {label: 'JERARQUICO', value : '1'},
      {label: 'NO JERARQUICO', value : '2'}
    ];

    this.listResponsable= [
      {label: 'Certificación', value: 'Certificación'},
      {label: 'Elaboración', value: 'Elaboración'},
      {label: 'Revisión', value: 'Revisión'},      
      {label: 'Aprobación', value: 'Aprobación'},
    ];

    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];

    this.selectedTipDoc=[];
  }

  initList(){
    this.selectedObj = null;
    this.listTable = null;
    this.getFlujos();
    this.selectedPermiso="1";
  }

  getFlujos(){
    this.blocked = true;
    this.listTable = null;
    this.service.getFlujosCreados(this.selectedActivo)
                        //.pipe(first())
                        .subscribe(
                            data => {                            
                                this.listTable = data.data.items;
                                this.totalRegistros=this.listTable.length;
                                this.blocked = false;
                            },
                            error => {
                              this.listTable = [];
                              this.blocked = false;
                              console.log("ERROR: "+error);
                            });
  }

  openNew(registro : any) {
    this.isEdit = false;
    this.viewDialog = true;
    this.esRegistro=false;
    this.registro = {};
    this.document={};
    this.listFlow=[];
    this.selectedTipoAuth=null;
    this.selectedPermiso="1";
    //this.selectedTipDoc=null;    
  }

  hideDialog(){
    this.viewDialog=false;   
    this.initList();
  }

    //TIPO DE DOCUMENTOS
    async listarTipoDocumento() {
      //this.listProcesos = null;
      await this.service.listTypeDoc('N')
        .pipe(first())
        .subscribe(
          async data => {      
            this.listTipoDoc = data.data.items;
            this.selectedTipDoc=this.listTipoDoc[0].id;
            }
           
          ,
          error => {
            console.log("error MAO: " + error);
  
          });
    }

    async listarDocumentosAprobados() {
      //this.listProcesos = null;
      await this.service.listDocAprobados()
        .pipe(first())
        .subscribe(
           async data => {                  
            this.documentosAprobados = data.data.items;
            this.selectedDocApr=this.listTipoDoc[0].id;
            console.log("llega listar documentos aprobados", this.documentosAprobados);
            },                    
          error => {
            console.log("error Docum: " + error);
          });
    }

    async listarProcesos(user: string) {
      this.listProcesos = null;
      await this.service.getProcesos(user)
        .pipe(first())
        .subscribe(
          async data => {      
            this.listProcesos = data.data;
            }
          ,
          error => {
            console.log("error MAO: " + error);
          });
    }

    deleteFile(flow){
      console.log(flow);
      console.log("lista",this.listFlow);
      let index = this.listFlow.findIndex(f=>f.name == flow.name);
      this.listFlow.splice(index, 1);
      this.onReorder("");
    }

    onReorder(event){
      if (this.selectedTipDoc.exige_flujo == 'S'){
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

    addFlujo(){      
      this.listFlow= [...this.listFlow,{nivel: 1, name:this.SelectedUser.username ,rol: this.SelectedUser.rol, usuario_nivel: this.SelectedUser.username, responsable: this.SelectedresponsableDe, es_autor: 'N'}];
      this.onReorder("");
    }

    async onChangeTipoDoc(event) {

      this.document.id_tipo_Documento = this.selectedTipDoc.id;
  
      this.checkedAuth = true;
      this.SelectedFlujo = null;
      await this.getUserByUsername('');

      /*
      if(this.selectedTipDoc.exige_flujo=='S'){
        
        //MODIFICAR STYLE ORDERLIST 
        //this.renderer.removeStyle(this.orderList.el.nativeElement.children[0].children[0], 'display');
      }else{
        await this.getUserByUsername('');
        //MODIFICAR STYLE ORDERLIST 
        //this.renderer.removeClass(this.orderList.el.nativeElement.children[0].children[0], 'p-orderlist-controls');
        //this.renderer.setStyle(this.orderList.el.nativeElement.children[0].children[0], 'display','none');
      }*/
    }

    onChangeDocAprobado(event) {
      this.document.id_tipo_Documento = this.selectedDocApr.ID_TIPO_DOCUMENTO;  
      this.document.id_documento = this.selectedDocApr.ID_DOCUMENTO;        
    }

    onClickDoc(event) {
      this.esRegistro=false;      
      this.document.Destino_Flujo = "D";
    }

    async onClickReg(event) {
      this.esRegistro=true;
      this.document.Destino_Flujo = "R";
      this.listarDocumentosAprobados();
      await this.getUserByUsername('');
    }

    async onClickAct(event) {
      this.listTable=[];
      this.selectedActivo="S";
      this.service.getFlujosCreados(this.selectedActivo)
                        //.pipe(first())
                        .subscribe(
                            data => {                              
                                this.listTable = data.data.items;
                                this.totalRegistros=this.listTable.length;
                                this.blocked = false;
                            },
                            error => {
                              this.listTable = [];
                              this.blocked = false;
                              console.log("ERROR: "+error);
                            });
    }

    async onClickInact(event) {
      this.listTable=[];
      this.selectedActivo="N";
      this.service.getFlujosCreados(this.selectedActivo)
                        //.pipe(first())
                        .subscribe(
                            data => {                              
                                this.listTable = data.data.items;
                                this.totalRegistros=this.listTable.length;
                                this.blocked = false;
                            },
                            error => {
                              this.listTable = [];
                              this.blocked = false;
                              console.log("ERROR: "+error);
                            });
    }


    async getUserByUsername(username) {
      this.listUsers = [];
      await this.service.getUserByUsername(username)
      .then(
        data => {  
          this.listUsers = data.data;
        },
        error =>{
          console.log(error);
        });
    }


     async save() {

      if (!this.isEdit ){
        if(!this.selectedTipDoc || !this.selectedTipoAuth || !this.SelectedUser)
        {
          this.messageService.add({severity:'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000});
          return;
        }
      }
      else
      {
        if(!this.selectedTipDoc || !this.selectedTipoAuth )
        {
          this.messageService.add({severity:'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000});
          return;
        }
      }

          this.document.tipo_flujo = this.selectedTipoAuth;
          this.document.usuario_creacion=this.currentUser.username;
          this.document.fecha_creación= new Date();
          this.document.estado = 'A';
          this.document.fdesde = new Date();
          this.document.fhasta = new Date('2999-12-31T00:00:00');
          this.document.global = 'N';
          this.document.flujos = this.listFlow;
          this.document.Destino_Flujo=this.selectedPermiso.toString() ==  "1" ? "D" : "R";   

          
          //this.document.idDocumento = this.selectedTipDoc.id; ////se setea el momento de seleccionar el documento 

          console.log(JSON.stringify(this.document));     
      
        this.confirmationService.confirm({
          message: '¿Esta seguro de realizar esta acción?',
          header: 'Confirmación',
          icon: 'pi pi-exclamation',
          accept: () => {
            this.blocked = true;        
            this.service.saveFlujo(this.document, this.isEdit ? 'S' : 'N')
              .pipe(first())
              .subscribe(
                data => {
                  if (data != "" || data != undefined) {
                    this.blocked = false;
                    this.viewDialog = false;
                    this.messageService.add({severity:'success', summary: 'Ok', detail: data.mensaje, life: 5000});
                    this.initList();
  
                  } else {
                    this.messageService.add({ severity: 'warn', summary: 'Información', detail: data.responseMessage, life: 6000 });
                  }
                },
                error => {
                  this.blocked = false;
                  console.log("ERROR: " + error);
                  Swal.fire({
                    icon: 'warning',
                    text: (error != null ? error : 'HA OCURRIDO UN ERROR'),
                    timer: 4000
                  });
                });
          }
        });      
    }

    deleteRegistro(registro : any){      
      this.confirmationService.confirm({
        message: this.selectedActivo == "N" ? 'Esta seguro de Activar el Flujo?' : 'Esta seguro de Desactivar el Flujo?' ,
        header: 'Confirmación',
        icon: 'pi-unlock',
        accept: () => {
          this.service.deleteFlujo(registro,'N')
          .pipe(first())
          .subscribe(
              data => {   
                console.log(data.mensaje);
                this.blocked = false;
                this.viewDialog = false;
                this.messageService.add({severity:'success', summary: 'Ok', detail: data.mensaje, life: 5000}) ;
                this.initList();
              },
              error => {
                console.log("entra al error");
                this.blocked = false;
                this.messageService.add({severity:'error', summary: 'Error', detail: `${error}. Error al borrar el flujo. `, life: 5000});
                //console.log("error: ",error);
                this.viewDialog = false;
              });
        }
      });
    }

    openEdit(registro : any) 
    {
      this.listFlow = [];     
      this.isEdit = true;
      this.viewDialog = true;
      this.registro = registro;
      this.listarDocumentosAprobados(); 
      this.getUserByUsername('');
      this.service.listarFlujo(registro.ID_FLUJO_CAB)
          .pipe(first())          
          .subscribe(
                data => {   
                this.blocked = false;                  
                this.selectedTipDoc=this.listTipoDoc.filter(x=> x.id==data.data.items.id_tipo_Documento.toString())[0];
                this.document.id_tipo_Documento = this.selectedTipDoc.id;                
                this.selectedTipoAuth=data.data.items.tipo_flujo.toString();     
                this.document=data.data.items; 
                this.listFlow=data.data.items.flujos;     
                this.selectedPermiso=data.data.items.Destino_Flujo.toString() ==  "D" ? "1" : "2";   
                this.esRegistro = this.selectedPermiso == "1" ? false : true; 
                if(this.esRegistro )
                {                              
                  this.selectedDocApr = (this.documentosAprobados.filter(x=>x.ID_DOCUMENTO == registro.ID_DOCUMENTO))[0];
                }
              },
              error => {
                console.log("entra al error");
                this.blocked = false;
                this.messageService.add({severity:'error', summary: 'Error', detail: `${error}. Error al recuperar el flujo. `, life: 5000});
                //console.log("error: ",error);
                this.viewDialog = false;
              });  
    }
}
