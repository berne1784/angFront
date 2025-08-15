import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { first } from 'rxjs/operators';
import { ConfirmationService, MessageService } from 'primeng/api';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { AdminSicService } from '../../../AdministracionSic/services/admin-sic.service';
import { RiskService } from '../../../../_services/risk.service';
import {TreeTableModule} from 'primeng/treetable';
import {TreeNode} from 'primeng/api';
import * as moment from 'moment';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-admin-accesos',
  templateUrl: './admin-accesos.component.html',
  styleUrls: ['./admin-accesos.component.scss']
})
export class AdminAccesosComponent implements OnInit {

  nameTable: string = 'Users';

  listTable: any = []; //LISTA DE TODOS LOS USUARIOS
  listUsuariosDest: any = [];

  cols: any[] = [];

  atributosNode: TreeNode[] = [];
  listAtributosAll: any = [];
  
  listEstados: any = [];
  listAtributos: any = []; // LISTA DE TODOS LOS ROLES
  listAtributosOriginal: any = []; // LISTA DE TODOS LOS ROLES
  listAtributosUsuario: any = []; // LISTA DE ROLES ASIGNADOS A UN CARGO
  listSelectedAtributos: any = []; //LISTA DE LOS ROLES SELECCIONADOS EN EL PickList
  listEditAtributos: any = []; // LISTA DE ROLES PARA EDITAR

  listCopyAtributosCargo: any = []; // LISTA DE ROLES ASIGNADOS A UN CARGO
  listCargos: any = []; // LISTA DE TODOS LOS CARGOS
  listUsuarioCargo: any[]; // LISTA DE LOS CARGOS ASIGNADOS A UN USUARIO
  listEditCargos: any = []; // LISTA DE CARGOS PARA EDITAR
  listCargosNew: any = []; // LISTA DE TODOS LOS CARGOS

  listLugares: any = []; // LISTA DE TODOS LOS LUGARES
  listLugaresNew: any = []; // LISTA DE TODOS LOS LUGARES
  listUsuarioLugar: any[]; // LISTA DE LOS LUGARES ASIGNADOS A UN USUARIO
  listEditLugar: any = []; // LISTA DE LUGARES PARA EDITAR

  selectedObj: any;
  selectedUser: any;
  selectedEstado: any;
  selectedCargo: any;
  selectedCargoNew: any;
  selectedLugar: any;
  selectedLugarNew: any;
  registro : any;
  registro_atrib: any;
  currentUser: any;

  selectedState: boolean;
  selectedStateAtrib: boolean;

  totalRecords: number = 0;
  first: number = 0;
  last: number = 0;

  id: string;
  nombre: string;
  
  viewDialog: boolean = false;
  viewDialogAtributos: boolean = false;
  viewDialogCopy: boolean = false;
  isEdit : boolean;
  blocked: boolean;
  loading: boolean;
  disableDropdown: boolean;

  checked: boolean = true;

  form2: FormGroup;

  constructor(private messageService: MessageService, 
    private confirmationService : ConfirmationService,
    public service:AdminSicService,
    public riskService: RiskService,
    private _formBuilder: FormBuilder,
    private authenticationService: AuthenticationService,
    private miDatePipe: DatePipe) { }
  
  ngOnInit() {
    this.selectedObj = null;
    this.listTable = null;
    this.disableDropdown = false;
    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
    this.initForms();
    this.getLugares();
    this.getAtributos();
    this.getCargos();
    this.getUsuarios();
  }

  initForms(){
    this.form2 = this._formBuilder.group({
      id_old: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(50)]],
      name_old: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(150)]],
      id_cargo_old: ['', [Validators.required]],
      id_lugar_old:['', [Validators.required]],
      copyAtrs: ['', [Validators.required]],
      id_nuevo: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(50)]],
      name_nuevo: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(150)]],
      id_cargo_new: ['', [Validators.required]],
      id_lugar_new: ['', [Validators.required]],
    });

  }

  getUsuarios() {
    this.listTable = null;
    this.blocked = true;
    this.loading = true;
    this.service.listUsuariosAtributos()
      .pipe(first())
      .subscribe(
        data => {
          //console.log("USUARIOS: ", data.data);
          this.listTable = data.data;
          this.loading = false;
        },
        error => {
          this.listTable = [];
          this.blocked = false;
          this.loading = false;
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
            registro_atrib.atributo = atrib.nombre;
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

  hideDialogAtributos(){
    this.viewDialogAtributos=false;   
    //this.initList();
  }

  hideDialogCopy(){
    this.viewDialogCopy=false;   
    //this.initList();
  }

  handleChange(e: any){
    this.getUsuarios();
    this.blocked=false;
  }
  
  handleChangeAtributos(e: any){
    this.getUsuarios();
    this.blocked=false;
  }

  openAtributos(registro : any) {
    //Cargar los atributos seleccionados anteriormente
    this.listSelectedAtributos = [];
    //console.log(registro);
    this.id = registro.id_usuario;
    this.nombre = registro.nombre;
    this.listAtributos = Object.assign([],this.listAtributosOriginal);
    //Carga los atributos ya agregados
    if(registro.atributos){
      for(let atrib of registro.atributos){
        if (atrib.estado==='N'){
          this.listSelectedAtributos.push(atrib);
        }
      }
      //this.listSelectedAtributos = registro.atributos;
    }
    this.listAtributosUsuario = Object.assign([],this.listSelectedAtributos);
    if(this.listSelectedAtributos){
      for(let atrib of this.listSelectedAtributos){
        this.listAtributos = this.listAtributos.filter(x=> x.id_atributo!== atrib.id_atributo);
      }
    }
    this.registro_atrib = { 'id_usuario':this.id, 'atributosUsuario': registro.atributos, 'usuario_creacion' :  this.currentUser.username};
    //this.getAtributosUsuario(this.registro_atrib,this.id);
    //this.viewDialogAtributos = true;
    this.validarEditarAtributos(this.id);
    this.getAtributosUsuario(this.id);
  }

  openCopy(registro : any) {
    //console.log(registro);
    var registroCopy = Object.assign({},registro);
    this.isEdit = false;
    //this.viewDialogCopy = true;
    this.registro = registroCopy;
    this.listEstados = [{"id_estado":"N","nombre":"ACTIVADO"},{"id_estado":"S","nombre":"ELIMINADO"},{"id_estado":"I","nombre":"INHABILITADO"}];
    this.selectedEstado = this.listEstados.find(estado => estado.id_estado === 'N');

    this.selectedCargo = this.listCargos.find(cargo => cargo.id_cargo === registroCopy.id_cargo);

    this.selectedLugar = this.listLugares.find(lugar => lugar.codigo_sucursal + '' === (registroCopy.codigo_sucursal + ''));

    this.listCopyAtributosCargo = registroCopy.atributos;
    this.listUsuariosDest = Object.assign([],this.listTable);

    this.listUsuariosDest = this.listUsuariosDest.filter(user => user.id_usuario !== registroCopy.id_usuario);

    this.checked = true;
    this.form2.get('id_old').setValue(registroCopy.id_usuario);
    this.form2.get('name_old').setValue(registroCopy.nombre);
    this.id = registroCopy.id_usuario;
    this.nombre = registroCopy.nombre;
    /*this.form2.get('id_nuevo').setValue(registroCopy.id_usuario);
    this.form2.get('name_nuevo').setValue(registroCopy.nombre);*/
    this.selectedUser = null;
    this.selectedCargoNew = null;
    this.selectedLugarNew = null;

    this.validarCopiarAtributos(registroCopy.id_usuario);

  }
  
  getCargos() {
    this.blocked = true;
    this.listCargos = [];
    this.service.listCargos()
      .pipe(first())
      .subscribe(data => {
          for (let cargo of data.data) {
            var registro_cargo = {};
            registro_cargo['id_cargo'] = cargo.id_cargo;
            registro_cargo['cargo'] = cargo.nombre;
            registro_cargo['estado'] = 'N';
            var cargoNew = Object.assign({},registro_cargo);
            this.listCargos.push(registro_cargo);
            this.listCargosNew.push(cargoNew);
          }
          //console.log(this.listCargos);
          this.blocked = false;
      },
      error => {
        this.listCargos = [];
        this.blocked = false;
        console.log("ERROOOOOOORRRRRRR: " + error);
      });
  }

  getLugares() {
    this.blocked = true;
    this.listLugares = [];
    this.riskService.getComplainSucursales()
      .pipe(first())
      .subscribe(data => {
        //console.log("Lugares:", data);
        if (data.responseCode == 'Ok') {
          for (let lugar of data.jsonArray) {
            var registro_lugar = {};
            registro_lugar['codigo_sucursal'] = lugar.codigo + '';
            registro_lugar['sucursal'] = lugar.nombre;
            this.listLugares.push(registro_lugar);
          }
        }
        this.blocked = false;
      },
      error => {
        this.listCargos = [];
        this.blocked = false;
        console.log("ERROOOOOOORRRRRRR: " + error);
      });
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
            if(atrib.estado==='N'){
              this.listSelectedAtributos.push(atrib);
              this.listAtributos = this.listAtributos.filter(val => val.id_atributo != atrib.id_atributo);
            }
          }
          this.listAtributosUsuario = Object.assign([],this.listSelectedAtributos);
          this.blocked = false;
        },
        error => {
          this.listAtributosUsuario = [];
          this.blocked = false;
          console.log("ERROOOOOOORRRR: ", error);
        });
  }

  saveAtributos(){
    //console.log(this.listRolesUsuario);
    //console.log(this.listSelectedRoles);
    if (JSON.stringify(this.listAtributosUsuario) === JSON.stringify(this.listSelectedAtributos)) {
      this.listEditAtributos = [];
    }else{
      this.listEditAtributos = [];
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

      // CARGOS A INSERTAR
      for (let seleccionado of this.listSelectedAtributos) {
        //console.log(seleccionado);
        var i = this.listAtributosUsuario.indexOf(seleccionado);
        if (i === -1) {
          seleccionado.accion = 1; // CARGOS QUE SE DEBEN INSERTAR EN LA T_CARGO_ATRIBUTO
          this.listEditAtributos.push(seleccionado);
        }
      }

    }

    this.registro_atrib["id_usuario"] = this.id;
    this.registro_atrib.usuario_creacion = this.currentUser.username;
    this.registro_atrib.atributos = this.listEditAtributos;

    this.service.editUsuarioAtributos(this.registro_atrib)
      .subscribe(
        data => {
          this.blocked = true;
          //console.log(data);
          this.messageService.add({ severity: 'success', summary: 'Ok', detail: data.mensaje, life: 5000 });
          this.viewDialogAtributos = false;
          this.getUsuarios();
          this.blocked = false;
        },
        error => {
          this.blocked = false;
          console.log("error: ", error);
          this.viewDialogAtributos = false;
        });
  }

  validarEditarAtributos(id_usuario): any{
    let resultado = false;
    this.validarEstadoUsuarioAD(id_usuario).then(resp => {
        //console.log("respuesta",resp);
        switch(resp){
          case "0": //Usuario no existe en AD o no se pudo contactar al AD
            //this.messageService.add({ severity: 'error', summary: 'Verificación de Usuario: ' + id_usuario, detail: 'Active Directory - Usuario no disponible', life: 5000 });
            this.viewDialogAtributos=false;
            this.blocked=false;
            break;
          case "1": //Procesamiento normal
            this.viewDialogAtributos = true;
            return true;
          case "2": //Usuario bloqueado
            //this.messageService.add({ severity: 'error', summary: 'Verificación de Usuario: ' + id_usuario, detail: 'Active Directory - Usuario bloqueado', life: 5000 });
            var nombre = this.nombre;
            let user1 = {"id_usuario":id_usuario, "nombre":nombre,"estado":"S"};
            this.cambiarEstadoByAD(user1,user1.estado); //Inhabilita el usuario
            this.viewDialogAtributos=false;
            this.blocked=false;
            break;
          case "3": //Usuario expirado
            //this.messageService.add({ severity: 'error', summary: 'Verificación de Usuario: ' + id_usuario, detail: 'Active Directory - Usuario expirado', life: 5000 });
            var nombre = this.nombre;
            let user2 = {"id_usuario":id_usuario, "nombre":nombre,"estado":"S"};
            this.cambiarEstadoByAD(user2,user2.estado); //Elimina el usuario
            this.viewDialogAtributos=false;
            this.blocked=false;
            break;
        }
    });
    return resultado;
  }


  validarCopiarAtributos(id_usuario): any{
    let resultado = false;
    this.validarEstadoUsuarioAD(id_usuario).then(resp => {
        //console.log("respuesta",resp);
        switch(resp){
          case "0": //Usuario no existe en AD o no se pudo contactar al AD
            //this.messageService.add({ severity: 'error', summary: 'Verificación de Usuario: ' + id_usuario, detail: 'Active Directory - Usuario no disponible', life: 5000 });
            var nombre = this.nombre;
            let user0 = {"id_usuario":id_usuario, "nombre":nombre,"estado":"S"};
            this.cambiarEstadoByAD(user0,user0.estado); //Inhabilita el usuario
            this.viewDialogCopy=false;
            this.blocked=false;
            break;
          case "1": //Procesamiento normal
            this.viewDialogCopy = true;
            return true;
          case "2": //Usuario bloqueado
            //this.messageService.add({ severity: 'error', summary: 'Verificación de Usuario: ' + id_usuario, detail: 'Active Directory - Usuario bloqueado', life: 5000 });
            var nombre = this.nombre;
            let user1 = {"id_usuario":id_usuario, "nombre":nombre,"estado":"S"};
            this.cambiarEstadoByAD(user1,user1.estado); //Inhabilita el usuario
            this.viewDialogCopy=false;
            this.blocked=false;
            break;
          case "3": //Usuario expirado
            //this.messageService.add({ severity: 'error', summary: 'Verificación de Usuario: ' + id_usuario, detail: 'Active Directory - Usuario expirado', life: 5000 });
            var nombre = this.nombre;
            let user2 = {"id_usuario":id_usuario, "nombre":nombre,"estado":"S"};
            this.cambiarEstadoByAD(user2,user2.estado); //Elimina el usuario
            this.viewDialogCopy=false;
            this.blocked=false;
            break;
        }
    });
    return resultado;
  }

  validarEstadoUsuarioAD(id_usuario){
    return this.service.getADUser(id_usuario).toPromise().then( data => {
        //console.log(data);
              var userData = data.data;
              if(userData){
                //console.log(userData);
                if(userData["active"]==="true"){
                  let fechaParse = moment(userData["accountExpires"],"DD/MM/YYYY HH:mm:ss");
                  let fechaExpira = fechaParse.toDate();
                  let fechaActual = new Date();
                  if(fechaExpira<fechaActual){
                    this.messageService.add({ severity: 'error', summary: 'Verificación de Usuario: ' + id_usuario, detail: 'Active Directory - Usuario expirado.', life: 5000 });
                    return "3";
                  }else{
                    return "1";
                  }
                }else{
                  this.messageService.add({ severity: 'error', summary: 'Verificación de Usuario: ' + id_usuario, detail: 'Active Directory - Usuario inactivo.', life: 5000 });
                  return "2";
                }
              }else{ //Usuario no existe en el AD
                this.messageService.add({ severity: 'error', summary: 'Verificación de Usuario: ' + id_usuario, detail: 'Active Directory - Usuario no existe.', life: 5000 });
                return "0";
              }
            },
            error => {
              console.log('error getADUser', error);
              return "0";
            });
    
  }

  cambiarEstadoByAD(usuario: any,estado: string){
    console.log(usuario);
    const msg = '' + estado==='S'?'Elimnar':estado==='I'?'Inhabilitar':'';
    const data = {'id_usuario':usuario.id_usuario.toLowerCase(),'usuario_actualiza':this.currentUser.username,'estado':estado,'fhasta':this.miDatePipe.transform(usuario.fhasta,'dd-MM-yyyy HH:mm:ss')};
    this.confirmationService.confirm({
      message: 'Esta seguro de ' + msg + ' el Usuario: ' + usuario.id_usuario + ' - ' + usuario.nombre + '?',
      header: 'Confirmación',
      icon: 'pi-unlock',
      accept: () => {
        this.blocked = true;
        this.service.editEstadoUsuario(data)
          .subscribe(
            data => {
              this.blocked = false;
              //console.log(data);
              this.messageService.add({ severity: 'success', summary: 'Ok', detail: data.mensaje, life: 5000 });
              this.getUsuarios();
            },
            error => {
              this.blocked = false;
              console.log("error: ", error);
            });
      }
    });

  }

  copyUser(){
    this.form2.get('id_nuevo').setValue(this.form2.get('id_nuevo').value.trim());
    this.form2.get('name_nuevo').setValue(this.form2.get('name_nuevo').value.trim());
    
    if(this.form2.invalid){
      this.viewDialogCopy=false;
      this.messageService.add({severity:'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000});
      this.viewDialogCopy=true;
    }
    else{
      this.blocked = true;
      this.registro.usuario_creacion = this.currentUser.username;
      this.registro.id_usuario = this.form2.get('id_nuevo').value.toUpperCase();
      this.registro.nombre = this.form2.get('name_nuevo').value.toUpperCase();
      this.registro.id_cargo = this.selectedCargoNew.id_cargo;
      this.registro.codigo_sucursal = this.selectedLugar.codigo_sucursal;
      this.registro.atributos = this.listCopyAtributosCargo;

      if(true){
      
        //console.log(this.registro);
        
        this.service.copyUsuario(this.registro)
        .subscribe(
            data => {
              this.blocked = false;
              //console.log(data);
              this.viewDialogCopy = false;
              this.messageService.add({severity:'success', summary: 'Ok', detail: data.mensaje, life: 5000});
              //this.initList();
            },
            error => {
              this.blocked = false;
              this.messageService.add({severity:'error', summary: 'Error', detail: error, life: 5000});
              console.log("error: ",error);
              this.viewDialogCopy = false;
            });
      }
    }
  }

  copyAtrib(){

    if(this.form2.invalid){
      this.viewDialogCopy=false;
      this.messageService.add({severity:'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000});
      this.viewDialogCopy=true;
    }
    else{
      this.blocked = true;
      var registro = {};
      registro["usuario_creacion"] = this.currentUser.username;
      registro["id_old"] = this.form2.get('id_old').value.toLowerCase();
      registro["id_new"] = this.selectedUser;

      if(true){
      
        //console.log(this.registro);
        
        this.service.copyAtrib(registro)
        .subscribe(
            data => {
              //console.log(data);
              this.viewDialogCopy = false;
              this.messageService.add({severity:'success', summary: 'Ok', detail: data.mensaje, life: 5000});
              this.getUsuarios();
              this.blocked = false;
              this.loading = false;
            },
            error => {
              this.messageService.add({severity:'error', summary: 'Error', detail: error, life: 5000});
              console.log("error: ",error);
              this.viewDialogCopy = false;
              this.blocked = false;
              this.loading = false;
            });
      }
    }
  }

  onSelectUser(){
    //Seleccione el usuario destino
    const foundUser = this.listUsuariosDest.find(element => element.id_usuario === this.selectedUser);
    if(foundUser){
      //valida que el destino este activo en el AD
      this.nombre = foundUser.nombre;
      this.validarCopiarAtributos(foundUser.id_usuario);
      //captura la info
      this.form2.get('name_nuevo').setValue(foundUser.nombre);
      //Seleccione el cargo destino
      const foundCargo = this.listCargos.find(element => element.id_cargo === foundUser.id_cargo);
      if(foundCargo){
        this.selectedCargoNew = foundCargo;
      }else{
        this.selectedCargoNew = null;
      }
      //Seleccione el lugar destino
      const foundLugar = this.listLugares.find(element => element.codigo_sucursal + '' === foundUser.codigo_sucursal + '');
      if(foundLugar){
        this.selectedLugarNew = foundLugar;
      }else{
        this.selectedLugarNew = null;
      }
    }else{
      this.form2.get('name_nuevo').setValue("");
      this.selectedCargoNew = null;
      this.selectedLugarNew = null;
    }
  }

  checkAtributos(): boolean {
    var err = false;
    if(this.listSelectedAtributos){
      this.listSelectedAtributos.length == 0 ? err = true : err = false;
    }else{
      err=true;
    }
    return err;
  }

  public checkError = (controlName: string, errorName: string) => {
    return this.form2.controls[controlName].hasError(errorName);
  }

  public checkErrorCopy = (controlName: string, errorName: string) => {
    return this.form2.controls[controlName].hasError(errorName);
  }

  public checkErrorDrop = (optionSelect) => {
    let valido = false;
    if(optionSelect){
    }else{
      valido = true;      
    }
    return valido;
  }

  public ConfirmedValidator = (control: any, matchingControl: any, errorName: string) => {
    if (control.value === matchingControl.value) {
      return errorName;
    } else {
      return null;
    }
  }
  

}
