import { Component, OnInit, AfterViewChecked, ChangeDetectorRef } from '@angular/core';
import { Form, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { first } from 'rxjs/operators';
import { ConfirmationService, MessageService } from 'primeng/api';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { AdminSicService } from '../../../AdministracionSic/services/admin-sic.service';
//import { RiskService } from '../../../../_services/risk.service';
import {TreeTableModule} from 'primeng/treetable';
import {TreeNode} from 'primeng/api';
import { DatePipe } from '@angular/common';
import * as moment from 'moment';
import { environment } from 'src/environments/environment';


@Component({
  selector: 'app-admin-user',
  templateUrl: './admin-user.component.html',
  styleUrls: ['./admin-user.component.scss']
})
export class AdminUserComponent implements OnInit {

  nameTable: string = 'Users';

  listTable: any = []; //LISTA DE TODOS LOS USUARIOS

  cols: any[] = [];

  atributosNode: TreeNode[] = [];
  listAtributos: any = [];

  listEstados: any = []; //Estados Usuario

  listCargos: any = []; // LISTA DE TODOS LOS CARGOS
  listUsuarioCargo: any[]; // LISTA DE LOS CARGOS ASIGNADOS A UN USUARIO
  listSelectedCargos: any = []; //LISTA DE LOS CARGOS SELECCIONADOS EN EL PickLis
  listEditCargos: any = []; // LISTA DE CARGOS PARA EDITAR

  listCargosTemp: any = []; // LISTA DE TODOS LOS CARGOS TEMPORALES
  listCargosSelTemp: any = []; // LISTA DE TODOS LOS CARGOS TEMPORALES SELECCINADOS PARA ASIGNAR AL USUARIO
  listUsuarioCargoTemp: any[]; // LISTA DE LOS CARGOS TEMPORALES ASIGNADOS A UN USUARIO
  listSelectedCargosTemp: any = []; //LISTA DE LOS CARGOS TEMPORALES SELECCIONADOS EN EL PickLis Y DATATABLE
  listEditCargosTemp: any = []; // LISTA DE CARGOS PARA EDITAR

  listLugares: any = []; // LISTA DE TODOS LOS LUGARES
  listUsuarioLugar: any[]; // LISTA DE LOS LUGARES ASIGNADOS A UN USUARIO
  listSelectedLugar: any = []; //LISTA DE LOS LUGARES SELECCIONADOS EN EL PickLis
  listEditLugar: any = []; // LISTA DE LUGARES PARA EDITAR


  listProcesos: any = []; // LISTA DE TODOS LOS PROCESOS
  listUsuarioProceso: any[]; // LISTA DE LOS PROCESOS ASIGNADOS A UN USUARIO
  listSelectedProceso: any = []; //LISTA DE LOS PROCESOS SELECCIONADOS EN EL PickLis
  listEditProceso: any = []; // LISTA DE PROCESOS PARA EDITAR

  selectedObj: any;
  selectedEstado: any;
  selectedLugar: any;
  selectedLugarTemp: any[] = [];
  selectedProceso: any;
  selectedProcesoTemp: any[] = [];

  selectedValues: any;
  registro : any;
  registro_cargo: any;
  registro_cargo_temp: any;
  registroPermisoCargo : any;

  selectedState: boolean;
  selectedStateCargosTmp: boolean;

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

  viewDialog: boolean = false;
  viewDialogPermisos: boolean = false;
  viewDialogCargo: boolean = false;
  viewDialogCargoTemp: boolean = false;

  isEdit : boolean;
  blocked: boolean;
  hideTxtIdUsuario : boolean;
  loading: boolean;

  disableEstadoDropdown: boolean;

  defaultDate: Date;
  defaultFinDate: Date;
  yearRange: string;
  form1: FormGroup;

  constructor(private messageService: MessageService,
    private confirmationService : ConfirmationService,
    public service:AdminSicService,
    private _formBuilder: FormBuilder,
    private authenticationService: AuthenticationService,
    //public riskService: RiskService,
    private readonly changeDetectorRef: ChangeDetectorRef,
    private miDatePipe: DatePipe) {
    }

    ngOnInit() {
      this.selectedObj = null;
      this.selectedState = false;
      this.selectedStateCargosTmp = false;
      this.listTable = null;
      this.disableEstadoDropdown = false;
      this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
      this.defaultDate = new Date();
      this.defaultFinDate = new Date();
      this.yearRange = this.defaultDate.getFullYear().toString() + ":2999";
      this.selectedLugarTemp = [];
      this.listSelectedCargosTemp = [];
      this.getUsuarios();
      this.getCargos();
      this.getLugares();
      this.getProcesosTotal();
      this.initForms();
    }

    ngAfterViewChecked(): void {
      this.changeDetectorRef.detectChanges();
    }

    initForms() {
      this.form1 = this._formBuilder.group({
        id: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
        name: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(150)]],
        perm1: ['',[]],
        perm2: ['',[]],
        perm3: ['',[]],
        perm4: ['',[]],
        estado: ['', [Validators.required]],
        lugar: ['', [Validators.required]],
        proceso: ['', []],
      });
    }

    getEstados(){
      this.blocked = true;
      this.listEstados = [{"id_estado":"N","nombre":"ACTIVADO"},{"id_estado":"S","nombre":"ELIMINADO"},{"id_estado":"I","nombre":"INHABILITADO"}];
      this.blocked = false;
    }

  listarUsuarioCargo(id_usuario: string) {
    this.listSelectedCargos = [];
    this.service.listUsuarioCargo(id_usuario)
      .pipe(first())
      .subscribe(
        data => {
          this.blocked = false;
          var lista = [];
          var listaLug = [];
          var listaProc = [];
          for (let cargo of data.data) {
            lista.push({ cargo: (cargo.nombre), id_cargo: cargo.id_cargo, codigo_sucursal: cargo.codigo_sucursal, });
            listaLug.push({ nombre: (cargo.sucursal), codigo_sucursal: cargo.codigo_sucursal });
            listaProc.push({ nombre: (cargo.proceso), id_proceso: cargo.id_proceso });
          }

          //var lista = Object.assign([],data.data);
          this.listSelectedCargos = lista;
          this.selectedLugar = listaLug;
          this.selectedProceso = listaProc;
          this.registro.codigo_sucursal = this.listSelectedCargos[0].codigo_sucursal;
          this.registro.id_proceso = this.listSelectedCargos[0].id_proceso;
        },
        error => {
          this.blocked = false;
          console.log('error listUsuarioCargo ', error);
        });
  }

  listarUsuarioCargoTemporal(id_usuario: string) {
    this.listSelectedCargos = [];
    this.service.listUsuarioCargoTemporal(id_usuario)
      .pipe(first())
      .subscribe(
        data => {
          this.blocked = false;
          var listaOrig = [];
          var lista = [];
          for (let cargo of data.data) {
            var cargoTmp = {};
            cargoTmp['id_usuario_cargo']=cargo['id_usuario_cargo'];
            cargoTmp['id_cargo']=cargo['id_cargo'];
            cargoTmp['cargo']=cargo['nombre'];
            cargoTmp['codigo_sucursal']=cargo['codigo_sucursal'];
            cargoTmp['sucursal']=cargo['sucursal'];
            cargoTmp['id_proceso']=cargo['id_proceso'];
            cargoTmp['proceso']=cargo['proceso'];
            cargoTmp['fdesde']=new Date(cargo['fdesde']);
            cargoTmp['fhasta']=new Date(cargo['fhasta']);
            cargoTmp['estado']=cargo['estado'];
            cargoTmp['observacion']=cargo['observacion'];
            //console.log(cargoTmp);
            let cargoTemp2 = Object.assign({},cargoTmp);
            //console.log(cargoTemp2['estado']);
            if(cargoTemp2['estado']==='N' || cargoTemp2['estado']==='I'){
              lista.push(cargoTemp2);
              listaOrig.push(cargoTmp);
              this.listCargosTemp = this.listCargosTemp.filter(val => val.id_cargo !== cargo.id_cargo);
            }
          }
          this.listUsuarioCargoTemp = Object.assign([],listaOrig);
          this.listSelectedCargosTemp = Object.assign([],lista);
          this.registro_cargo_temp["cargos"] = this.listSelectedCargosTemp;
          //console.log(this.listSelectedCargosTemp);
         },
        error => {
          this.blocked = false;
          console.log('error listUsuarioCargoTemporal ', error);
        });
  }

  getUsuarios() {
    this.loading = true;
    this.listTable = [];
    this.blocked = true;
    this.service.listUsuariosCargo()
      .pipe(first())
      .subscribe(
        data => {
          //console.log("USUARIOS: ", data.data);
          this.listTable = data.data;
          this.loading = false;
          this.blocked = false;
        },
        error => {
          this.listTable = [];
          this.blocked = false;
          this.loading = false;
          console.log("ERROOOOOOORRRRRRR: " + error);
        });
  }

  getUsuariosActivados() {
    this.loading = true;
    this.listTable = null;
    this.blocked = true;
    this.service.listUsuariosCargoActivados()
      .pipe(first())
      .subscribe(
        data => {
          //console.log("USUARIOS: ", data.data);
          this.listTable = data.data;
          this.loading = false;
          this.blocked = false;
        },
        error => {
          this.listTable = [];
          this.blocked = false;
          this.loading = false;
          console.log("ERROOOOOOORRRRRRR: " + error);
        });
  }

  openNew() {
    this.initForms();
    this.disableEstadoDropdown = true;
    this.listSelectedCargos = [];
    this.listEstados = this.listEstados = [{"id_estado":"N","nombre":"ACTIVADO"},{"id_estado":"S","nombre":"ELIMINADO"},{"id_estado":"I","nombre":"INHABILITADO"}];
    this.selectedEstado = this.listEstados.find(estado => estado.id_estado === 'N');
    this.listSelectedLugar = [];
    this.selectedLugar = null;
    this.registro = {};
    this.isEdit = false;
    this.hideTxtIdUsuario = false;
    this.selectedPermiso = "1";

    this.viewDialog = true;

  }

  getCargos() {
    this.blocked = true;
    this.listCargos = [];
    this.listSelectedCargos = [];
    this.service.listCargos()
      .pipe(first())
      .subscribe(data => {
          for (let cargo of data.data) {
            var registro_cargo = {};
            registro_cargo['id_cargo'] = cargo.id_cargo;
            registro_cargo['cargo'] = cargo.nombre;
            registro_cargo['estado'] = 'N';
            this.listCargos.push(registro_cargo);
          }
          this.blocked = false;
          this.listCargosTemp = Object.assign([],this.listCargos);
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
    this.listSelectedLugar = [];
    this.service.getSucursales()
      .pipe(first())
      .subscribe(data => {
        //console.log("Lugares:", data);
        if (data.error == 'Ok') {
          for (let lugar of data.data) {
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

  getProcesosTotal() {
    this.listProcesos = null;
    this.service.getProcesosTotal()
      .pipe(first())
      .subscribe(
        data => {
          this.listProcesos = data.data;
        },
        error => {
          this.blocked = false;
          console.log('error listProcesos: ', error);

        });
  }

  onChangeEvent(event: any){
    let id_usuario = this.form1.get('id').value.trim();
    console.log(id_usuario);
    if(id_usuario.length>=5){
      if (this.isEdit){
        this.validarEditar(id_usuario);
      }else{
        if (this.validarUsuarioSIC(id_usuario)){
          this.validarUsuarioAD(id_usuario);
        }else{
          this.validarUsuarioAD(id_usuario);
        }
      }
    }
  }

  validarEditar(id_usuario): any{
    let resultado = false;
    if (!environment.production )
    {
      this.viewDialog = true;
      return true;
    }else{
      this.validarEstadoUsuarioAD(id_usuario).then(resp => {
          //console.log("respuesta",resp);
          switch(resp){
            case "0": //Usuario no existe en AD o no se pudo contactar al AD
              //this.messageService.add({ severity: 'error', summary: 'Verificación de Usuario: ' + id_usuario, detail: 'Active Directory - Usuario no disponible', life: 5000 });
              let user0 = {"id_usuario":id_usuario, "nombre":this.form1.get('name').value.trim().toUpperCase(),"estado":"S"};
              this.cambiarEstadoByAD(user0,user0.estado); //Elimina el usuario
              this.viewDialog=false;
              this.blocked=false;
              break;
            case "1": //Procesamiento normal
              this.viewDialog = true;
              return true;
            case "2": //Usuario bloqueado
              //this.messageService.add({ severity: 'error', summary: 'Verificación de Usuario: ' + id_usuario, detail: 'Active Directory - Usuario bloqueado', life: 5000 });
              let user1 = {"id_usuario":id_usuario, "nombre":this.form1.get('name').value.trim().toUpperCase(),"estado":"S"};
              this.cambiarEstadoByAD(user1,user1.estado); //Inhabilita el usuario
              this.viewDialog=false;
              this.blocked=false;
              break;
            case "3": //Usuario expirado
              //this.messageService.add({ severity: 'error', summary: 'Verificación de Usuario: ' + id_usuario, detail: 'Active Directory - Usuario expirado', life: 5000 });
              let user2 = {"id_usuario":id_usuario, "nombre":this.form1.get('name').value.trim().toUpperCase(),"estado":"S"};
              this.cambiarEstadoByAD(user2,user2.estado); //Elimina el usuario
              this.viewDialog=false;
              this.blocked=false;
              break;
          }
      });
    }
    return resultado;
  }

  validarAccion(user,estado): any{
    let resultado = false;
    if (!environment.production )
    {
      this.cambiarEstadoByAD(user,estado); //Procesa accion normal sobre el usuario
      return true;
    }else{
      this.validarEstadoUsuarioAD(user.id_usuario).then(resp => {
          //console.log("respuesta",resp);
          switch(resp){
            case "0": //Usuario no existe en AD o no se pudo contactar al AD
              //this.messageService.add({ severity: 'error', summary: 'Verificación de Usuario: ' + user.id_usuario, detail: 'Active Directory - Usuario no disponible', life: 5000 });
              let user0 = {"id_usuario":user.id_usuario, "nombre":user.nombre.trim().toUpperCase(),"estado":"S"};
              this.cambiarEstadoByAD(user0,user0.estado); //Procesa accion normal sobre el usuario
              break;
            case "1": //Procesamiento normal
              this.cambiarEstadoByAD(user,estado); //Procesa accion normal sobre el usuario
              return true;
            case "2": //Usuario bloqueado
              //this.messageService.add({ severity: 'error', summary: 'Verificación de Usuario: ' + user.id_usuario, detail: 'Active Directory - Usuario bloqueado', life: 5000 });
              let user1 = {"id_usuario":user.id_usuario, "nombre":user.nombre.trim().toUpperCase(),"estado":"S"};
              this.cambiarEstadoByAD(user1,user1.estado); //Inhabilita el usuario
              break;
            case "3": //Usuario expirado
              //this.messageService.add({ severity: 'error', summary: 'Verificación de Usuario: ' + id_usuario, detail: 'Active Directory - Usuario expirado', life: 5000 });
              let user2 = {"id_usuario":user.id_usuario, "nombre":user.nombre.trim().toUpperCase(),"estado":"S"};
              this.cambiarEstadoByAD(user2,user2.estado); //Elimina el usuario
              break;
          }
      });
    }
    return resultado;
  }

  validarEditarCargosTemp(id_usuario): any{
    let resultado = false;
    if (!environment.production )
    {
      this.viewDialogCargoTemp = true;
      return true;
    }else{
      this.validarEstadoUsuarioAD(id_usuario).then(resp => {
          //console.log("respuesta",resp);
          switch(resp){
            case "0": //Usuario no existe en AD o no se pudo contactar al AD
              //this.messageService.add({ severity: 'error', summary: 'Verificación de Usuario: ' + id_usuario, detail: 'Active Directory - Usuario no disponible', life: 5000 });
              let user0 = {"id_usuario":id_usuario, "nombre":this.nombre,"estado":"S"};
              this.cambiarEstadoByAD(user0,user0.estado); //Procesa accion normal sobre el usuario
              this.viewDialogCargoTemp=false;
              this.blocked=false;
              break;
            case "1": //Procesamiento normal
              this.viewDialogCargoTemp = true;
              return true;
            case "2": //Usuario bloqueado
              //this.messageService.add({ severity: 'error', summary: 'Verificación de Usuario: ' + id_usuario, detail: 'Active Directory - Usuario bloqueado', life: 5000 });
              var nombre = this.nombre;
              if(nombre){
              }else{
                nombre = this.form1.get('name').value.trim().toUpperCase();
              }
              let user1 = {"id_usuario":id_usuario, "nombre":nombre,"estado":"S"};
              this.cambiarEstadoByAD(user1,user1.estado); //Inhabilita el usuario
              this.viewDialogCargoTemp=false;
              this.blocked=false;
              break;
            case "3": //Usuario expirado
              //this.messageService.add({ severity: 'error', summary: 'Verificación de Usuario: ' + id_usuario, detail: 'Active Directory - Usuario expirado', life: 5000 });
              var nombre = this.nombre;
              if(nombre){
              }else{
                nombre = this.form1.get('name').value.trim().toUpperCase();
              }
              let user2 = {"id_usuario":id_usuario, "nombre":nombre,"estado":"S"};
              this.cambiarEstadoByAD(user2,user2.estado); //Elimina el usuario
              this.viewDialogCargoTemp=false;
              this.blocked=false;
              break;
          }
      });
    }
    return resultado;
  }

  validarUsuarioSIC(id_usuario):any{
    this.service.getSICUser(id_usuario)
          .pipe(first())
          .subscribe(
            data => {
              var userData = data.data;
              if(userData){
                console.log(userData);
                if(userData["estado"]!=="S"){
                  let fechaParse = moment(userData["fhasta"],"DD/MM/YYYY HH:mm:ss");
                  let fechaExpira = fechaParse.toDate();
                  let fechaActual = new Date();
                  if(fechaExpira<fechaActual){
                    this.messageService.add({ severity: 'error', summary: 'Verificación de Usuario: ' + id_usuario, detail: 'SIC - Usuario expirado.', life: 5000 });
                    this.viewDialog = false;
                    this.blocked = false;
                    return false;
                  }else{
                    this.messageService.add({ severity: 'error', summary: 'Validación de Usuario: ' + id_usuario, detail: 'Usuario ya existe en el SIC.', life: 5000 });
                    let nombre = userData["nombre"] + '';
                    this.form1.get('name').setValue(nombre.toUpperCase());
                    this.viewDialog = false;
                    this.blocked = false;
                    return false;
                  }
                }else{
                  this.messageService.add({ severity: 'error', summary: 'Verificación de Usuario: ' + id_usuario, detail: 'Usuario inactivo - ya existe en el SIC.', life: 5000 });
                  this.viewDialog = false;
                  this.blocked = false;
                  return false;
                }
              }else{ //Usuario no existe en el SIC
                this.blocked = false;
                return true;
              }
            },
            error => {
              this.blocked = false;
              console.log('error getSICUser', error);
              return false;
            });

  }

  validarUsuarioAD(id_usuario):any{
    this.service.getADUser(id_usuario)
          .pipe(first())
          .subscribe(
            data => {
              var userData = data.data;
              if(userData){
                //console.log(userData);
                if(userData["active"]==="true"){
                  let fechaParse = moment(userData["accountExpires"],"DD/MM/YYYY HH:mm:ss");
                  let fechaExpira = fechaParse.toDate();
                  let fechaActual = new Date();
                  if(fechaExpira<fechaActual){
                    this.messageService.add({ severity: 'error', summary: 'Verificación de Usuario: ' + id_usuario, detail: 'Active Directory - Usuario expirado.', life: 5000 });
                    this.viewDialog = false;
                    this.blocked = false;
                    return false;
                  }else{
                    this.messageService.add({ severity: 'success', summary: 'Validación de Usuario: ' + id_usuario, detail: 'Usuario encontrado en Active Directory.', life: 5000 });
                    this.form1.get('name').setValue(userData["name"].toUpperCase());
                    this.blocked = false;
                    return true;
                  }
                }else{
                  this.messageService.add({ severity: 'error', summary: 'Verificación de Usuario: ' + id_usuario, detail: 'Active Directory - Usuario inactivo.', life: 5000 });
                  this.viewDialog = false;
                  this.blocked = false;
                  return false;
                }
              }else{ //Usuario no existe en el AD
                this.messageService.add({ severity: 'error', summary: 'Verificación de Usuario: ' + id_usuario, detail: 'Active Directory - ' + data.mensaje + ' (No existe).', life: 5000 });
                this.viewDialog = false;
                this.blocked = false;
                return false;
              }
            },
            error => {
              this.blocked = false;
              this.viewDialog = false;
              console.log('error getADUser', error);
              return false;
            });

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
                    this.messageService.add({ severity: 'error', summary: 'Verificación de Usuario: ' + id_usuario, detail: 'Active Directory - Usuario expirado.', life: 7000 });
                    return "3";
                  }else{
                    return "1";
                  }
                }else{
                  this.messageService.add({ severity: 'error', summary: 'Verificación de Usuario: ' + id_usuario, detail: 'Active Directory - Usuario inactivo.', life: 7000 });
                  return "2";
                }
              }else{ //Usuario no existe en el AD
                this.messageService.add({ severity: 'error', summary: 'Verificación de Usuario: ' + id_usuario, detail: 'Active Directory - Usuario no existe.', life: 7000 });
                return "0";
              }
            },
            error => {
              console.log('error getADUser', error);
              return "0";
            });

  }

  handleChange(e: any){
    this.getUsuarios();
  }

  handleChangeCargosTemp(e: any){
    this.getUsuarios();
  }

  hideDialog(){
    this.viewDialog=false;
  }

  hideDialogCargo(){
    this.viewDialogCargo=false;
    //this.initList();
  }

  hideDialogCargoTemp(){
    this.viewDialogCargoTemp=false;
    this.listSelectedCargosTemp=[];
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

  selectAction(){
    for(let elem of this.listCargosSelTemp){
      let existe = false;
      for(let selCargo of this.listSelectedCargosTemp){
          if (selCargo.id_cargo === elem.id_cargo) {
            existe = true;
            break;
          }
      }
      if(!existe){
        var cargo = {};
        cargo["id_cargo"]=elem.id_cargo;
        cargo["cargo"]=elem.cargo;
        cargo["codigo_sucursal"]='';
        cargo["fdesde"]=this.defaultDate;
        this.defaultFinDate.setDate(this.defaultFinDate.getDate()+7); //Minimo 7 días
        //fechaFin.setMonth(fechaFin.getMonth()+1);
        //cargo["fhasta"]=new Date("2999-12-31");
        cargo["fhasta"]=new Date("2999-12-31");
        cargo["observacion"]=elem.observacion;
        var listaCopy = Object.assign([],this.listSelectedCargosTemp);
        listaCopy.push(cargo);
        setTimeout(() => {
          this.listCargosTemp = this.listCargosTemp.filter(val => val.id_cargo !== elem.id_cargo);
          this.listSelectedCargosTemp = Object.assign([],listaCopy);
        }, 500);
      }
    }
  }

  deSelectAction(){
    //console.log(this.selectedObj);
    let i = this.listSelectedCargosTemp.indexOf(this.selectedObj);
    let cargoRemove = this.listSelectedCargosTemp.splice(i,1);
    //Cargar los cargos seleccionados anteriormente
    this.listCargosTemp = Object.assign([],this.listCargos);
    for(let elem of this.listSelectedCargosTemp){
      this.listCargosTemp = this.listCargosTemp.filter(val => val.id_cargo !== elem.id_cargo);
    }
    this.listCargosSelTemp = []; //vacia los seleccionados
  }

  async openEdit(registro: any) {

    this.isEdit = true;
    this.registro = registro;
    this.disableEstadoDropdown = true;
    this.hideTxtIdUsuario = true;

    this.selectedPermiso = String(registro.permisos_documentos);

    this.form1.get('id').setValue(registro.id_usuario.trim());
    this.form1.get('name').setValue(registro.nombre.toUpperCase());
    this.listSelectedCargos = [];
    this.listSelectedCargos.push({ 'id_cargo':registro.id_cargo, 'cargo': registro.cargo });
    this.listCargos = this.listCargos.filter(val => val.id_cargo !== registro.id_cargo);
    this.listEstados = this.listEstados = [{"id_estado":"N","nombre":"ACTIVADO"},{"id_estado":"S","nombre":"ELIMINADO"},{"id_estado":"I","nombre":"INHABILITADO"}];
    this.selectedEstado = this.listEstados.find(estado => estado.id_estado === registro.estado);
    this.selectedLugar = this.listLugares.find(lugar => lugar.codigo_sucursal === (registro.codigo_sucursal + ''));
    this.selectedProceso = this.listProcesos.find(proc => proc.id_proceso === (registro.id_proceso+''));
    //console.log("listLugares",this.listLugares);
    //console.log("selectedLugar",this.selectedLugar);
    //console.log("selectedEstado",this.selectedEstado);
    //console.log("Registro:",registro);

    //Valida la edición de Usuario
    this.validarEditar(registro.id_usuario.trim());
  }

  editCargoTemporal(element){
    this.defaultDate = new Date();
    this.id = element.id_usuario.trim();
    this.nombre = element.nombre.toUpperCase();
    //Cargar los cargos seleccionados anteriormente
    this.listCargosTemp = Object.assign([],this.listCargos);
    this.registro_cargo_temp = { 'id_usuario':element.id_usuario.trim(), 'usuario': element.nombre.toUpperCase(), 'cargos': this.listSelectedCargosTemp, 'usuario_creacion': this.currentUser.username };
    this.listarUsuarioCargoTemporal(element.id_usuario.trim());
    //console.log('Datos de cargos: ', listadoCargos);
    this.validarEditarCargosTemp(this.id);
  }

  save() {

    this.form1.get('id').setValue(this.form1.get('id').value.trim());
    this.form1.get('name').setValue(this.form1.get('name').value.trim().toUpperCase());

    if (this.form1.invalid || this.checkCargos() === true) {
      this.viewDialog = false;
      this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000 });
      this.viewDialog = true;
    }
    else {
      this.blocked = true;
      this.registro.usuario_creacion = this.currentUser.username;
      let id_user = "" + this.form1.get('id').value;
      let user = "" + this.form1.get('name').value;
      this.registro.id_usuario = id_user.trim();
      this.registro.usuario = user.toUpperCase();
      this.registro.eliminado = 'N';
      this.registro.estado = this.selectedEstado.id_estado;
      this.registro.permiso = this.selectedPermiso;

      this.listSelectedCargos[0].codigo_sucursal = this.selectedLugar.codigo_sucursal;
      this.listSelectedCargos[0].id_proceso = this.selectedProceso.id_proceso;
      //vaciar lista
      this.listEditCargos = [];

      if (this.isEdit) {

        //Verifica se cambio el lugar de trabajo
        if (this.registro.id_cargo === this.listSelectedCargos[0].id_cargo) {
        //console.log("Registro",this.registro);
        //console.log("Selected Cargo",this.listSelectedCargos);
          if(this.registro.codigo_sucursal === this.listSelectedCargos[0].codigo_sucursal && this.registro.id_proceso === this.listSelectedCargos[0].id_proceso){
            this.listEditCargos = [];
          }else{
            console.log("Proceso seleccionado",this.selectedProceso);
            for (let seleccionado of this.listSelectedCargos) {
                seleccionado.accion = 3; // CARGOS QUE SE DEBEN ACTUALIZAR EN LA T_USUARIO_CARGO
                seleccionado.permanente = 1;
                seleccionado.estado='N';
                seleccionado.codigo_sucursal = this.selectedLugar.codigo_sucursal;
                seleccionado.id_proceso = this.selectedProceso.id_proceso;
                this.listEditCargos.push(seleccionado);
             }
          }
        } else {

          // CARGO A ELIMINAR
          if (this.listSelectedCargos[0].id_cargo !== this.registro.id_cargo) {
            if(this.registro.id_cargo!=null){
              let original = {};
                original["accion"] = 2;// CARGOS QUE SE DEBEN ELIMINAR DE LA T_USUARIO_CARGO
                original["id_cargo"] = this.registro.id_cargo;
                original["permanente"] = 1;
                original["codigo_sucursal"] = this.registro.codigo_sucursal;
                original["id_proceso"] = this.registro.id_proceso;
                original["estado"]='S';
                this.listEditCargos.push(original);
            }
          }

          // CARGO A INSERTAR
          if (this.registro.id_cargo !== this.listSelectedCargos[0].id_cargo) {
              let seleccionado = {};
              seleccionado["accion"] = 1; // CARGOS QUE SE DEBEN INSERTAR EN LA T_USUARIO_CARGO
              seleccionado["id_cargo"] = this.listSelectedCargos[0].id_cargo;
              seleccionado["permanente"] = 1;
              seleccionado["codigo_sucursal"] = this.selectedLugar.codigo_sucursal;
              seleccionado["id_proceso"] = this.selectedProceso.id_proceso;
              seleccionado["estado"]='N';
              this.listEditCargos.push(seleccionado);
            }
       }

        var registro = Object.assign({},this.registro);
        registro.cargos = this.listEditCargos;

        console.log("Editar: ", registro);

        this.service.editUsuario(registro)
          .subscribe(
            data => {
              this.blocked = false;
              //console.log(data);
              this.viewDialog = false;
              this.getUsuarios();
              this.messageService.add({ severity: 'success', summary: 'Ok', detail: data.mensaje, life: 5000 });
            },
            error => {
              this.blocked = false;
              this.getUsuarios();
              console.log("error: ", error);
              this.viewDialog = false;
            });

      } else {

        var registro = Object.assign({},this.registro);
        registro.cargos = this.listSelectedCargos;

        console.log("Guardar: ", registro);

        this.service.saveUsuario(registro).subscribe(
          data => {
            this.blocked = false;
            this.viewDialog = false;
            this.getUsuarios();
            this.messageService.add({ severity: 'success', summary: 'Ok', detail: data.mensaje, life: 5000 });
          },
          error => {
            this.blocked = false;
            console.log("error: ", error);
            this.viewDialog = false;
          }
        );
      }
    }
  }

  saveCargosTemp(){

    // Guardamos la referencia la tabla del formulario en una variable.
    var isInvalid = false;
    for(let cargoTemp of this.listSelectedCargosTemp){
      //console.log("codigo_sucursal",cargoTemp["codigo_sucursal"]);
      if(cargoTemp["codigo_sucursal"]===""){
        isInvalid = true;
        break;
      }
      //console.log("fdesde",cargoTemp["fdesde"]);
      if(cargoTemp["fdesde"]===""){
        isInvalid = true;
        break;
      }
      //console.log("fhasta",cargoTemp["fhasta"]);
      if(cargoTemp["fhasta"]===""){
        isInvalid = true;
        break;
      }
      var fechasValidas = cargoTemp["fhasta"]>cargoTemp["fdesde"];
      //console.log(fechasValidas);
      if (!fechasValidas) {
        isInvalid = true;
        break;
      }

      var motivo = cargoTemp["observacion"];
      //console.log("observacion",motivo);
      if ( motivo == null || motivo == undefined || motivo == "null" || motivo == "undefined") {
        isInvalid = true;
        break;
      }else{
        if(motivo===""){
          isInvalid = true;
          break;
        }
      }
    }

    if (isInvalid) {
    //if (isInvalid || this.checkCargosTemp()) {
      this.viewDialogCargoTemp = false;
      this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000 });
      this.viewDialogCargoTemp = true;
    }
    else {

      if (JSON.stringify(this.listUsuarioCargoTemp) === JSON.stringify(this.listSelectedCargosTemp)) {
        this.listEditCargosTemp = [];
      }else{
        this.blocked = true;
        this.listEditCargosTemp = [];

        // CARGOS A ELIMINAR
        //console.log(JSON.stringify(this.listUsuarioCargoTemp));
        for (let original of this.listUsuarioCargoTemp) {
          //console.log(original);
          //let i = this.listSelectedCargosTemp.indexOf(original);
          let i = -1;
          for(let r in this.listSelectedCargosTemp){
            if(this.listSelectedCargosTemp[r].id_cargo === original.id_cargo){
              i=Number(r);
              break;
            }
          }
          if (i === -1) {
            let copySel = Object.assign({},original);
            copySel.accion = 2; // CARGOS QUE SE DEBEN ELIMINAR DE LA T_USUARO_CARGO
            copySel.fdesde = this.miDatePipe.transform(original.fdesde,"dd-MM-yyyy HH:mm:ss");
            copySel.fhasta = this.miDatePipe.transform(original.fhasta,"dd-MM-yyyy HH:mm:ss");
            copySel.observacion = original.observacion;
            this.listEditCargosTemp.push(copySel);
          }
        }

        // CARGOS A INSERTAR
        for (let seleccionado of this.listSelectedCargosTemp) {
          //console.log(seleccionado);
          //let i = this.listUsuarioCargoTemp.indexOf(seleccionado);
          let i = -1;
          for(let r in this.listUsuarioCargoTemp){
            if(this.listUsuarioCargoTemp[r].id_cargo === seleccionado.id_cargo){
              i=Number(r);
              break;
            }
          }
          if (i === -1) {
            let copySel = Object.assign({},seleccionado);
            copySel.accion = 1; // CARGOS QUE SE DEBEN INSERTAR EN LA T_CARGO_ATRIBUTO
            copySel.codigo_sucursal = seleccionado["codigo_sucursal"];
            copySel.id_proceso = seleccionado["id_proceso"];
            copySel.fdesde = this.miDatePipe.transform(seleccionado.fdesde,"dd-MM-yyyy HH:mm:ss");
            copySel.fhasta = this.miDatePipe.transform(seleccionado.fhasta,"dd-MM-yyyy HH:mm:ss");
            copySel.observacion = seleccionado.observacion;
            this.listEditCargosTemp.push(copySel);
          }else{ //Verifica si hubo cambios
            let copySel = Object.assign({},seleccionado);
            copySel.accion = 3; // CARGOS QUE SE DEBEN ACTUALIZAR EN LA T_USURIO_CARGO
            copySel.codigo_sucursal = seleccionado["codigo_sucursal"];
            copySel.id_proceso = seleccionado["id_proceso"];
            copySel.fdesde = this.miDatePipe.transform(seleccionado.fdesde,"dd-MM-yyyy HH:mm:ss");
            copySel.fhasta = this.miDatePipe.transform(seleccionado.fhasta,"dd-MM-yyyy HH:mm:ss");
            copySel.observacion = seleccionado.observacion;
            //console.log(copySel);
            this.listEditCargosTemp.push(copySel);
          }
        }



      }

      console.log(this.listEditCargosTemp);

      this.registro_cargo_temp.id_usuario = this.id.trim();
      this.registro_cargo_temp.usuario_creacion = this.currentUser.username;
      this.registro_cargo_temp.cargos = this.listEditCargosTemp;

      this.service.editUsuarioCargosTemp(this.registro_cargo_temp)
        .subscribe(
          data => {
            this.blocked = false;
            //console.log(data);
            this.messageService.add({ severity: 'success', summary: 'Ok', detail: data.mensaje, life: 5000 });
            this.viewDialogCargoTemp = false;
            this.getUsuarios();
          },
          error => {
            this.blocked = false;
            console.log("error: ", error);
            this.viewDialogCargoTemp = false;
          });
    }

  }

  cambiarEstado(usuario: any,estado: string){
    console.log(usuario);
    const msg = '' + estado==='S'?'Elimnar':estado==='I'?'Inhabilitar':'';
    const data = {'id_usuario':usuario.id_usuario.trim(),'usuario_actualiza':this.currentUser.username,'estado':estado,'fhasta':this.miDatePipe.transform(usuario.fhasta,'dd-MM-yyyy HH:mm:ss')};
    this.confirmationService.confirm({
      message: 'Esta seguro de ' + msg + ' el Usuario: ' + usuario.id_usuario.trim() + ' - ' + usuario.nombre.toUpperCase() + '?',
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

  cambiarEstadoByAD(usuario: any,estado: string){
    console.log(usuario);
    const msg = '' + estado==='S'?'Eliminar':estado==='I'?'Inhabilitar':'Habilitar';
    const data = {'id_usuario':usuario.id_usuario.trim(),'usuario_actualiza':this.currentUser.username,'estado':estado,'fhasta':this.miDatePipe.transform(usuario.fhasta,'dd-MM-yyyy HH:mm:ss')};
    this.confirmationService.confirm({
      message: 'Esta seguro de ' + msg + ' el Usuario: ' + usuario.id_usuario.trim() + ' - ' + usuario.nombre.toUpperCase() + '?',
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

  deleteUsuario(usuario: any,estado: string){
    this.blocked = true;
    console.log(usuario);
    const data = {'id_usuario':usuario.id_usuario.trim(),'usuario_actualiza':this.currentUser.username,'estado':estado,'fhasta':this.miDatePipe.transform(usuario.fhasta,'dd-MM-yyyy HH:mm:ss')};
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

  onChangeLugar(event,cargo,fila){
    if ( event == null || event == undefined || event == "null" || event == "undefined") {
    }else{
      var dato = event.value;
      if (typeof dato !== 'undefined' && dato !== null && dato.hasOwnProperty('codigo_sucursal')) {
        this.listSelectedCargosTemp[fila]["codigo_sucursal"] = dato["codigo_sucursal"];
      }
    }
  }

  onSelectFDesde(event,cargo,fila){
    if ( event == null || event == undefined || event == "null" || event == "undefined") {
    }else{
      var dato = event.value;
      //const fechaFormateada = this.miDatePipe.transform(dato, 'dd/MM/yyyy HH:mm:ss');
      this.listSelectedCargosTemp[fila]["fdesde"] = dato;
    }
  }

  onSelectFHasta(event,cargo,fila){
    if ( event == null || event == undefined || event == "null" || event == "undefined") {
    }else{
      var dato = event.value;
      //const fechaFormateada = this.miDatePipe.transform(dato, 'dd/MM/yyyy HH:mm:ss');
      if (dato.getFullYear()==2999 && dato.getMonth()+1==12 && dato.getDate()==31 ){
        dato.setHours(0);
        dato.setMinutes(0);
        dato.setSeconds(0);
        dato.setMilliseconds(0);
      }

    }
  }

  onChangeMotivo(event,cargo,fila){
    if ( event == null || event == undefined || event == "null" || event == "undefined") {
    }else{
      var dato = event.value;
      this.listSelectedCargosTemp[fila]["observacion"] = dato;
    }
  }

  public checkError = (controlName: string, errorName: string) => {
    return this.form1.controls[controlName].hasError(errorName);
  }

  public checkErrorTemp = (control: FormControl, errorName: string) => {
    if(control.value==""){
    //if (typeof control !== 'undefined' && control !== null && control.hasOwnProperty('value')) {
      return true;
    }
  }

  checkCargos(): boolean {
    var err = false;
    this.listSelectedCargos.length == 0 ? err = true : err = false;
    return err;
  }

  checkCargosTemp(): boolean {
    var err = false;
    this.listSelectedCargosTemp.length == 0 ? err = true : err = false;
    return err;
  }

  public ConfirmedValidatorFecha = (control: any, matchingControl: any, errorName: string) => {
    if (control.value >= matchingControl.value) {
      return errorName;
    } else {
      return null;
    }
  }

}
