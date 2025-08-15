import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ConfirmationService, MessageService } from 'primeng/api';
import { first } from 'rxjs/operators';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { ListDocsService } from '../../servicios/list-docs.service';

@Component({
  selector: 'app-admin-cargo',
  templateUrl: './admin-cargo.component.html',
  styleUrls: ['./admin-cargo.component.scss']
})
export class AdminCargoComponent implements OnInit {

  nameTable: string = 'Cargos';

  listTable: any = []; // LISTA DE TODOS LOS CARGOS
  listPermisos: any = []; // LISTA DE TODOS LOS PERMISOS
  listPermisoCargo: any = []; // LISTA DE PERMISOS ASIGNADOS A UN CARGO
  listSelectedPermisos: any = []; //LISTA DE LOS PERMISOS SELECCIONADOS EN EL PickList
  listEditPermiso: any = []; // LISTA DE PERMISOS PARA EDITAR
  
  selectedObj: any;
  registro : any;
  registroPermisoCargo : any;
  currentUser: any;

  totalRecords: number = 0;
  first: number = 0;
  last: number = 0;

  viewDialog: boolean = false;
  viewDialogPermisos: boolean = false;
  isEdit : boolean;
  blocked: boolean;
  hideTxtIdCargo : boolean;
  loading: boolean;
  
  form1: FormGroup;

  constructor(private messageService: MessageService, 
    private confirmationService : ConfirmationService,
    private _formBuilder: FormBuilder,
    public service:ListDocsService,
    private authenticationService: AuthenticationService) { }

  ngOnInit(): void {
    this.loading = true;
    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
    this.hideTxtIdCargo = false;
    this.registro = {};
    this.registroPermisoCargo = {};
    this.initForms();
    this.initList();
  }

  initForms(){
    this.form1 = this._formBuilder.group({
      id: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(5)]],
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(150)]]
    });
  }

  initList(){
    this.selectedObj = null;
    this.listTable = null;
    this.listPermisos = null;
    this.listPermisoCargo = null;
    this.listSelectedPermisos = [];
    this.listEditPermiso = null;
    this.getCargos();
    this.getPermisos();
    this.hideTxtIdCargo = false;
  }

  openNew() {
    this.initForms();
    this.registro = {};
    this.isEdit = false;
    this.viewDialog = true;  
    this.hideTxtIdCargo = false;
  }

  openEdit(registro : any) {
    this.isEdit = true;
    this.viewDialog = true;
    this.registro = registro;
    this.hideTxtIdCargo = true;

    this.form1.get('id').setValue(registro.id_cargo);
    this.form1.get('name').setValue(registro.nombre);
  }

  openPermisos(registro : any) {
    this.listSelectedPermisos = [];
    this.listEditPermiso = [];
    this.registroPermisoCargo = {};
    this.registroPermisoCargo.id_cargo = registro.id_cargo;
    this.getPermisoCargo(registro.id_cargo);
    this.viewDialogPermisos = true;
  }

  deleteRegistro(registro : any){
    registro.usuario_creacion = this.currentUser.username;
    //console.log("Eliminar: ", registro);
    this.confirmationService.confirm({
      message: 'Esta seguro de Eliminar el Cargo?',
      header: 'Confirmación',
      icon: 'pi-unlock',
      accept: () => {
        this.service.deleteCargo(registro)
        .subscribe(
            data => {           
              this.blocked = false;
              //console.log(data);
              this.viewDialog = false;
              this.messageService.add({severity:'success', summary: 'Ok', detail: data.mensaje, life: 5000}) ;
              this.initList();
            },
            error => {
              this.blocked = false;
              this.messageService.add({severity:'error', summary: 'Error', detail: `${error}. Verifique que no este asignado a un usuario. `, life: 5000});
              console.log("error: ",error);
              this.viewDialog = false;
            });
      }
    });
  }

  getCargos(){
    this.blocked = true;
    this.listTable = null;
    this.service.listCargos()
      .pipe(first())
      .subscribe(
          data => {
              //console.log(data);
              this.listTable = data.data;
              this.blocked = false;
              this.loading=false;
          },
          error => {
            this.listTable = [];
            this.blocked = false;
            this.loading=false;
            console.log("ERROOOOOOORRRRRRR: "+error);
          });
  }

  getPermisos(){
    this.blocked = true;
    this.listPermisos = null;
    this.service.listPermisos()
      .pipe(first())
      .subscribe(
          data => {
              //console.log(JSON.stringify(data.data.items));
              this.listPermisos = data.data.items;
              this.blocked = false;
          },
          error => {
            this.listPermisos = [];
            this.blocked = false;
            console.log("ERROOOOOOORRRRRRR: "+error);
          });
  }

  getPermisoCargo(id_cargo: string){
    this.blocked = true;
    this.listPermisoCargo = null;
    this.service.listPermisosCargo(id_cargo)
      .pipe(first())
      .subscribe(
        data => {
          this.listPermisoCargo = data.data;
          for (let permiso of this.listPermisoCargo) {
            this.listSelectedPermisos.push(permiso);
            this.listPermisos = this.listPermisos.filter(val => val.id != permiso.id);
          }
          this.blocked = false;
        },
        error => {
          this.listPermisoCargo = [];
          this.blocked = false;
          console.log("ERROOOOOOORRRR: ", error);
        });
  }

  save() {

    this.form1.get('id').setValue(this.form1.get('id').value.trim());
    this.form1.get('name').setValue(this.form1.get('name').value.trim());
    
    if(this.form1.invalid){
      this.viewDialog=false;
      this.messageService.add({severity:'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000});
      this.viewDialog=true;
    }
    else{
      //this.blocked = true;
      this.registro.usuario_creacion = this.currentUser.username;
      this.registro.id_cargo = this.form1.get('id').value.toUpperCase();
      this.registro.nombre = this.form1.get('name').value.toUpperCase();

      if(this.isEdit){
        this.service.editCargo(this.registro)
        .subscribe(
            data => {           
              this.blocked = false;
              //console.log(data);
              this.viewDialog = false;
              this.messageService.add({severity:'success', summary: 'Ok', detail: data.mensaje, life: 5000});
              this.initList();
            },
            error => {
              this.blocked = false;
              console.log("error: ",error);
              this.viewDialog = false;
            });
        //console.log("Editar: ", this.registro);
        
      }else{
        //console.log("Nuevo: ", JSON.stringify(this.registro));
        
        this.service.saveCargo(this.registro)
        .subscribe(
            data => {
              this.blocked = false;
              //console.log(data);
              this.viewDialog = false;
              this.messageService.add({severity:'success', summary: 'Ok', detail: data.mensaje, life: 5000});
              this.initList();
            },
            error => {
              this.blocked = false;
              this.messageService.add({severity:'error', summary: 'Error', detail: error, life: 5000});
              console.log("error: ",error);
              this.viewDialog = false;
            });
      }
    }
  }

  savePermisos(){
    this.blocked = true;
    this.registroPermisoCargo.usuario_creacion = this.currentUser.username;

    if (JSON.stringify(this.listPermisoCargo) === JSON.stringify(this.listSelectedPermisos)) {
      this.listEditPermiso = [];
    } else {

      //PERMISOS A INSERTAR
      for (let seleccionado of this.listSelectedPermisos) {
        var i = this.listPermisoCargo.indexOf(seleccionado);
        if (i === -1) {
          seleccionado.accion = 1; // PERMISOS QUE SE DEBEN INSERTAR EN LA T_PERMISO_CARGO
          this.listEditPermiso.push(seleccionado);
        }
      }

      //PERMISOS A ELIMINAR
      for (let original of this.listPermisoCargo) {
        var i =this.listSelectedPermisos.indexOf(original);
        if (i === -1) {
          original.accion = 2;// PERMISOS QUE SE DEBEN ELIMINAR DE LA T_PERMISO_CARGO
          this.listEditPermiso.push(original);
        }
      }
    }

    this.registroPermisoCargo.permisos = this.listEditPermiso;

    console.log(this.registroPermisoCargo);

    this.service.editPermisoCargo(this.registroPermisoCargo)
      .subscribe(
        data => {
          this.blocked = false;
          this.viewDialogPermisos = false;
          this.messageService.add({severity:'success', summary: 'Ok', detail: data.mensaje, life: 5000});
          this.initList();
        }, 
        error => {
          this.blocked = false;
          this.messageService.add({severity:'success', summary: 'Ok', detail: `Error al editar los permisos`, life: 5000});
          console.log("error: ", error);
          this.viewDialogPermisos = false;
        }
    );
    
  }

  hideDialog(){
    this.viewDialog=false;   
    this.initList();
  }

  hideDialogPermisos(){
    this.viewDialogPermisos=false;   
    this.initList();
  }

  public checkError = (controlName: string, errorName: string) => {
    return this.form1.controls[controlName].hasError(errorName);
  }
}
