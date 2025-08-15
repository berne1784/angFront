import { Component, OnInit, NgZone } from '@angular/core';
import { ToolsComponent } from '../../../../tools/tools.component';
import { AdminSicService } from '../../../AdministracionSic/services/admin-sic.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ConfirmationService, MessageService } from 'primeng/api';
import { DomSanitizer } from '@angular/platform-browser'
import { first } from 'rxjs/operators';
import { elementMatches } from '@fullcalendar/angular';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { observable, Observable } from 'rxjs';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';


@Component({
  selector: 'app-admin-menus',
  templateUrl: './admin-menus.component.html',
  styleUrls: ['./admin-menus.component.scss']
})


export class AdminMenusComponent implements OnInit {
  columnsToDisplayP: string[];
  columnsToDisplayS: string[];
  dataMenu: any[];
  dataMenuSec: any[];
  dataAux: any[] = [];
    
  viewDialog: boolean = false;
  viewDialogCargo: boolean = false;
  viewDialogAtributos: boolean = false;
  viewDialogAtrsUser: boolean = false;

  selectedObj: any;
  currentUser: any;
  registro : any;
  registro_cargo: any;
  registro_atrib: any;
  registro_menu_atrib: any;

  listCargos: any = []; // LISTA DE TODOS LOS CARGOS
  listEditCargos: any = []; // LISTA DE CARGOS PARA EDITAR
  listSelectedCargos: any = []; //LISTA DE LOS CARGOS SELECCIONADOS EN EL PickList

  listMenus: any = []; // LISTA DE TODOS LOS CARGOS
  listEditMenu: any = []; // LISTA DE CARGOS PARA EDITAR
  listSelectedMenu: any = []; //LISTA DE LOS CARGOS SELECCIONADOS EN EL PickList
  
  listAtributos: any = []; // LISTA DE TODOS LOS ROLES
  listAtributosOrig: any = []; // LISTA DE TODOS LOS ROLES
  listAtributosCargo: any = []; // LISTA DE ROLES ASIGNADOS A UN CARGO
  listAtributosUsuario: any = []; // LISTA DE ROLES ASIGNADOS A UN CARGO
  listSelectedAtributos: any = []; //LISTA DE LOS ROLES SELECCIONADOS EN EL PickList
  listEditAtributos: any = []; // LISTA DE ROLES PARA EDITAR

  listUsuarioCargo: any[]; // LISTA DE LOS CARGOS ASIGNADOS A UN USUARIO
  usuarioCargo: string;
  listUsuarioCargos: string[] = [];

  listIndex: any = [];

  captionDialogAtributos: string = '';
  id_menu_padre: string;
  
  selectedStateCargos: boolean;


  isEdit: boolean;
  blocked: boolean;
  loading: boolean;
  viewAdmMenu: boolean = false;
  hideTxtIdUsuario: boolean;

  form1: FormGroup;

  constructor(public service: AdminSicService,
    public tools: ToolsComponent,
    private sanitized: DomSanitizer,
    private ngZone: NgZone,
    private messageService: MessageService,
    private _formBuilder: FormBuilder,
    private authenticationService: AuthenticationService,) {
  }

  ngOnInit(): void {
    window['angularComponentReference'] = { component: this, 
                                            zone: this.ngZone, 
                                            'getMenuSecundario': (arg1, arg2) => this.getMenuSecundario(arg1, arg2), 
                                            'openEdit': (arg1,arg2,arg3,arg4,arg5,arg6,arg7) => this.openEdit(arg1,arg2,arg3,arg4,arg5,arg6,arg7), 
                                          };
    //console.log("data key", Object.keys(this.ELEMENT_DATA[0]));   
    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
    this.registro = {};
    this.loading = true;
    this.initForms();
    this.initList(null);
  }
  
  initList(id_menu_padre){
    this.listarUsuarioCargos(this.currentUser.username);
    this.getMenuPrincipal(id_menu_padre);
    this.getCargos();
    this.getAtributos();
    this.getAtributosUsuario();
    this.id_menu_padre = '';
    this.getMenus();
  }

  initForms(){
    this.form1 = this._formBuilder.group({
      id: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(5)]],
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(150)]],
      description: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(150)]],
      icono: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(50)]],
      image:['',[]],
      uri: ['', [Validators.required, Validators.minLength(1), Validators.maxLength(150)]],
    });
  }

  getMenus(){
    this.blocked = true;
    this.listMenus = [];
    this.service.listMenu(this.id_menu_padre)
      .pipe(first())
      .subscribe(
          data => {
              //console.log("Menus: " + data.data);
              this.listMenus = data.data;
              this.blocked = false;
          },
          error => {
            this.listMenus = [];
            this.blocked = false;
            console.log("ERROOOOOOORRRRRRR: "+error);
          });
  }

  isNullCheck(object): boolean {
    if (typeof object != 'undefined' && object) {
      return false;
    }
    return true;
  }

  getMenuPrincipal(id_menu_padre) {
    this.service.getMenuPrincipal().subscribe(resp => {
      //console.log("Datos getmenuPrincipal:", resp);
      if (resp.error == 'Ok') {
        if (this.viewAdmMenu){
          this.columnsToDisplayP = ['Editar', 'Id Menu', 'Nombre', 'Accesos'];
        }else{
          this.columnsToDisplayP = ['Id Menu', 'Nombre', 'Accesos'];
        }
        this.dataAux = [];
        //console.log("id_menu_padre: ",id_menu_padre);
        if (id_menu_padre==null) {
          id_menu_padre = resp.data[0].id_menu;
        }
        if (this.viewAdmMenu){
          resp.data.forEach((e, i) => { this.dataAux.push({
                                          'Editar':this.getButtomEdit(`openEdit('${e.id_menu}','${e.nombre}','${e.descripcion}','${e.icono}','${e.image}','${e.uri}', this)`),
                                          'Id Menu': e.id_menu,
                                          'Nombre': e.nombre,
                                          'Accesos': this.getButtom(e.id_menu==id_menu_padre? 'p-button-success btnP': 'p-button-secondary btnP', `getMenuSecundario('${e.id_menu}', this)`),
                                        })});
        }else{
          resp.data.forEach((e, i) => { this.dataAux.push({
                                      'Id Menu': e.id_menu,
                                      'Nombre': e.nombre,
                                      'Accesos': this.getButtom(e.id_menu==id_menu_padre? 'p-button-success btnP': 'p-button-secondary btnP', `getMenuSecundario('${e.id_menu}', this)`),
                                    })});
        }
        this.dataMenu = this.dataAux;
        //console.log(id_menu_padre);
        this.getMenuSecundario(id_menu_padre);
      }
      else this.tools.msjAlert('error', "Error al solicitar Menu Principal: " + resp.mensaje);
    },
      error => {
        this.tools.msjAlert('error', "Error al solicitar Menu Principal: " + error);
      });
  }

  getMenuSecundario(id_menu_padre, ediv = null) {
    this.loading=true;
    this.blocked=true;
    this.id_menu_padre = id_menu_padre;
    // Para cambiar el color del boton seleccionado 
    this.changeClassBtn('btnP', 'p-button-secondary');
    if (ediv != null ) ediv.classList.add('p-button-success');
    
    // la logica principal
    //console.log('ID menu padre:', id_menu_padre);
    this.service.getMenuSecundario(id_menu_padre).subscribe(async resp => {
      //console.log("Datos getMenuSecundario", resp);
      if (resp.error == 'Ok') {
        if (this.viewAdmMenu){
          this.columnsToDisplayS = ['editar','idMenu', 'nombre', 'atrsUser' , 'atrsCargo', 'editarCargo' ,'cargo'];
        }else{
          this.columnsToDisplayS = ['idMenu', 'nombre', 'atrsUser' , 'atrsCargo', 'editarCargo' ,'cargo'];
        }
        this.dataMenuSec = resp.data;
        //Carga los cargos asociados al menu
        for (let submenu of this.dataMenuSec){
            //Ahora carga los atributos de usuario asignados al menu
          //Roles asociados al cargo y al menu
          this.getAtributosUsuariosMenu(submenu, submenu.idMenu);
          this.getAtributosCargoMenu(submenu, submenu.idMenu);
          this.getMenuCargos(submenu, submenu.idMenu);
            //console.log("Datos getmenuSecundario:", submenu);
        }
      }
      else this.tools.msjAlert('error', "Error al solicitar Menu Secuandario: " + resp.mensaje);
      this.loading=false;
      this.blocked=false;
    },
    error => {
      this.tools.msjAlert('error', "Error al solicitar Menu Secuandario: " + error);
      this.loading=false;
      this.blocked=false;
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

  async listarUsuarioCargos(id_usuario: string) {
    this.listUsuarioCargo = null;
    await this.service.listUsuarioCargos(id_usuario)
      .pipe(first())
      .subscribe(
        data => {
          console.log("Cargo",data);
          this.blocked = false;
          try {
            this.usuarioCargo = data.data[0].id_cargo;
            this.viewAdmMenu=false;
            for (let dato of data.data){
              //console.log(dato);
              this.listUsuarioCargos.push(dato.id_cargo);
              if (dato.id_cargo=="ANDES" && id_usuario=="rvelastegui"){
                this.viewAdmMenu=true;
              }
              console.log("cargos usuario",this.listUsuarioCargos);
            }
          } catch(e) {
            console.log("ERROR CATCH USUARIO_CARGOS - " + e);
          }
        },
        error => {
          this.blocked = false;
        });
  }

  getMenuCargos(registro_menu, id_menu) {
    var dataAux1: any [] = [];
    this.registro = registro_menu;
    //this.blocked = true;
    this.service.listCargosMenu(id_menu)
      .pipe(first())
      .subscribe(data => {
          var cargos = data.data;
          //console.log('Datos de cargos asociados al menu: ', cargos);
          for (let cargo of cargos) {
            var registro_cargo = {};
            registro_cargo['id_cargo'] = cargo.id_cargo;
            registro_cargo['cargo'] = cargo.nombre;
            registro_cargo['estado'] = cargo.estado;
            dataAux1.push(registro_cargo);
            if(dataAux1){
              registro_menu["cargo"] = dataAux1;
            }
          }
           
          //console.log('Datos de cargos asociados al menu: ', dataAux1);
      },
      error => {
        dataAux1 = [];
        console.log("ERROOOOOOORRRRRRR: " + error);
      });
    return dataAux1;
  }

  getAtributos() {
    this.blocked = true;
    this.listAtributos = [];
    //this.service.listRoles()
    this.service.listAtributosByType('CARG')
      .pipe(first())
      .subscribe(
        data => {
          for (let atrib of data.data.items) {
            this.registro_atrib = {};
            this.registro_atrib.id_atributo = atrib.id_atributo;
            this.registro_atrib.atributo = atrib.nombre;
            this.listAtributos.push(this.registro_atrib);
          }
          this.listAtributosOrig = Object.assign([],this.listAtributos);
        },
        error => {
          this.listAtributos = [];
          this.blocked = false;
          console.log("ERROOOOOOORRRRRRR: " + error);
        });
  }

  getAtributosUsuario() {
    this.blocked = true;
    this.listAtributosUsuario = [];
    this.service.listAtributosByType('USU')
      .pipe(first())
      .subscribe(
        data => {
          for (let atrib of data.data.items) {
            var registro_atributo = {};
            registro_atributo['id_atributo'] = atrib.id_atributo;
            registro_atributo['atributo'] = atrib.nombre;
            this.listAtributosUsuario.push(registro_atributo);
          }
        },
        error => {
          //this.listAtributosUsuario = [];
          this.blocked = false;
          console.log("ERROOOOOOORRRRRRR: " + error);
        });
  }

  getAtributosCargoMenu(registro_menu: any, id_menu: string){
    this.blocked = true;
    var dataAux3 = [];
    this.service.listAtributosCargoMenu(id_menu)
      .pipe(first())
      .subscribe(
        data => {
          var atributos = data.data;
          //console.log('Datos de atributos asociados al cargo y al menu: ', roles);
          for (let atrib of atributos) {
            var registro_atrib = {};
            registro_atrib['id_atributo'] = atrib.id_atributo;
            registro_atrib['atributo'] = atrib.atributo;
            dataAux3.push(registro_atrib);
          }
          if(dataAux3){
            registro_menu["atrsCargo"] = dataAux3;
          }
          //console.log("Cargos: " + dataAux3);
          this.blocked = false;
        },
        error => {
          dataAux3 = [];
          this.blocked = false;
          console.log("ERROOOOOOORRRR: ", error);
        });
    return dataAux3;
  }

  getAtributosUsuariosMenu(registro: any,id_menu: string){
    this.blocked = true;
    var dataAux3 = [];
    this.service.listAtributosUsuariosMenu(id_menu)
      .pipe(first())
      .subscribe(
        data => {
          var atributos = data.data;
          //console.log('Datos de roles asociados al cargo y al menu: ', roles);
          for (let atrib of atributos) {
            var registro_atrib = {};
            registro_atrib['id_atributo'] = atrib.id_atributo;
            registro_atrib['atributo'] = atrib.nombre;
            dataAux3.push(registro_atrib);
          }
          if(dataAux3){
            registro["atrsUser"] = dataAux3;
          }
          this.blocked = false;
        },
        error => {
          dataAux3 = [];
          this.blocked = false;
          console.log("ERROOOOOOORRRR: ", error);
        });
    return dataAux3;
  }

  getButtomEdit(call = null) {
    var btn: string = `<div style="text-align: center;"> <button icon="pi pi-pencil" ptooltip="Editar" (click)="" class="p-button-rounded p-button p-button-warning p-component p-button-icon-only" style="margin-right: 2px;"><span class="p-button-icon pi pi-pencil" aria-hidden="true"></span><span aria-hidden="true" class="p-button-label">&nbsp;</span></button></div>`;
    if (call != null) btn = btn.replace('(click)=""', `onclick="window.angularComponentReference.zone.run(() => { window.angularComponentReference.${call};});"`);
    return this.sanitized.bypassSecurityTrustHtml(btn);
  }

  getButtom(cls = 'p-button-info', call = null) {
    var btn: string = `<div style="text-align: center;"> <button icon="pi pi-cog" ptooltip="Accesos" (click)="" class="p-button-rounded ${cls} p-button p-component p-button-icon-only" style="margin-right: 2px;"><span class="p-button-icon pi pi-cog" aria-hidden="true"></span><span aria-hidden="true" class="p-button-label">&nbsp;</span></button></div>`;
    if (call != null) btn = btn.replace('(click)=""', `onclick="window.angularComponentReference.zone.run(() => { window.angularComponentReference.${call};});"`);
    return this.sanitized.bypassSecurityTrustHtml(btn);
  }

  changeClassBtn(clsSearch, clsNew){ 
    let cls = ['p-button-info', 'p-button-success', 'p-button-secondary', 'p-button-warning'];
    let q = document.getElementsByClassName(clsSearch);
    for (let i = 0; i < q.length; i++){
      cls.forEach(e => q[i].classList.remove(e));
      q[i].classList.add(clsNew);   
    }
  }

  openNewMenu(){
    //Cargar los cargos seleccionados anteriormente
    this.viewDialog = true;
  }

  openEdit(id,nombre,descripcion,icono,image,uri,padre) {
    this.isEdit = true;
    this.viewDialog = true;
    
    this.registro.usuario_creacion = this.currentUser.username;
    this.registro.id_menu = id;
    this.registro.nombre = nombre;
    this.registro.descripcion = descripcion;
    this.registro.icono = icono;
    this.registro.image = image;
    this.registro.uri = uri;
    
    this.form1.get('id').setValue(this.registro.id_menu);
    this.form1.get('name').setValue(this.registro.nombre);
    this.form1.get('description').setValue(this.registro.descripcion);
    this.form1.get('icono').setValue(this.registro.icono);
    this.form1.get('image').setValue(this.registro.image);
    this.form1.get('uri').setValue(this.registro.uri);
    /*this.id_menu_padre = '';
    this.getMenus();*/

    console.log("Padre: " + padre);
    //Carga el menu padre
    this.listSelectedMenu = [];
    console.log("Menus: " + this.listMenus);
    for (let menu of this.listMenus){
      console.log("Menu: " + menu);
      if(menu["id_menu"]==(padre)){
        let copy = Object.assign({}, menu)
        this.listSelectedMenu.push(copy)
        this.listMenus = this.listMenus.filter(val => val.id_menu !== padre);
      }
    }
  }

  editCargo(element){
    var listadoCargos = [];
    //Cargar los cargos seleccionados anteriormente
    listadoCargos = element.cargo;
    this.listSelectedCargos = [];
    this.registro_cargo = { 'id_menu':element.idMenu, 'menu': element.nombre, 'cargos': listadoCargos, 'usuario_creacion': this.currentUser.username, 'id_menu_padre' : element.id_menu_padre};
    //console.log('Datos de cargos asociados al menu: ', listadoCargos);
    //if (listadoCargos){
      for (let itemCargo of listadoCargos) {
        //console.log('Cargo: ', itemCargo);
        if(itemCargo.estado==='N'){
          this.listSelectedCargos.push(itemCargo);
          this.listCargos = this.listCargos.filter(val => val.id_cargo !== itemCargo.id_cargo);
        }
      }
    //}
    this.viewDialogCargo = true;
  }

  editAtributoCargoMenu(id_menu,menu){
    var listadoAtributos = [];
    //Titulo dialog
    this.captionDialogAtributos = menu.nombre;
    this.getAtributosCargoMenu(menu,id_menu);
    //Cargar los atributos disponibles
    listadoAtributos = Object.assign([],this.listAtributosOrig);
    this.listIndex = [];
    //Cargar los roles seleccionados anteriormente
    this.listSelectedAtributos = Object.assign([], menu.atrsCargo);
    this.registro_atrib = { 'id_menu':id_menu, 'atributos': Object.assign([], menu.atrsCargo), 'usuario_creacion' :  this.currentUser.username};
    //console.log('Datos de atributos asociados al cargo: ', listadoAtributos);
    if (listadoAtributos){
      this.listAtributos = listadoAtributos;  
      for (let itemAtr of menu.atrsCargo) {
        //console.log('Cargo: ', itemCargo);
        this.listAtributos = this.listAtributos.filter(val => val.id_atributo !== itemAtr.id_atributo);
      }
    }
    this.viewDialogAtributos = true;
  }

  editAtributoUsuarioMenu(id_menu, menu){
    var listadoAtributos = [];
    //Cargar los cargos seleccionados anteriormente
    this.captionDialogAtributos = menu.nombre;
    listadoAtributos = Object.assign([], this.listAtributosUsuario);
    this.listIndex = [];
    this.listSelectedAtributos = Object.assign([], menu.atrsUser);
    this.registro_menu_atrib = { 'id_menu':id_menu, 'atributos': Object.assign([], menu.atrsUser), 'usuario_creacion' :  this.currentUser.username};
    //console.log('Datos de atributos asociados al cargo: ', listadoRoles);
    if (listadoAtributos){
      this.listAtributos = listadoAtributos;  
      for (let itemAtr of menu.atrsUser) {
        //console.log('Cargo: ', itemCargo);
        this.listAtributos = this.listAtributos.filter(val => val.id_atributo !== itemAtr.id_atributo);
      }
    }
    this.viewDialogAtrsUser = true;
  }

  public checkError = (controlName: string, errorName: string) => {
    return this.form1.controls[controlName].hasError(errorName);
  }

  checkMenu(): boolean{
    var err = false;
    this.listSelectedMenu.length == 0 ? err=true : err=false;
    return err;
  }

  checkCargos(): boolean {
    var err = false;
    this.listSelectedCargos.length == 0 ? err = true : err = false;
    return err;
  }

  checkAtributos(): boolean {
    var err = false;
    this.listSelectedAtributos.length == 0 ? err = true : err = false;
    return err;
  }

  hideDialogMenu(){
    this.initList(null);
    this.viewDialog =false;
  }

  hideDialogMenuCargos(){
    this.viewDialogCargo=false;
  }

  hideDialogMenuAtributos(){
    this.listIndex = [];
    this.viewDialogAtributos=false;
  }

  hideDialogMenuAtributosUser(){
    this.listIndex = [];
    this.viewDialogAtrsUser=false;
  }

  save() {

    this.form1.get('id').setValue(this.form1.get('id').value.trim());
    this.form1.get('name').setValue(this.form1.get('name').value.trim());
    this.form1.get('description').setValue(this.form1.get('description').value.trim());
    this.form1.get('icono').setValue(this.form1.get('icono').value.trim());
    this.form1.get('image').setValue(this.form1.get('image').value.trim());
    this.form1.get('uri').setValue(this.form1.get('uri').value.trim());

    if(this.form1.invalid){
      this.viewDialog=false;
      this.messageService.add({severity:'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000});
      this.viewDialog=true;
    }
    else{
      this.blocked = true;
      this.registro.usuario_creacion = this.currentUser.username;
      this.registro.id_menu = this.form1.get('id').value;
      this.registro.nombre = this.form1.get('name').value;
      this.registro.descripcion = this.form1.get('description').value;
      this.registro.icono = this.form1.get('icono').value;
      this.registro.image = this.form1.get('image').value;
      this.registro.uri = this.form1.get('uri').value;

      //console.log("Selected Menu: " + this.listSelectedMenu);
      //obtiene el menu padre
      if (this.listSelectedMenu.length){
        this.registro.id_menu_padre = this.listSelectedMenu[0].id_menu;
      }else{
        this.registro.id_menu_padre = null;
      }

      if(this.isEdit){
        this.service.editMenu(this.registro)
        .subscribe(
            data => {           
              this.blocked = false;
              //console.log(data);
              this.viewDialog = false;
              this.messageService.add({severity:'success', summary: 'Ok', detail: data.mensaje, life: 5000});
              this.initList(null);
            },
            error => {
              this.blocked = false;
              console.log("error: ",error);
              this.viewDialog = false;
            });
        //console.log("Editar: ", this.registro);
        
      }else{
        //console.log("Nuevo: ", this.registro);
        
        this.service.saveMenu(this.registro)
        .subscribe(
            data => {           
              this.blocked = false;
              //console.log(data);
              this.viewDialog = false;
              this.messageService.add({severity:'success', summary: 'Ok', detail: data.mensaje, life: 5000});
              this.initList(null);
              this.initForms();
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

  saveCargo(){
    if (JSON.stringify(this.registro_cargo.cargos) === JSON.stringify(this.listSelectedCargos)) {
      this.listEditCargos = [];
    } else {
      this.listEditCargos = [];
      // CARGOS A INSERTAR
      for (let seleccionado of this.listSelectedCargos) {
        var i = this.registro_cargo.cargos.indexOf(seleccionado);
        if (i === -1) {
          seleccionado.accion = "1"; // CARGOS QUE SE DEBEN INSERTAR EN LA t_cargo_atributo_menu
          this.listEditCargos.push(seleccionado);
        }else{
          if(seleccionado.estado==='N'){
            seleccionado.accion = "1"; // CARGOS QUE SE DEBEN INSERTAR EN LA t_cargo_atributo_menu
            this.listEditCargos.push(seleccionado);
          }
        }
      }

      // CARGOS A ELIMINAR
      for (let original of this.registro_cargo.cargos) {
        var i = this.listSelectedCargos.indexOf(original);
        if (i === -1) {
          if(original.estado!=='S'){
            original.accion = "2";// CARGOS QUE SE DEBEN ELIMINAR DE LA t_cargo_atributo_menu
            this.listEditCargos.push(original);
          }
        }
      }
    }

    this.registro_cargo.cargos = this.listEditCargos;

    console.log("Editar: ", this.registro_cargo);

    this.service.editMenuCargos(this.registro_cargo)
      .subscribe(
        data => {
          this.blocked = false;
          //console.log(data);
          this.messageService.add({ severity: 'success', summary: 'Ok', detail: data.mensaje, life: 5000 });
          //Carga los cargos asociados al menu
          for (let submenu of this.dataMenuSec){
            this.getMenuCargos(this.registro,submenu.idMenu);
            //console.log('Datos de cargos asociados al menu: ', this.dataAux1);
          }
          //console.log(this.registro_cargo.id_menu_padre);
          this.initList(this.registro_cargo.id_menu_padre);
          this.viewDialogCargo = false;
        },
        error => {
          this.blocked = false;
          console.log("error: ", error);
          this.viewDialogCargo = false;
        });
  }

  saveAtrib(){
    if (JSON.stringify(this.registro_atrib.atributos) === JSON.stringify(this.listSelectedAtributos)) {
      this.listEditAtributos = [];
    } else {
      this.listEditAtributos = [];
      // CARGOS A INSERTAR
      for (let seleccionado of this.listSelectedAtributos) {
        var i = this.registro_atrib.atributos.indexOf(seleccionado);
        if (i === -1) {
          seleccionado.accion = 1; // CARGOS QUE SE DEBEN INSERTAR EN LA t_atrib_menu
          this.listEditAtributos.push(seleccionado);
        }
      }

      // CARGOS A ELIMINAR
      for (let original of this.registro_atrib.atributos) {
        var i = this.listSelectedAtributos.indexOf(original);
        if (i === -1) {
          original.accion = 2;// CARGOS QUE SE DEBEN ELIMINAR DE LA t_atrib_menu
          this.listEditAtributos.push(original);
        }
      }
    }

    this.registro_atrib.usuario_creacion = this.currentUser.username;
    this.registro_atrib.atributos = this.listEditAtributos;

    console.log("Editar: ", this.registro_atrib);

    this.service.editMenuCargoAtributos(this.registro_atrib)
      .subscribe(
        data => {
          this.blocked = false;
          //console.log(data);
          this.messageService.add({ severity: 'success', summary: 'Ok', detail: data.mensaje, life: 5000 });
          //Carga los cargos asociados al menu
          if(this.dataMenuSec){
            this.initList(this.dataMenuSec[0].id_menu_padre);
          }
          /*for (let submenu of this.dataMenuSec){
            //Ahora carga los atributos de usuario asignados al menu
            //atributos asociados al cargo y al menu
            this.getAtributosUsuariosMenu(submenu, submenu.idMenu);
            this.getAtributosCargoMenu(submenu,submenu.id_menu);
            this.getMenuCargos(submenu, submenu.idMenu);
              //console.log("Datos getmenuSecundario:", submenu);
          }*/
          this.listIndex = [];
          this.viewDialogAtributos = false;
          //this.initList();
        },
        error => {
          this.blocked = false;
          this.listIndex = [];
          console.log("error: ", error);
          this.viewDialogAtributos = false;
        });
  }

  saveAtribUser(){
    if (JSON.stringify(this.registro_menu_atrib.atributos) === JSON.stringify(this.listSelectedAtributos)) {
      this.listEditAtributos = [];
    } else {
      this.listEditAtributos = [];
      // CARGOS A INSERTAR
      for (let seleccionado of this.listSelectedAtributos) {
        var i = this.registro_menu_atrib.atributos.indexOf(seleccionado);
        if (i === -1) {
          seleccionado.accion = 1; // CARGOS QUE SE DEBEN INSERTAR EN LA t_rol_menu
          this.listEditAtributos.push(seleccionado);
        }
      }

      // CARGOS A ELIMINAR
      for (let original of this.registro_menu_atrib.atributos) {
        var i = this.listSelectedAtributos.indexOf(original);
        if (i === -1) {
          original.accion = 2;// CARGOS QUE SE DEBEN ELIMINAR DE LA t_rol_menu
          this.listEditAtributos.push(original);
        }
      }
    }

    this.registro_menu_atrib.usuario_creacion = this.currentUser.username;
    this.registro_menu_atrib.atributos = this.listEditAtributos;

    console.log("Editar: ", this.registro_menu_atrib);

    this.service.editMenuUsuarioAtributos(this.registro_menu_atrib)
      .subscribe(
        data => {
          this.blocked = false;
          //console.log(data);
          this.messageService.add({ severity: 'success', summary: 'Ok', detail: data.mensaje, life: 5000 });
          if(this.dataMenuSec){
            this.initList(this.dataMenuSec[0].id_menu_padre);
          }
          /*for (let submenu of this.dataMenuSec){
            //Ahora carga los atributos de usuario asignados al menu
            //atributos asociados al cargo y al menu
            this.getAtributosUsuariosMenu(submenu, submenu.idMenu);
            this.getAtributosCargoMenu(submenu,submenu.id_menu);
            this.getMenuCargos(submenu, submenu.idMenu);
            //console.log("Datos getmenuSecundario:", submenu);
          }*/
          this.listIndex = [];
          this.viewDialogAtrsUser = false;
          //this.initList();
        },
        error => {
          this.blocked = false;
          this.listIndex = [];
          console.log("error: ", error);
          this.viewDialogAtrsUser = false;
        });
  }

  // Make the PickList not multiple
  onMoveElementSelect(event): void {
    let listItemsMenu = event.items;
    for(let itemMenu of listItemsMenu){
      //console.log('Menu: ', itemMenu);
      itemMenu["estado"]='N';
    }
  }

  // Make the PickList not multiple
  onMoveAllElementsSelect(event): void {
    let listItemsMenu = event.items;
    for(let itemMenu of listItemsMenu){
      //console.log('Menu: ', itemMenu);
      itemMenu["estado"]='N';
    }
  }

  onSourceSelectAtr(event) {
    const targetCtrl = document.getElementsByClassName("p-picklist-target-controls")[0].parentNode;  
    const targetTransferCtrl = targetCtrl.childNodes[3];
    if (event.items.length > 0) {
      for (let atributo of event.items){
        targetTransferCtrl.childNodes[0]['disabled'] = true;
        targetTransferCtrl.childNodes[1]['disabled'] = true;
        targetTransferCtrl.childNodes[2]['disabled'] = true;
        targetTransferCtrl.childNodes[3]['disabled'] = true;
        //console.log(atributo);
        this.service.getReferencesAtributo(atributo.id_atributo).toPromise().then( data => {
          //console.log(data);
          var atribData = data.data;
          if(atribData){
            //console.log("Si existe data",atributo.id_atributo,atribData);
            targetTransferCtrl.childNodes[0]['disabled'] = false;
            targetTransferCtrl.childNodes[1]['disabled'] = false;
            targetTransferCtrl.childNodes[2]['disabled'] = false;
            targetTransferCtrl.childNodes[3]['disabled'] = false;
          }else{ //Atributo no tiene referencias
            this.messageService.add({ severity: 'error', summary: 'Verificación de Atributo: ' + atributo.id_atributo, detail: 'Atributo ' + atributo.id_atributo + ' no esta asociado - no se puede configurar accesos', life: 7000 });
            //console.log("No existe data",atributo.id_atributo,atribData);
            /*targetTransferCtrl.childNodes[0]['disabled'] = true;
            targetTransferCtrl.childNodes[1]['disabled'] = true;
            targetTransferCtrl.childNodes[2]['disabled'] = true;
            targetTransferCtrl.childNodes[3]['disabled'] = true;*/
          }
        },
        error => {
          console.log('error getReferencesAtributo', error);
          return "-1";
        });
      }
    }
  }

  onSourceSelectCargo(event) {
    const targetCtrl = document.getElementsByClassName("p-picklist-target-controls")[0].parentNode;  
    const targetTransferCtrl = targetCtrl.childNodes[3];
    if (event.items.length > 0) {
      for (let cargo of event.items){
        targetTransferCtrl.childNodes[0]['disabled'] = true;
        targetTransferCtrl.childNodes[1]['disabled'] = true;
        targetTransferCtrl.childNodes[2]['disabled'] = true;
        targetTransferCtrl.childNodes[3]['disabled'] = true;
        //console.log(atributo);
        this.service.getReferencesCargo(cargo.id_cargo).toPromise().then( data => {
          //console.log(data);
          var cargoData = data.data;
          if(cargoData){
            //console.log("Si existe data",atributo.id_atributo,atribData);
            targetTransferCtrl.childNodes[0]['disabled'] = false;
            targetTransferCtrl.childNodes[1]['disabled'] = false;
            targetTransferCtrl.childNodes[2]['disabled'] = false;
            targetTransferCtrl.childNodes[3]['disabled'] = false;
          }else{ //Atributo no tiene referencias
            this.messageService.add({ severity: 'error', summary: 'Verificación de Cargo: ' + cargo.id_cargo, detail: 'Cargo ' + cargo.id_cargo + ' no esta asociado - no se puede configurar accesos', life: 7000 });
            //console.log("No existe data",atributo.id_atributo,atribData);
            /*targetTransferCtrl.childNodes[0]['disabled'] = true;
            targetTransferCtrl.childNodes[1]['disabled'] = true;
            targetTransferCtrl.childNodes[2]['disabled'] = true;
            targetTransferCtrl.childNodes[3]['disabled'] = true;*/
          }
        },
        error => {
          console.log('error getReferencesCargo', error);
          return "-1";
        });
      }
    }
  }

  // Make the PickList not multiple
  onMoveElementSelectAtr(event): void {
    let listSelAtributos = event.items;
    for(let item of listSelAtributos){
      var atributo = Object.assign({},item);
      
        
    }
  }
  





}
