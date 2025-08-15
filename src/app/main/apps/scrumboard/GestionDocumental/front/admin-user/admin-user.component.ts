import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ConfirmationService, MessageService } from 'primeng/api';
import { first } from 'rxjs/operators';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { ListDocsService } from '../../servicios/list-docs.service';
import { RiskService } from '../../../../_services/risk.service';


@Component({
  selector: 'app-admin-user',
  templateUrl: './admin-user.component.html',
  styleUrls: ['./admin-user.component.scss'],
})
export class AdminUserComponent implements OnInit {

  nameTable: string = 'Usuarios';
  id: string = "";
  name: string = "";
  userSelected: string = "";
  selectedCargo: string = "";
  selectedTipoDoc: string = "";
  selectedCorreo: string = "";
  
  listTable: any = []; //LISTA DE TODOS LOS USUARIOS
  listRoles: any = []; // LISTA DE TODOS LOS ROLES
  listSelectedRoles: any = []; //LISTA DE LOS ROLES SELECCIONADOS EN EL PickList
  listEditRoles: any = []; // LISTA DE ROLES PARA EDITAR
  listCargos: any = []; // LISTA DE TODOS LOS CARGOS
  listSelectedCargos: any = []; //LISTA DE LOS CARGOS SELECCIONADOS EN EL PickList
  listEditCargos: any = []; // LISTA DE CARGOS PARA EDITAR
  
  listTipoDocumentos: any[]; // LISTA DE TIPOS DOCUMENTOS
  listSelectedTipoDocumentos: any[]; // LISTA DE LOS TIPOS DE DOCUMENTOS SELECCIONADOS EN EL PickList
  listSelectedPermisos: any[]; // LISTA DE LOS PERMISOS SELECCIONADOS EN EL PickList
  listUsuarioCargo: any[]; // LISTA DE LOS CARGOS ASIGNADOS A UN USUARIO
  listUsuarioPermisos: any[]; // LISTA DE LOS PERMISOS ASIGNADOS A UN USUARIO

  listLugares: any = []; // LISTA DE TODOS LOS LUGARES
  listUsuarioLugar: any[]; // LISTA DE LOS LUGARES ASIGNADOS A UN USUARIO
  selectedLugar: any = []; //LISTA DE LOS LUGARES SELECCIONADOS EN EL PickLis
  listEditLugar: any = []; // LISTA DE LUGARES PARA EDITAR

  listProcesos: any[]; // LISTA DE PROCESOS
  listUsuarioProcesos: any[]; // LISTA DE PROCESOS
  selectedProceso: any[]; //LISTA DE LOS PROCESOS SELECCIONADOS EN EL PickList
  listEditProcesos: any = []; // LISTA DE LUGARES PARA EDITAR

  selectedPermiso: string = "1";

  perm1: string = "";
  perm2: string = "";
  perm3: string = "";
  perm4: string = "";


  selectedObj: any;
  procesos: any;
  registro: any;
  registro_rol: any;
  registro_cargo: any;
  currentUser: any;
  adminUser: any;

  totalRecords: number = 0;
  first: number = 0;
  last: number = 0;

  viewDialog: boolean = false;
  viewDialogRoles: boolean = false;
  viewDialogPermisos: boolean = false;
  viewDialogProcess: boolean = false;
  hideBtnSave: boolean = false;
  isEdit: boolean;
  blocked: boolean;
  loading: boolean;
  hideTxtIdUsuario: boolean;
  submitted: boolean;

  form1: FormGroup;
  formRol: FormGroup;

  checkedMain: boolean = false;
  checkedSIC: boolean = false;
  checkedData: boolean = false;
  checkedQuejas: boolean = false;


  constructor(private messageService: MessageService,
    private confirmationService: ConfirmationService,
    private _formBuilder: FormBuilder,
    public service: ListDocsService,
    public riskService: RiskService,
    private authenticationService: AuthenticationService) { }

  ngOnInit(): void {
    this.loading = true;
    this.hideTxtIdUsuario = false;
    this.adminUser = 'etene';
    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
    this.registro = {};
    this.initForms();
    this.initList();
  }

  initForms() {
    this.form1 = this._formBuilder.group({
      id: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(150)]],
      perm1: [''],
      perm2: [''],
      perm3: [''],
      perm4: [''],
    });
  }

  initList() {
    this.selectedObj = null;
    this.procesos = null;
    this.listTable = null;
    this.listRoles = null;
    this.listCargos = null;
    this.listSelectedRoles = null;
    this.listSelectedCargos = null;
    this.selectedProceso = null;
    this.selectedLugar = null;
    this.listSelectedTipoDocumentos = null;
    this.listEditRoles = null;
    this.listEditCargos = null;
    this.listEditProcesos = null;
    this.loading = true;
    this.getLugares();
    this.getProcesosTotal();
    this.getUsuarios();
    //this.getRoles();
    //this.getCargos();
    this.hideTxtIdUsuario = false;
  }

  /*loadTable(event : LazyLoadEvent) {
    console.log('este es el evento:', event);
    this.loading = true;
    this.getUsuarios();
  }*/

  openNew() {
    this.initForms();
    this.listSelectedRoles = [];
    this.listSelectedCargos = [];
    this.registro = {};
    this.isEdit = false;
    this.viewDialog = true;
    this.hideTxtIdUsuario = false;
  }

  openEdit(registro: any) {
    this.listSelectedRoles = [];
    this.listSelectedCargos = [];
    this.listEditRoles = [];
    this.listEditCargos = [];
    this.isEdit = true;
    this.viewDialog = true;
    this.registro = registro;
    this.hideTxtIdUsuario = true;

    console.log("permiso", registro.permiso);

    switch (registro.permiso) {
      case "1": {
        this.selectedPermiso = "1";
        break;
      }
      case "2": {
        this.selectedPermiso = "2";
        break;
      }
      case "3": {
        this.selectedPermiso = "3";
        break;
      }
      case "4": {
        this.selectedPermiso = "4";
        break;
      }
      default: {
        //statements; 
        break;
      }
    }


    this.form1.get('id').setValue(registro.id_usuario);
    this.form1.get('name').setValue(registro.usuario);

    for (let role of registro.roles) {
      this.listSelectedRoles.push(role);
      this.listRoles = this.listRoles.filter(val => val.id_rol !== role.id_rol);
    }

    for (let cargo of registro.cargos) {
      this.listSelectedCargos.push(cargo);
      this.listCargos = this.listCargos.filter(val => val.id_cargo !== cargo.id_cargo);
    }
  }

  openRoles(registro: any) {
    this.listSelectedRoles = [];
    this.listEditRoles = [];
    this.isEdit = true;
    this.viewDialogRoles = true;
    this.registro = registro;
    this.hideTxtIdUsuario = true;

    console.log("roles", registro.roles);

    for (let role of registro.roles) {
      this.listSelectedRoles.push(role);
      this.listRoles = this.listRoles.filter(val => val.id_rol !== role.id_rol);
    }
  }

  openProcess(registro: any) {
    this.isEdit = true;
    this.registro = registro;
    this.getProcesosUsuario(registro.id_usuario);
    this.selectedCorreo = registro.correo;
    this.viewDialogProcess = true;
    console.log("registro", registro);
  }

  openPermisos(registro: any) {
    this.listSelectedPermisos = [];
    this.listSelectedTipoDocumentos = [];
    this.userSelected = registro.id_usuario;
    this.listarUsuarioCargos(registro.id_usuario);
    this.listarUsuarioPermisos(registro.id_usuario);
    this.viewDialogPermisos = true;
    this.submitted = false;
    this.selectedCargo = "";
    this.selectedTipoDoc = "";
  }

  deleteRegistro(registro: any) {
    registro.usuario_creacion = this.currentUser.username;
    //console.log("Eliminar: ", registro);
    this.confirmationService.confirm({
      message: 'Esta seguro de eliminar el usuario?',
      header: 'Confirmación',
      icon: 'pi-unlock',
      accept: () => {
        this.blocked = true;
        this.service.deleteUsuario(registro)
          .subscribe(
            data => {
              this.blocked = false;
              //console.log(data);
              this.viewDialog = false;
              this.messageService.add({ severity: 'success', summary: 'Ok', detail: data.mensaje, life: 5000 });
              this.initList();
            },
            error => {
              this.blocked = false;
              console.log("error: ", error);
              this.viewDialog = false;
            });
      }
    });
  }

  getUsuarios() {
    this.listTable = null;
    this.blocked = true;
    this.service.listUsuarios()
      .pipe(first())
      .subscribe(
        data => {
          //console.log("USUARIOS: ", data.data);
          this.listTable = data.data;
          this.loading = false;
          this.getRoles();
          this.listarTipoDocumentos();
        },
        error => {
          this.listTable = [];
          this.blocked = false;
          this.loading = false;
          console.log("ERROOOOOOORRRRRRR: " + error);
        });
  }

  getRoles() {
    this.blocked = true;
    this.listRoles = [];
    this.service.listRoles()
      .pipe(first())
      .subscribe(
        data => {
          for (let role of data.data.items) {
            this.registro_rol = {};
            this.registro_rol.id_rol = role.id_rol;
            this.registro_rol.rol = role.nombre;
            this.listRoles.push(this.registro_rol);
          }
          this.getCargos();
        },
        error => {
          this.listRoles = [];
          this.blocked = false;
          console.log("ERROOOOOOORRRRRRR: " + error);
        });
  }

  getCargos() {
    this.blocked = true;
    this.listCargos = [];
    this.service.listCargos()
      .pipe(first())
      .subscribe(
        data => {
          for (let cargo of data.data) {
            this.registro_cargo = {};
            this.registro_cargo.id_cargo = cargo.id_cargo;
            this.registro_cargo.cargo = cargo.nombre;
            this.listCargos.push(this.registro_cargo);
          }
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
    this.selectedLugar = [];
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

  getProcesosUsuario(user: string) {
    this.listUsuarioProcesos = null;
    this.service.getProcesosUsuario(user)
      .pipe(first())
      .subscribe(
        data => {
          this.listUsuarioProcesos = Object.assign([],data.data);
          this.registro["procesos"] = Object.assign([],this.listUsuarioProcesos);

        },
        error => {
          this.blocked = false;
          console.log('error listProcesos: ', error);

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

  listarTipoDocumentos() {
    this.listTipoDocumentos = null;
    this.service.listTypeDoc('%')
      .pipe(first())
      .subscribe(
        data => {
          this.listTipoDocumentos = data.data.items;
          console.log(this.listTipoDocumentos);

        },
        error => {
          this.blocked = false;
          console.log('error listTipoDocumentos ', error);
        });
  }

  listarUsuarioCargos(id_usuario: string) {
    this.listUsuarioCargo = null;
    this.service.listUsuarioCargo(id_usuario)
      .pipe(first())
      .subscribe(
        data => {
          this.blocked = false;
          var lista = [];
          for (let type of data.data) {
            lista.push({ label: (type.nombre), value: type.id_cargo });
          }
          //console.log(lista);
          this.listUsuarioCargo = lista;
        },
        error => {
          this.blocked = false;
          console.log('error listUsuarioCargo ', error);
        });
  }

  listarUsuarioPermisos(id_usuario: string) {

    this.listUsuarioPermisos = null;
    this.service.listUsuarioPermisos(id_usuario)
      .pipe(first())
      .subscribe(
        data => {

          this.blocked = false;
          this.listUsuarioPermisos = data.data;

          var lista = [];

          for (let usuarioPermiso of this.listUsuarioPermisos) {
            this.procesos = {};
            for (let pro of this.listProcesos) {
              if (usuarioPermiso.id_proceso == pro.id) {
                this.procesos.id = pro.id;
                this.procesos.name = pro.name;
                lista.push(this.procesos);
                this.listProcesos = this.listProcesos.filter(val => val.id !== pro.id);
              }
            }
          }

          //this.selectedProcesos = lista;

        },
        error => {
          this.blocked = false;
          console.log('error listUsuarioPermisos ', error);
        });
  }

  addProcess(){
    if (this.checkProccess() === true ) {
      this.viewDialogProcess = false;
      this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000 });
      this.viewDialogProcess = true;
    }else{
      //añadir una fila de los procesos validando que no se duplique
      let j = -1;
      console.log(Array.isArray(this.listUsuarioProcesos));
      if(Array.isArray(this.listUsuarioProcesos)){ //Esta vacío
        for (let ind = 0; ind < this.listUsuarioProcesos.length; ind++) {
          //console.log(this.listUsuarioProcesos[ind]);
          if (this.selectedLugar.codigo_sucursal === this.listUsuarioProcesos[ind].codigo_sucursal && this.selectedProceso["id_proceso"] == this.listUsuarioProcesos[ind].id_proceso){
            j=ind;
            break;
          }
        }
      }else{
        this.listUsuarioProcesos = [];
      }
      if (j === -1) {
        console.log('nuevo');
        var nuevo = {'id_proceso':this.selectedProceso["id_proceso"],'descripcion':this.selectedProceso["nombre"],'codigo_sucursal':this.selectedLugar.codigo_sucursal,'email':this.selectedCorreo,'sucursal':this.selectedLugar.sucursal,'defecto':this.checkedMain?1:0,'es_databalance':this.checkedData?'S':'N','es_sic':this.checkedSIC?'S':'N', 'es_quejas':this.checkedQuejas?'S':'N'};
        nuevo["accion"] = 1; // PERMISOS QUE SE DEBEN INSERTAR EN LA T_RESPONSABLE_DB
        this.listUsuarioProcesos.push(nuevo);
        //console.log('lista usuario procesos',this.listUsuarioProcesos);
        this.selectedProceso = null;
        this.selectedLugar = null;
        this.checkedMain = false;
        this.checkedData = false;
        this.checkedSIC = false;
        this.checkedQuejas = false;
      }else{
        this.viewDialogProcess = false;
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'La combinación de Proceso/Sucursal ya existe!!!', life: 5000 });
        this.viewDialogProcess = true;
      }
    }
    
  }

  deleteProcess(proceso){
    //var ind = this.listUsuarioProcesos.indexOf(proceso);
    let j = -1;
    for (let ind = 0; ind < this.listUsuarioProcesos.length; ind++) {
      //console.log(this.listUsuarioProcesos[ind]);
      if (proceso.codigo_sucursal === this.listUsuarioProcesos[ind].codigo_sucursal && proceso["id_proceso"] === this.listUsuarioProcesos[ind].id_proceso){
        //console.log(ind);
        j=ind;
        break;
      }
    }
    if(j===-1){
    }else{
      this.listUsuarioProcesos.splice(j,1); //Remueve el proceso
    }
  }

  save() {

    this.form1.get('id').setValue(this.form1.get('id').value.trim());
    this.form1.get('name').setValue(this.form1.get('name').value.trim());

    if (this.form1.invalid || this.checkRoles() === true || this.checkCargos() === true) {
      this.viewDialog = false;
      this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000 });
      this.viewDialog = true;
    }
    else {
      this.blocked = true;
      this.registro.usuario_creacion = this.currentUser.username;
      this.registro.id_usuario = this.form1.get('id').value;
      this.registro.usuario = this.form1.get('name').value;
      this.registro.permiso = this.selectedPermiso;

      if (this.isEdit) {

        if (JSON.stringify(this.registro.roles) === JSON.stringify(this.listSelectedRoles)) {
          this.listEditRoles = [];
        } else {

          //ROLES A INSERTAR
          for (let seleccionado of this.listSelectedRoles) {
            var i = this.registro.roles.indexOf(seleccionado);
            if (i === -1) {
              seleccionado.accion = 1; // ROLES QUE SE DEBEN INSERTAR EN LA T_USUARIO_ROL
              this.listEditRoles.push(seleccionado);
            }
          }

          //ROLES A ELIMINAR
          for (let original of this.registro.roles) {
            var i = this.listSelectedRoles.indexOf(original);
            if (i === -1) {
              original.accion = 2;// ROLES QUE SE DEBEN ELIMINAR DE LA T_USUARIO_ROL
              this.listEditRoles.push(original);
            }
          }
        }

        this.registro.roles = this.listEditRoles;

        if (JSON.stringify(this.registro.cargos) === JSON.stringify(this.listSelectedCargos)) {
          this.listEditCargos = [];
        } else {

          // CARGOS A INSERTAR
          for (let seleccionado of this.listSelectedCargos) {
            var i = this.registro.cargos.indexOf(seleccionado);
            if (i === -1) {
              seleccionado.accion = 1; // CARGOS QUE SE DEBEN INSERTAR EN LA T_USUARIO_CARGO
              this.listEditCargos.push(seleccionado);
            }
          }

          // CARGOS A ELIMINAR
          for (let original of this.registro.cargos) {
            var i = this.listSelectedCargos.indexOf(original);
            if (i === -1) {
              original.accion = 2;// CARGOS QUE SE DEBEN ELIMINAR DE LA T_USUARIO_CARGO
              this.listEditCargos.push(original);
            }
          }
        }

        this.registro.cargos = this.listEditCargos;

        //console.log("Editar: ", JSON.stringify(this.registro));

        this.service.editUsuario(this.registro)
          .subscribe(
            data => {
              this.blocked = false;
              //console.log(data);
              this.viewDialog = false;
              this.messageService.add({ severity: 'success', summary: 'Ok', detail: data.mensaje, life: 5000 });
              this.initList();
            },
            error => {
              this.blocked = false;
              console.log("error: ", error);
              this.viewDialog = false;
            });

      } else {

        this.registro.roles = this.listSelectedRoles;
        this.registro.cargos = this.listSelectedCargos;

        console.log("Guardar: ", JSON.stringify(this.registro));

        this.service.saveUsuario(this.registro).subscribe(
          data => {
            this.blocked = false;
            this.viewDialog = false;
            this.messageService.add({ severity: 'success', summary: 'Ok', detail: data.mensaje, life: 5000 });
            this.initList();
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

  saveRoles(){
   
    if (this.checkRoles() === true) {
      this.viewDialogRoles = false;
      this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000 });
      this.viewDialogRoles = true;
    }
    else {
      this.blocked = true;
      this.registro.usuario_creacion = this.currentUser.username;

      if (this.isEdit) {

        if (JSON.stringify(this.registro.roles) === JSON.stringify(this.listSelectedRoles)) {
          this.listEditRoles = [];
        } else {

          //ROLES A INSERTAR
          for (let seleccionado of this.listSelectedRoles) {
            var i = this.registro.roles.indexOf(seleccionado);
            if (i === -1) {
              seleccionado.accion = 1; // ROLES QUE SE DEBEN INSERTAR EN LA T_USUARIO_ROL
              this.listEditRoles.push(seleccionado);
            }
          }

          //ROLES A ELIMINAR
          for (let original of this.registro.roles) {
            var i = this.listSelectedRoles.indexOf(original);
            if (i === -1) {
              original.accion = 2;// ROLES QUE SE DEBEN ELIMINAR DE LA T_USUARIO_ROL
              this.listEditRoles.push(original);
            }
          }
        }

        this.registro.roles = this.listEditRoles;

        //console.log("Editar: ", JSON.stringify(this.registro));

        this.service.editRolesUsuario(this.registro)
          .subscribe(
            data => {
              this.blocked = false;
              //console.log(data);
              this.viewDialogRoles = false;
              this.messageService.add({ severity: 'success', summary: 'Ok', detail: data.mensaje, life: 5000 });
              this.initList();
            },
            error => {
              this.blocked = false;
              console.log("error: ", error);
              this.viewDialogRoles = false;
            });
          
      }
    }
  }

  saveProcess(){
      this.blocked = true;
      this.registro.usuario_creacion = this.currentUser.username;

      if (this.isEdit) {

        /*if (JSON.stringify(this.registro.procesos) === JSON.stringify(this.listUsuarioProcesos)) {
          this.listEditProcesos = [];
          //console.log("Editar: aquí");
        } else {*/
          this.listEditProcesos = [];
          //console.log("Editar1: ", this.registro);

          if (Array.isArray(this.registro.procesos)){

            //PERMISOS A ELIMINAR
            for (let original of this.registro.procesos) {
              var i = -1;
              for(let pro1 of this.listUsuarioProcesos){
                if(pro1.id_proceso == original.id_proceso && pro1.codigo_sucursal == original.codigo_sucursal){
                  i = 1;
                  break;
                }
              }
              if (i === -1) {
                original.accion = 2;// PROCESOS QUE SE DEBEN ELIMINAR DE LA T_RESPONSABLE_DB
                this.listEditProcesos.push(original);
              }
            }
          }

          //PERMISOS A INSERTAR
          for (let seleccionado of this.listUsuarioProcesos) {
            var j = -1;
            if (Array.isArray(this.registro.procesos)){
              for(let pro2 of this.registro.procesos){
                if(pro2.id_proceso == seleccionado.id_proceso && pro2.codigo_sucursal == seleccionado.codigo_sucursal){
                  j = 1;
                  break;
                }
              }
            }
            if (j === -1) {
              seleccionado.accion = 1; // PROCESOS QUE SE DEBEN INSERTAR EN LA T_RESPOSABLE_DB
              this.listEditProcesos.push(seleccionado);
            }else if(seleccionado["accion"]==3){ //Caso contrario PROCESO SE DEBE ACTUALIZAR EN LA T_RESPONSABLE_DB
              this.listEditProcesos.push(seleccionado);
            }
          }

        

        this.registro.procesos = this.listEditProcesos;

        //console.log("Editar2: ", this.registro);

        this.service.editProcesosUsuario(this.registro)
          .subscribe(
            data => {
              this.blocked = false;
              //console.log(data);
              this.viewDialogProcess = false;
              this.messageService.add({ severity: 'success', summary: 'Ok', detail: data.mensaje, life: 5000 });
              this.initList();
            },
            error => {
              this.blocked = false;
              console.log("error: ", error);
              this.viewDialogProcess = false;
            });
        //}  
      }
    
  }

  hideDialog() {
    this.viewDialog = false;
    this.initList();
  }

  hideDialogProcess() {
    this.viewDialogProcess = false;
  }

  hideDialogRoles() {
    this.viewDialogRoles = false;
    this.initList();
  }

  hideDialogPermisos() {
    this.viewDialogPermisos = false;
    this.submitted = false;
    this.initList();
  }

  public checkError = (controlName: string, errorName: string) => {
    return this.form1.controls[controlName].hasError(errorName);
  }

  checkRoles(): boolean {
    var err = false;
    this.listSelectedRoles.length == 0 ? err = true : err = false;
    return err;
  }

  checkCargos(): boolean {
    var err = false;
    this.listSelectedCargos.length == 0 ? err = true : err = false;
    return err;
  }

  checkProccess(): boolean {
    var err1 = false;
    var err2 = false;
    var err3 = false;
    var err4 = false;
    this.selectedProceso.length == 0 ? err1 = true : err1 = false;
    this.selectedLugar.length == 0 ? err2 = true : err2 = false;
    this.selectedCorreo === "" ? err3 = true : err3 = false;
    err4 = !(this.checkedSIC || this.checkedData);
    return (err1 && err2 && err3) || err4;
  }

  onChangeCargo(event) {
    console.log(event);
    console.log(this.selectedCargo);
  }

  onCheckedDefecto(obj,evento,proceso){
    //console.log(evento);
    if (evento.target.checked==true){
      proceso.defecto='1';
    }else{
      proceso.defecto='0';
    }
    proceso["accion"]=3;
    //console.log(this.listUsuarioProcesos);
  }

  onCheckedSIC(obj,evento,proceso){
    //console.log(evento);
    if (evento.target.checked==true){
      proceso.es_sic='S';
    }else{
      proceso.es_sic='N';
    }
    proceso["accion"]=3;
    //console.log(this.listUsuarioProcesos);
  }

  onCheckedData(obj,evento,proceso){
    //console.log(evento);
    if (evento.target.checked==true){
      proceso.es_databalance='S';
    }else{
      proceso.es_databalance='N';
    }
    proceso["accion"]=3;
    //console.log(this.listUsuarioProcesos);
  }
  
  onCheckedQuejas(evento, proceso) {
    evento.target.checked ? proceso.es_quejas = 'S' : proceso.es_quejas = 'N';
    proceso["accion"]=3;
  }

  onChangeTipoDoc(event) {
    console.log(event);
    console.log(this.selectedTipoDoc);
  }
}
