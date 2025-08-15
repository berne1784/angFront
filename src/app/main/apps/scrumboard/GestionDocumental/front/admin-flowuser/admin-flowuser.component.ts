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
  selector: 'app-admin-flowuser',
  templateUrl: './admin-flowuser.component.html',
  styleUrls: ['./admin-flowuser.component.scss']
})
export class AdminFlowuserComponent implements OnInit {

  totalRecords: number = 0;
  listTable: any[] = [];
  selectedObj: any;
  totalRegistros: number=0;
  blocked: boolean;
  viewDialog: boolean = false;
  isEdit : boolean;
  registro : any;
  listProcesos: any[];
  listProcesosTmp: any[];
  selectedTipDoc : any;
  document : any;
  listUsers: any[];
  SelectedUser: any;
  SelectedProceso: any;
  currentUser: any;
  listUsersFlow : any[];
  listUserProc : any[];
  selectedActivo:string ="S";

  constructor(
    public service:ListDocsService ,
    private datePipe: DatePipe,
    private renderer:Renderer2,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    private authenticationService:AuthenticationService,
    private router: Router
  ) { }

  async ngOnInit() {
    this.initList();
    this.listUsers=[];
    this.listUsersFlow=[];
    this.SelectedProceso=undefined;
    await this.getUserByUsername('');
    await this.listarProcesos('etene');
    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
  }

  initList(){
    this.selectedObj = null;
    this.listTable = null;
    this.getFlujos();
  }

  hideDialog(){
    this.viewDialog=false;   
    this.initList();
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

  openEdit(registro : any) 
    {
      this.document=registro;    
      this.isEdit = true;
      this.viewDialog = true;
      this.registro = registro;
      
      this.service.listarFlujo(registro.ID_FLUJO_CAB)          
          .subscribe(
              data => {   
                this.blocked = false; 
                this.document=data.data.items;       
              },
              error => {
                this.blocked = false;
                this.messageService.add({severity:'error', summary: 'Error', detail: `${error}. Error al recuperar el flujo. `, life: 5000});
                //console.log("error: ",error);
                this.viewDialog = false;
              });

      this.getUsuariosFlujo(registro.ID_FLUJO_CAB);
    }

    addUsuario()
    {   
      if(this.SelectedUser != undefined && !this.SelectedUser.id_autor)
      {
        console.log(this.SelectedUser)   ;
        this.listUsersFlow= [...this.listUsersFlow,{id_Autor : this.SelectedUser.id_autor, id_usuario : this.SelectedUser.username, name:this.SelectedUser.name,descripcion: this.document.DESCRIPCION, id_flujo_cab: this.document.idCabecera , usuario_creacion : this.currentUser.username}];
        console.log(this.listUsersFlow);
        this.SelectedUser=undefined;
      }
      else
      {
        Swal.fire({
          icon: 'warning',
          text: ('Debe escoger un Usuario'),
          timer: 4000
        });
      }
    }

    addUsuariosProceso()
    { 
      if(this.SelectedProceso)
      {
        var conteoUsuarios =0;
        this.blocked=true;
        this.service.getUsuariosProceso(this.SelectedProceso.id)
                        //.pipe(first())
                        .subscribe(
                            data => {                              
                                this.listUserProc = data.data.items;
                                console.log('data de usuarios',data.data.items);
                                conteoUsuarios = this.listUserProc.length;  
                                this.blocked = false;
                                this.confirmationService.confirm({
                                  message: '¿Esta seguro que desea agregar ' + conteoUsuarios + ' usuarios?',
                                  header: 'Confirmación',
                                  icon: 'pi pi-exclamation',
                                  accept: () => {
                                    this.blocked = true;   

                                    this.listUserProc.forEach( (element) => {
                                      this.listUsersFlow= [...this.listUsersFlow,{id_Autor : element.USUARIO, id_usuario : element.USUARIO, name : element.NOMBRES, descripcion: "", id_flujo_cab: this.document.idCabecera , usuario_creacion : this.currentUser.username}];
                                    });                                    
                                    this.blocked = false;  
                                  }
                                }); 
                            },
                            error => {
                              this.listUserProc = [];
                              this.blocked = false;
                              Swal.fire({
                                icon: 'warning',
                                text: ('Error: ' || error),
                                timer: 4000
                              });
                            });       
      }   
      else
      {
        Swal.fire({
          icon: 'warning',
          text: ('Debe escoger un Proceso'),
          timer: 4000
        });
      }                  
    }

    delUsuariosProceso()
    { 
      if(this.SelectedProceso)
      {
        this.confirmationService.confirm({
          message: '¿Esta seguro que desea eliminar los usuarios del proceso '+ this.SelectedProceso.name +'?',
          header: 'Confirmación',
          icon: 'pi pi-exclamation',
          accept: async () => {
            this.blocked = true;   
            this.service.delUsuariosProceso(this.SelectedProceso.id)
                        //.pipe(first())
                        .subscribe(
                            data => { 
                              console.log('llega',data);                             
                                this.blocked = false;     
                                this.messageService.add({ severity: 'success', summary: 'Ok', detail: data.mensaje, life: 4000 });    
                                this.getUsuariosFlujo(this.registro.ID_FLUJO_CAB);               
                            },
                            error => {
                              this.blocked = false;
                              Swal.fire({
                                icon: 'warning',
                                text: ('Error: ' || error),
                                timer: 4000
                              });
                            });                      
            this.blocked = false; 
            
          }
        }); 
        
      }   
      else
      {
        Swal.fire({
          icon: 'warning',
          text: ('Debe escoger un Proceso'),
          timer: 4000
        });
      }                  
    }

    delFlujoUsuario(flujoUsuario: any)
    { 
      if(this.registro)
      {
        console.log("Registro",this.registro);
        this.confirmationService.confirm({
          message: '¿Esta seguro que desea eliminar los usuarios del flujo '+ this.registro.name +'?',
          header: 'Confirmación',
          icon: 'pi pi-exclamation',
          accept: async () => {
            this.blocked = true;   
            //console.log("FlujoUsuario",flujoUsuario);
            this.service.delFlujoUsuario(flujoUsuario)
                        //.pipe(first())
                        .subscribe(
                            data => { 
                              console.log('llega',data);                             
                                this.blocked = false;     
                                this.messageService.add({ severity: 'success', summary: 'Ok', detail: data.mensaje, life: 4000 });    
                                this.getUsuariosFlujo(this.registro.ID_FLUJO_CAB);               
                            },
                            error => {
                              this.blocked = false;
                              Swal.fire({
                                icon: 'warning',
                                text: ('Error: ' || error),
                                timer: 4000
                              });
                            });                      
            this.blocked = false; 
            
          }
        }); 
        
      }   
      else
      {
        Swal.fire({
          icon: 'warning',
          text: ('Debe escoger un Proceso'),
          timer: 4000
        });
      }                  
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
          this.listUsers=data.data;
        },
        error =>{
          console.log(error);
        });
    }

    async listarProcesos(user: string) 
    {
      this.listProcesos = null;
      await this.service.getProcesos(user)
        .pipe(first())
        .subscribe(
          async data => {      
            this.listProcesos = data.data;
            },
          error => {
            console.log("error Proc: " + error);
          });
    }

    async getUsuariosFlujo(idCabecera : string) {      
      this.listUsersFlow = [];
      await this.service.getUsuariosFlujo(idCabecera)
      .then(
        data => {  
          this.listUsersFlow=data.data.items;
        },
        error =>{
          console.log(error);
        });
    }

    async save() {       
        this.confirmationService.confirm({
          message: '¿Esta seguro de realizar esta acción?',
          header: 'Confirmación',
          icon: 'pi pi-exclamation',
          accept: () => {
            this.blocked = true;        
            this.service.saveUsuarioFlujo(this.listUsersFlow)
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

}
