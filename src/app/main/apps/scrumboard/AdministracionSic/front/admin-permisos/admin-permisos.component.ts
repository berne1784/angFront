import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { first } from 'rxjs/operators';
import { ConfirmationService, MessageService } from 'primeng/api';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { AdminSicService } from '../../../AdministracionSic/services/admin-sic.service';
import {TreeTableModule} from 'primeng/treetable';
import {TreeNode} from 'primeng/api';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';

@Component({
  selector: 'app-admin-permisos',
  templateUrl: './admin-permisos.component.html',
  styleUrls: ['./admin-permisos.component.scss']
})
export class AdminPermisosComponent implements OnInit {

  nameTable: string = 'Users';

  listTable: any = []; //LISTA DE TODOS LOS USUARIOS

  cols: any[] = [];

  atributosNode: TreeNode[] = [];
  listAtributosAll: any = [];
  
  listEstados: any = [];
  listAtributos: any = []; // LISTA DE TODOS LOS ROLES
  listAtributosOriginal: any = []; // LISTA DE TODOS LOS ROLES
  listAtributosUsuario: any = []; // LISTA DE ROLES ASIGNADOS A UN CARGO
  listSelectedAtributos: any = []; //LISTA DE LOS ROLES SELECCIONADOS EN EL PickList
  listEditAtributos: any = []; // LISTA DE ROLES PARA EDITAR

  listCargos: any = []; // LISTA DE TODOS LOS CARGOS
  listUsuarioCargo: any[]; // LISTA DE LOS CARGOS ASIGNADOS A UN USUARIO
  listSelectedCargos: any = []; //LISTA DE LOS CARGOS SELECCIONADOS EN EL PickLis
  listEditCargos: any = []; // LISTA DE ROLES PARA EDITAR

  

  selectedObj: any;
  selectedEstado: any;
  registro : any;
  registro_atrib: any;
  registro_menu_atrib: any;
  registroPermisoCargo : any;
  registroAtributoCargo : any;
  currentUser: any;

  totalRecords: number = 0;
  first: number = 0;
  last: number = 0;

  selectedPermiso: string = "1";


  perm1: string = "";
  perm2: string = "";
  perm3: string = "";
  perm4: string = "";

  id: string;
  nombre: string;
  id_menu: string;
  menu: string;

  viewDialog: boolean = false;
  viewDialogPermisos: boolean = false;
  viewDialogAtributos: boolean = false;
  isEdit : boolean;
  blocked: boolean;
  hideTxtIdCargo : boolean;
  loading: boolean;
  loadingMenus: boolean;
  disableEstadoDropdown: boolean;

 
  form1: FormGroup;

  constructor(private messageService: MessageService, 
    private confirmationService : ConfirmationService,
    public service:AdminSicService,
    private _formBuilder: FormBuilder,
    private authenticationService: AuthenticationService) { }
  
    ngOnInit() {
      this.selectedObj = null;
      this.listTable = null;
      this.disableEstadoDropdown = false;
      this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
      this.getEstados();
      this.getUsuarios();
      this.getCargos();
      this.getAtributos();
      this.initForms();
    }

    initForms() {
      this.form1 = this._formBuilder.group({
        id: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
        name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(150)]],
        perm1: ['',[]],
        perm2: ['',[]],
        perm3: ['',[]],
        perm4: ['',[]],
        estado: ['', [Validators.required]],
      });
    }
  
    getEstados(){
      this.blocked = true;
      this.listEstados = [{"id_estado":"1","nombre":"ACTIVO"},{"id_estado":"0","nombre":"INACTIVO"}];
      this.blocked = false;
    }

  getOpcionesMenu(id_cargo){
    //this.blocked = true;
    this.listAtributosAll = null;
    this.service.listOpcionesMenu(id_cargo)
      .pipe(first())
      .subscribe(
          data => {
              //console.log(JSON.stringify(data.data.items));
              this.atributosNode = [];
              this.listAtributosAll = data.data;
              this.atributosNode = <TreeNode[]>this.listAtributosAll;
              //console.log(this.listAtributos);
              //console.log(this.atributosNode);
              //this.blocked = false;
          },
          error => {
            this.listAtributosAll = [];
            //this.blocked = false;
            console.log("ERROOOOOOORRRRRRR: "+error);
          });
  }

  getOpcionesMenuUsuario(id_usuario){
    this.blocked = true;
    this.listAtributosAll = [];
    this.service.listOpcionesMenuUsuario(id_usuario)
      .pipe(first())
      .subscribe(
          data => {
              //console.log(JSON.stringify(data.data.items));
              this.atributosNode = [];
              this.listAtributosAll = data.data;
              this.atributosNode = <TreeNode[]>this.listAtributosAll;
              //console.log(this.listAtributos);
              //console.log(this.atributosNode);
              //Atributos asociados al cargo y al menu
              this.loadingMenus = true;
              if (this.atributosNode){
                for (let menu of this.atributosNode) {
                  //Atributos asociados al usuario y al menu
                  var dataAux3 = this.getAtributosUsuarioMenu(menu.data,id_usuario);
                  //console.log("Atributos: " + dataAux3);
                  if (dataAux3){
                    menu['atributosUsuario'] = dataAux3;
                  }
                  //Obtiene del submenu
                  for (let submenu of menu.children) {
                    //Atributos asociados al usuario y al menu
                    var dataAux4 = this.getAtributosUsuarioMenu(submenu.data,id_usuario);
                    //console.log("Atributos: " + dataAux3);
                    if (dataAux4){
                      submenu['atributosUsuario'] = dataAux4;
                    }
                  }
                }
              }
              this.loadingMenus = false;
              this.blocked = false;
          },
          error => {
            this.listAtributosAll = [];
            this.blocked = false;
            this.loadingMenus = false;
            console.log("ERROOOOOOORRRRRRR: "+error);
          });
  }

  listarUsuarioCargos(id_usuario: string) {
    this.listSelectedCargos = [];
    this.service.listUsuarioCargo(id_usuario)
      .pipe(first())
      .subscribe(
        data => {
          this.blocked = false;
          var lista = [];
          for (let cargo of data.data) {
            lista.push({ cargo: (cargo.nombre), id_cargo: cargo.id_cargo });
          }
          //var lista = Object.assign([],data.data);
          //console.log(lista);
          this.listSelectedCargos = lista;
        },
        error => {
          this.blocked = false;
          console.log('error listUsuarioCargo ', error);
        });
  }

  getUsuarios() {
    this.listTable = null;
    //this.blocked = true;
    this.service.listUsuariosCargo()
      .pipe(first())
      .subscribe(
        data => {
          //console.log("USUARIOS: ", data.data);
          this.listTable = data.data;
          this.loading = false;
          this.openEditMenu(this.listTable[0]);
        },
        error => {
          this.listTable = [];
          //this.blocked = false;
          this.loading = false;
          console.log("ERROOOOOOORRRRRRR: " + error);
        });
  }

  getCargos() {
    //this.blocked = true;
    this.listCargos = [];
    this.listSelectedCargos = [];
    this.service.listCargos()
      .pipe(first())
      .subscribe(data => {
          for (let cargo of data.data) {
            var registro_cargo = {};
            registro_cargo['id_cargo'] = cargo.id_cargo;
            registro_cargo['cargo'] = cargo.nombre;
            this.listCargos.push(registro_cargo);
          }
          //console.log('Datos de cargos: ', this.listCargos);
      },
      error => {
        this.listCargos = [];
        console.log("ERROOOOOOORRRRRRR: " + error);
      });
  }

  getAtributos() {
    this.blocked = true;
    this.listAtributos = [];
    this.service.listAtributosByType('USU')
      .pipe(first())
      .subscribe(
        data => {
          var registro_atrib: any;
          for (let atrib of data.data.items) {
            registro_atrib = {};
            registro_atrib.id_atributo = atrib.id_atributo;
            registro_atrib.atributo = atrib.atributo;
            this.listAtributos.push(registro_atrib);
            this.blocked = false;
          }
          this.listAtributosOriginal = Object.assign([],this.listAtributos);
        },
        error => {
          this.listAtributos = [];
          this.blocked = false;
          console.log("ERROOOOOOORRRRRRR: " + error);
        });
  }

  checkCargos(): boolean {
    var err = false;
    this.listSelectedCargos.length == 0 ? err = true : err = false;
    return err;
  }

  hideDialog(){
    this.viewDialog=false;
  }

  hideDialogAtributos(){
    this.viewDialogAtributos=false;   
    //this.initList();
  }

  // Make the PickList not multiple
  onMoveElementSelect(event): void {
    if (this.listSelectedCargos){
      this.listSelectedCargos.splice(0,this.listSelectedCargos.length - 1)
    }
    //this.getCargos();
    for (let itemCargo of this.listSelectedCargos) {
      //console.log('Cargo: ', itemCargo);
      this.listCargos = this.listCargos.filter(val => val.id_cargo !== itemCargo.id_cargo);
    }
  }

  // Make the PickList not multiple
  onMoveAllElementsSelect(event): void {
    this.listCargos = this.listSelectedCargos.splice(0,this.listSelectedCargos.length);
  }

  openAtributos(registro_menu : any) {
    //Cargar los cargos seleccionados anteriormente
    this.listSelectedAtributos = [];
    console.log(registro_menu);
    this.id_menu = registro_menu.id_menu;
    this.menu = registro_menu.nombre;
    this.listAtributos = Object.assign([],this.listAtributosOriginal);
    //Carga los atributos ya agregados
    this.listSelectedAtributos = registro_menu.atributosUsuario;
    this.listAtributosUsuario = Object.assign([],this.listSelectedAtributos);
    for(let atrib of this.listSelectedAtributos){
      this.listAtributos = this.listAtributos.filter(x=> x.id_atributo!== atrib.id_atributo);
    }
    this.registro_atrib = { 'id_usuario':this.id, 'id_menu':registro_menu.id_menu,  'atributosUsuario': registro_menu.atributosUsuario, 'usuario_creacion' :  this.currentUser.username};
    //this.getAtributosUsuarioMenu(this.registro_atrib,this.id);
    this.viewDialogAtributos = true;
  }

  openEditMenu(registro: any) {
    this.listSelectedAtributos = [];
    this.listEditAtributos = [];
    //this.isEdit = true;
    console.log("registro", registro);
    this.id = registro.id_usuario;
    this.nombre = registro.nombre;
    this.getOpcionesMenuUsuario(registro.id_usuario);
    //console.log("id_usuario", registro.id_usuario);
  }

  getAtributosUsuario(id_usuario: string){
    this.blocked = true;
    this.service.listAtributosUsuario(id_usuario)
      .pipe(first())
      .subscribe(
        data => {
          //console.log(data.data);
          this.listAtributosUsuario = data.data;
          for (let atrib of this.listAtributosUsuario) {
            this.listSelectedAtributos.push(atrib);
            this.listAtributos = this.listAtributos.filter(val => val.id_atributo != atrib.id_atributo);
          }
          this.blocked = false;
        },
        error => {
          this.listAtributosUsuario = [];
          this.blocked = false;
          console.log("ERROOOOOOORRRR: ", error);
        });
  }

  getAtributosUsuarioMenu(registro_menu: any, id_usuario: string){
    var dataAux1: any [] = [];
    this.blocked = true;
    
    this.service.listAtributosUsuarioMenu(registro_menu.id_menu,id_usuario)
      .pipe(first())
      .subscribe(
        data => {
          //console.log(data.data);
          dataAux1 = data.data;
          if (dataAux1){
            registro_menu["atributosUsuario"] = dataAux1;
          }
          //this.listAtributosUsuario = dataAux1;
          this.blocked = false;
        },
        error => {
          this.listAtributosUsuario = [];
          this.blocked = false;
          console.log("ERROOOOOOORRRR: ", error);
        });
    return dataAux1;
  }

  saveAtributos(){
    //console.log(this.listAtributosUsuario);
    //console.log(this.listSelectedAtributos);
    if (JSON.stringify(this.listAtributosUsuario) === JSON.stringify(this.listSelectedAtributos)) {
      this.listEditAtributos = [];
    }else{
      this.listEditAtributos = [];
      // CARGOS A INSERTAR
      for (let seleccionado of this.listSelectedAtributos) {
        //console.log(seleccionado);
        var i = this.listAtributosUsuario.indexOf(seleccionado);
        if (i === -1) {
          seleccionado.accion = 1; // CARGOS QUE SE DEBEN INSERTAR EN LA T_CARGO_ATRIBUTO
          this.listEditAtributos.push(seleccionado);
        }
      }

      // CARGOS A ELIMINAR
      //console.log(JSON.stringify(this.listAtributosUsuario));
      for (let original of this.listAtributosUsuario) {
        console.log(original);
        var i = this.listSelectedAtributos.indexOf(original);
        if (i === -1) {
          original.accion = 2;// CARGOS QUE SE DEBEN ELIMINAR DE LA T_CARGO_ATRIBUTO
          this.listEditAtributos.push(original);
        }
      }
    }

    this.registro_atrib["id_usuario"] = this.id;
    this.registro_atrib["id_menu"] = this.id_menu;
    this.registro_atrib.usuario_creacion = this.currentUser.username;
    this.registro_atrib.atributos = this.listEditAtributos;

    this.service.editUsuarioAtributosMenu(this.registro_atrib)
      .subscribe(
        data => {
          this.blocked = false;
          //console.log(data);
          this.messageService.add({ severity: 'success', summary: 'Ok', detail: data.mensaje, life: 5000 });
          this.viewDialogAtributos = false;
          //this.initList();
        },
        error => {
          this.blocked = false;
          console.log("error: ", error);
          this.viewDialogAtributos = false;
        });
  }

  public checkError = (controlName: string, errorName: string) => {
    return this.form1.controls[controlName].hasError(errorName);
  }

  checkAtributos(): boolean {
    var err = false;
    this.listSelectedAtributos.length == 0 ? err = true : err = false;
    return err;
  }
  

}
