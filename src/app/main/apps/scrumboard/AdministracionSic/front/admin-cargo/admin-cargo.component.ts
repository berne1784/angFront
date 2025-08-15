import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ConfirmationService, MessageService } from 'primeng/api';
import { first } from 'rxjs/operators';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { AdminSicService } from '../../../AdministracionSic/services/admin-sic.service';
import { TreeNode } from 'primeng/api';
import { TreeModule } from 'primeng/tree';
import { FormsModule }    from '@angular/forms';
import { DatePipe } from '@angular/common';
import { elementEventFullName } from '@angular/compiler/src/view_compiler/view_compiler';




@Component({
  selector: 'app-admin-cargo',
  templateUrl: './admin-cargo.component.html',
  styleUrls: ['./admin-cargo.component.scss'],
})
export class AdminCargoComponent implements OnInit {

  nameTable: string = 'Cargos';

  listEstados: any = [];
  listTable: any = []; // LISTA DE TODOS LOS CARGOS
  listPermisos: any = []; // LISTA DE TODOS LOS PERMISOS
  listPermisoCargo: any = []; // LISTA DE PERMISOS ASIGNADOS A UN CARGO
  listSelectedPermisos: any = []; //LISTA DE LOS PERMISOS SELECCIONADOS EN EL PickList
  listEditPermiso: any = []; // LISTA DE PERMISOS PARA EDITAR
  
  listAtributos: any = []; // LISTA DE TODOS LOS ROLES
  listAtributosOrig: any = []; // LISTA DE TODOS LOS ROLES
  listAtributosCargo: any = []; // LISTA DE ROLES ASIGNADOS A UN CARGO
  listSelectedAtributos: any = []; //LISTA DE LOS ROLES SELECCIONADOS EN EL PickList
  listEditAtributos: any = []; // LISTA DE ROLES PARA EDITAR

  listCopyAtributosCargo: any = []; // LISTA DE ROLES ASIGNADOS A UN CARGO
  
  selectedObj: any;
  selectedEstado: any;

  selectedState: boolean;
  selectedStateAtrib: boolean;

  registro : any;
  registroPermisoCargo : any;
  registro_atrib: any;
  currentUser: any;

  totalRecords: number = 0;
  first: number = 0;
  last: number = 0;

  viewDialog: boolean = false;
  viewDialogAtributos: boolean = false;
  viewDialogCopy: boolean = false;
  disableEstadoDropdown: boolean;
  isEdit : boolean;
  blocked: boolean;
  hideTxtIdCargo : boolean;
  loading: boolean;
  checked: boolean = true;
  
  form1: FormGroup;
  form2: FormGroup;

  constructor(private messageService: MessageService, 
    private confirmationService : ConfirmationService,
    private _formBuilder: FormBuilder,
    public service:AdminSicService,
    private authenticationService: AuthenticationService,
    private miDatePipe: DatePipe) { }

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
      id: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(5)]],
      name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(150)]],
      estado: ['', [Validators.required]],
    });

    this.form2 = this._formBuilder.group({
      id_old: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(5)]],
      name_old: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(150)]],
      copyAtrs: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(150)]],
      id_nuevo: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(5)]],
      name_nuevo: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(150)]],
      estado_nuevo: ['', [Validators.required]],
    });

  }

  initList(){
    this.selectedObj = null;
    this.listTable = null;
    this.listPermisos = null;
    this.listPermisoCargo = null;
    this.listSelectedPermisos = [];
    this.listEditPermiso = null;
    this.getEstados();
    this.getCargos();
    this.getAtributos();
    this.hideTxtIdCargo = false;
  }


  getEstados(){
    this.blocked = true;
    this.listEstados = [{"id_estado":"N","nombre":"ACTIVADO"},{"id_estado":"S","nombre":"ELIMINADO"},{"id_estado":"I","nombre":"INHABILITADO"}];
    this.blocked = false;
  }

  getCargos(){
    this.blocked = true;
    this.listTable = null;
    this.service.listCargosData()
      .pipe(first())
      .subscribe(
          data => {
              console.log(data);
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

  getAtributos() {
    this.blocked = true;
    this.listAtributos = [];
    this.service.listAtributosByType('CARG')
      .pipe(first())
      .subscribe(
        data => {
          var registro_atrib: any;
          for (let atrib of data.data.items) {
            registro_atrib = {};
            registro_atrib.id_atributo = atrib.id_atributo;
            registro_atrib.atributo = atrib.nombre;
            this.listAtributos.push(registro_atrib);
            this.listAtributosOrig = Object.assign([],this.listAtributos);
          }
        },
        error => {
          this.listAtributos = [];
          this.blocked = false;
          console.log("ERROOOOOOORRRRRRR: " + error);
        });
  }

  handleChange(e: any){
    this.getCargos();
  }

  handleChangeAtrib(e: any){
    this.getCargos();
  }

  openNew() {
    this.initForms();
    this.registro = {};
    this.registro_atrib = {};
    this.listEstados = [{"id_estado":"N","nombre":"ACTIVADO"},{"id_estado":"S","nombre":"ELIMINADO"},{"id_estado":"I","nombre":"INHABILITADO"}];
    this.selectedEstado = this.listEstados.find(estado => estado.id_estado === 'N');
    this.disableEstadoDropdown = true;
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

    this.disableEstadoDropdown = true;
    console.log(registro.estado);
    this.selectedEstado = this.listEstados.find(element=> element.id_estado === registro.estado);

  }

  openCopy(registro : any) {
    this.isEdit = false;
    this.viewDialogCopy = true;
    this.registro = registro;
    this.hideTxtIdCargo = false;
    this.listEstados = [{"id_estado":"N","nombre":"ACTIVADO"},{"id_estado":"S","nombre":"ELIMINADO"},{"id_estado":"I","nombre":"INHABILITADO"}];
    this.selectedEstado = this.listEstados.find(estado => estado.id_estado === 'N');
    this.listCopyAtributosCargo = registro.atributos;
    this.checked = true;
    this.form2.get('id_old').setValue(registro.id_cargo);
    this.form2.get('name_old').setValue(registro.nombre);
    this.form2.get('id_nuevo').setValue(registro.id_cargo);
    this.form2.get('name_nuevo').setValue(registro.nombre);
  }

  openAtributos(registro : any) {
    //Cargar los cargos seleccionados anteriormente
    this.listAtributos = Object.assign([],this.listAtributosOrig);
    this.listSelectedAtributos = [];
    this.getAtributosCargo(registro.id_cargo);
    this.registro_atrib = { 'id_cargo':registro.id_cargo, 'cargo':registro.cargo, 'atributos': this.listAtributosCargo, 'usuario_creacion' :  this.currentUser.username};
    this.viewDialogAtributos = true;
  }

  deleteRegistro(registro : any){
    registro.usuario_creacion = this.currentUser.username;
    if (this.listAtributosCargo){
      this.getAtributosCargo(registro.id_cargo);
    }
    registro["atributos"]=this.listAtributosCargo;
    //console.log("Eliminar: ", registro);
    this.confirmationService.confirm({
      message: 'Esta seguro de Eliminar el Cargo y sus atributos?',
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
              //this.initList();
              this.getCargos();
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

  getAtributosCargo(id_cargo: string){
    this.blocked = true;
    this.service.listAtributosCargo(id_cargo)
      .pipe(first())
      .subscribe(
        data => {
          //console.log(data.data);
          this.listAtributosCargo = data.data;
          for (let atrib of this.listAtributosCargo) {
            if(atrib.estado!=='S'){
              this.listSelectedAtributos.push(atrib);
              this.listAtributos = this.listAtributos.filter(val => val.id_atributo != atrib.id_atributo);
            }
          }
          this.blocked = false;
        },
        error => {
          this.listAtributosCargo = [];
          this.blocked = false;
          console.log("ERROOOOOOORRRR: ", error);
        });
  }

  copyCargo(){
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
      this.registro.id_cargo = this.form2.get('id_nuevo').value.toUpperCase();
      this.registro.nombre = this.form2.get('name_nuevo').value.toUpperCase();
      this.registro.roles = this.listCopyAtributosCargo;

      //if(this.isEdit){
      if(true){
      
        //console.log("Nuevo: ", JSON.stringify(this.registro));
        
        this.service.copyCargo(this.registro)
        .subscribe(
            data => {
              this.blocked = false;
              //console.log(data);
              this.viewDialogCopy = false;
              this.messageService.add({severity:'success', summary: 'Ok', detail: data.mensaje, life: 5000});
              this.initList();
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

  saveAtributos(){
    if (JSON.stringify(this.listAtributosCargo) === JSON.stringify(this.listSelectedAtributos)) {
      this.listEditAtributos = [];
    }else{
      this.listEditAtributos = [];

      // CARGOS A ELIMINAR
      console.log("listAtributosCargo",this.listAtributosCargo);
      for (let original of this.listAtributosCargo) {
        console.log(original);
        var i = this.listSelectedAtributos.indexOf(original);
        if (i === -1) {
          if(original.estado!=='S'){
            original.accion = 2;// CARGOS QUE SE DEBEN ELIMINAR DE LA T_CARGO_ATRIBUTO
            this.listEditAtributos.push(original);
          }
        }
      }

      // CARGOS A INSERTAR
      for (let seleccionado of this.listSelectedAtributos) {
        //console.log(seleccionado);
        var i = this.listAtributosCargo.indexOf(seleccionado);
        if (i === -1) {
          seleccionado.accion = 1; // CARGOS QUE SE DEBEN INSERTAR EN LA T_CARGO_ATRIBUTO
          this.listEditAtributos.push(seleccionado);
        }else{
          if(this.listAtributosCargo[i].estado='S'){
            seleccionado.accion = 1; // CARGOS QUE SE DEBEN INSERTAR EN LA T_CARGO_ATRIBUTO
            this.listEditAtributos.push(seleccionado);
          }
        }
      }

    }

    this.registro_atrib.usuario_creacion = this.currentUser.username;
    this.registro_atrib.atributos = this.listEditAtributos;

    this.confirmationService.confirm({
      message: 'Esta seguro de actualizar los atributos del cargo?',
      header: 'Confirmación',
      icon: 'pi-unlock',
      accept: () => {
        this.service.editCargoAtributos(this.registro_atrib)
          .subscribe(
            data => {
              this.blocked = false;
              //console.log(data);
              this.messageService.add({ severity: 'success', summary: 'Ok', detail: data.mensaje, life: 5000 });
              this.viewDialogAtributos = false;
              this.initList();
            },
            error => {
              this.blocked = false;
              console.log("error: ", error);
              this.viewDialogAtributos = false;
            });
      }
    });



    
  }

  cambiarEstado(cargo: any,estado: string){
    this.blocked = true;
    console.log(cargo);
    const data = {'id_cargo':cargo.id_cargo.toUpperCase(),'usuario_actualiza':this.currentUser.username,'estado':estado,'fhasta':this.miDatePipe.transform(cargo.fhasta,'dd-MM-yyyy HH:mm:ss')};
    this.service.editEstadoCargo(data)
      .subscribe(
        data => {
          this.blocked = false;
          //console.log(data);
          this.messageService.add({ severity: 'success', summary: 'Ok', detail: data.mensaje, life: 5000 });
          this.getCargos();
        },
        error => {
          this.blocked = false;
          console.log("error: ", error);
        });

  }

  onChangeEvent(event: any){
    let id_cargo = this.form1.get('id').value.trim().toUpperCase();
    console.log(id_cargo);
    if(id_cargo.length>=3){
      if(!this.isEdit){
        this.validarCargoSIC(id_cargo);
      }
    }
  }

  validarCargoSIC(id_cargo):any{
    this.service.getCargoSIC(id_cargo)
          .pipe(first())
          .subscribe(
            data => {
              var cargoData = data.data;
              if(cargoData){
                console.log(cargoData);
                if(cargoData.length>0){
                    this.messageService.add({ severity: 'error', summary: 'Validación de Cargo: ' + id_cargo, detail: 'Cargo ya existe en el SIC.', life: 5000 });
                    let nombre = cargoData["nombre"] + '';
                    this.form1.get('name').setValue(nombre.toUpperCase());
                    this.viewDialog = false;
                    this.blocked = false;
                    return false;
                }else{
                  this.blocked = false;
                  return true;  
                }
              }else{ //Usuario no existe en el SIC
                this.blocked = false;
                return true;
              }
            },
            error => {
              this.blocked = false;
              console.log('error getCargoSIC', error);
              return false;
            });

  }

  checkAtributos(): boolean {
    var err = false;
    this.listSelectedAtributos.length == 0 ? err = true : err = false;
    return err;
  }

  hideDialog(){
    this.viewDialog=false;   
    this.initList();
  }

  hideDialogAtributos(){
    this.viewDialogAtributos=false;   
    //this.initList();
  }

  hideDialogCopy(){
    this.viewDialogCopy=false;   
    //this.initList();
  }

  public checkError = (controlName: string, errorName: string) => {
    return this.form1.controls[controlName].hasError(errorName);
  }

  public checkErrorCopy = (controlName: string, errorName: string) => {
    return this.form2.controls[controlName].hasError(errorName);
  }

  public ConfirmedValidator = (control: any, matchingControl: any, errorName: string) => {
    if (control.value === matchingControl.value) {
      return errorName;
    } else {
      return null;
    }
  }
}
