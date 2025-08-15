import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ConfirmationService, MessageService } from 'primeng/api';
import { first } from 'rxjs/operators';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { ListDocsService } from '../../servicios/list-docs.service';

@Component({
  selector: 'app-admin-rol',
  templateUrl: './admin-rol.component.html',
  styleUrls: ['./admin-rol.component.scss']
})
export class AdminRolComponent implements OnInit {

  nameTable: string = 'Roles';
  id: string = "";
  name: string = "";
  description: string = "";
  id_menu_padre: string;
  rol_selected: string = "";

  listTable: any = []; // LISTA DE TODOS LOS ROLES
  listMenu: any = []; // LISTA DE TODOS LOS MENU
  listMenuRol: any = []; // LISTA DE MENUS ASIGNADOS A UN ROL
  listSelectedMenu: any = []; //LISTA DE LOS MENU SELECCIONADOS EN EL PickList
  listEditMenu: any = []; // LISTA DE MENU PARA EDITAR
  
  selectedObj: any;
  registro : any;
  registroMenuRol : any;
  currentUser: any;

  totalRecords: number = 0;
  first: number = 0;
  last: number = 0;

  viewDialog: boolean = false;
  viewDialogMenu: boolean = false;
  hideBtnSave: boolean = false;
  isEdit : boolean;
  blocked: boolean;
  hideTxtIdRol : boolean;
  loading: boolean;
  
  form1: FormGroup;

  constructor(private messageService: MessageService, 
    private confirmationService : ConfirmationService,
    private _formBuilder: FormBuilder,
    public service:ListDocsService,
    private authenticationService: AuthenticationService) { }

  ngOnInit(): void {
    this.id_menu_padre = 'GDC';
    this.loading = true;
    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
    this.hideTxtIdRol = false;
    this.registro = {};
    this.registroMenuRol = {};
    this.initForms();
    this.initList();
  }

  initForms(){
    this.form1 = this._formBuilder.group({
      id: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(5)]],
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(150)]],
      description: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(150)]],
    });
  }

  initList(){
    this.selectedObj = null;
    this.listTable = null;
    this.listMenu = null;
    this.listMenuRol = null;
    this.listSelectedMenu = [];
    this.listEditMenu = null;
    this.loading = true;
    this.getRoles();
    this.getMenu();
    this.hideTxtIdRol = false;
  }

  /*loadTable(event) {
    console.log('este es el evento:', event)
  }*/

  openNew() {
    this.initForms();
    this.registro = {};
    this.isEdit = false;
    this.viewDialog = true;  
    this.hideTxtIdRol = false;
  }

  openEdit(registro : any) {
    this.isEdit = true;
    this.viewDialog = true;
    this.registro = registro;
    this.hideTxtIdRol = true;

    this.form1.get('id').setValue(registro.id_rol);
    this.form1.get('name').setValue(registro.nombre);
    this.form1.get('description').setValue(registro.descripcion);
  }

  deleteRegistro(registro : any){
    registro.usuario_creacion = this.currentUser.username;
    
    //console.log("Eliminar: ", registro);
    this.confirmationService.confirm({
      message: 'Esta seguro de Eliminar el Rol?',
      header: 'Confirmación',
      icon: 'pi-unlock',
      accept: () => {
        this.service.deleteRole(registro)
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
              console.log("error: ",error);
              this.viewDialog = false;
            });
      }
    });
  }

  getRoles(){
    this.blocked = true;
    this.listTable = null;
    this.service.listRoles()
      .pipe(first())
      .subscribe(
          data => {
              //console.log(data);
              this.listTable = data.data.items;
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

  getMenu(){
    this.blocked = true;
    this.listMenu = null;
    this.service.listMenu(this.id_menu_padre)
      .pipe(first())
      .subscribe(
          data => {
              //console.log(data.data);
              this.listMenu = data.data;
              this.blocked = false;
          },
          error => {
            this.listMenu = [];
            this.blocked = false;
            console.log("ERROOOOOOORRRRRRR: "+error);
          });
  }

  getMenuRol(id_rol: string){
    this.blocked = true;
    this.listMenuRol = null;
    this.service.listMenuRol(id_rol, this.id_menu_padre)
      .pipe(first())
      .subscribe(
        data => {
          this.listMenuRol = data.data;
          for (let menu of this.listMenuRol) {
            this.listSelectedMenu.push(menu);
            this.listMenu = this.listMenu.filter(val => val.id_menu != menu.id_menu);
          }
          this.blocked = false;
        },
        error => {
          this.listMenuRol = [];
          this.blocked = false;
          console.log("ERROOOOOOORRRR: ", error);
        });
  }

  save() {

    this.form1.get('id').setValue(this.form1.get('id').value.trim());
    this.form1.get('name').setValue(this.form1.get('name').value.trim());
    this.form1.get('description').setValue(this.form1.get('description').value.trim());

    if(this.form1.invalid){
      this.viewDialog=false;
      this.messageService.add({severity:'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000});
      this.viewDialog=true;
    }
    else{
      this.blocked = true;
      this.registro.usuario_creacion = this.currentUser.username;
      this.registro.id_rol = this.form1.get('id').value;
      this.registro.nombre = this.form1.get('name').value;
      this.registro.descripcion = this.form1.get('description').value;

      if(this.isEdit){
        this.service.editRole(this.registro)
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
        //console.log("Nuevo: ", this.registro);
        
        this.service.saveRole(this.registro)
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

  hideDialog(){
    this.viewDialog=false;
    this.initList();
  }

  public checkError = (controlName: string, errorName: string) => {
    return this.form1.controls[controlName].hasError(errorName);
  }

  addMenu(rol: any){
    this.listSelectedMenu = [];
    this.listEditMenu = [];
    this.registroMenuRol = {};
    this.registroMenuRol.id_rol = rol.id_rol;
    this.getMenuRol(rol.id_rol);
    this.viewDialogMenu = true;
    this.rol_selected = rol.id_rol + '-' + rol.nombre;
  }

  saveMenu(){

    this.blocked = true;
    this.registroMenuRol.usuario_creacion = this.currentUser.username;

    if (JSON.stringify(this.listMenuRol) === JSON.stringify(this.listSelectedMenu)) {
      this.listEditMenu = [];
    } else {

      //MENUS A INSERTAR
      for (let seleccionado of this.listSelectedMenu) {
        var i = this.listMenuRol.indexOf(seleccionado);
        if (i === -1) {
          seleccionado.accion = 1; // MENUS QUE SE DEBEN INSERTAR EN LA T_ROL_MENU
          this.listEditMenu.push(seleccionado);
        }
      }

      //MENUS A ELIMINAR
      for (let original of this.listMenuRol) {
        var i = this.listSelectedMenu.indexOf(original);
        
        if (i === -1) {
          original.accion = 2; // MENUS QUE SE DEBEN ELIMINAR DE LA T_ROL_MENU 
          this.listEditMenu.push(original);
        } else {
          original.accion = 0; //MENUS QUE NO HAN CAMBIADO
          this.listEditMenu.push(original);
        }
      }
    }

    this.listSelectedMenu.forEach(function(elemento, indice) {
      elemento.orden = indice + 1;
    });

    for (let seleccionado of this.listSelectedMenu) {
      for (let editado of this.listEditMenu) {
        if (seleccionado.id_menu == editado.id_menu) {
          editado.orden = seleccionado.orden;
        }
      }
    }

    this.registroMenuRol.menus = this.listEditMenu;

    //console.log(this.registroMenuRol);

    this.service.editMenuRol(this.registroMenuRol)
      .subscribe(
        data => {
          this.blocked = false;
          this.viewDialogMenu = false;
          this.messageService.add({severity:'success', summary: 'Ok', detail: data.mensaje, life: 5000});
          this.initList();
        }, 
        error => {
          this.blocked = false;
          console.log("error: ", error);
          this.viewDialog = false;
        }
    );
  }

  hideDialogMenu(){
    this.viewDialogMenu=false;
    this.initList();
  }

  /*checkMenu(): boolean{
    var err = false;
    this.listSelectedMenu.length == 0 ? err=true : err=false;
    return err;
  }*/

}
