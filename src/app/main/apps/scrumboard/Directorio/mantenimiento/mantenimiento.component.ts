import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { Empleado } from '../interfaces/empleado';
import { DirectorioService } from '../services/directorio.service';
import { Table } from 'primeng/table';
import Swal from 'sweetalert2';
import { finalize, first } from 'rxjs/operators';

@Component({
  selector: 'app-mantenimiento',
  templateUrl: './mantenimiento.component.html',
  styleUrls: ['./mantenimiento.component.scss']
})
export class MantenimientoComponent implements OnInit {

  titlePage: string = 'MANTENIMIENTO DIRECTORIO TELEFONICO'
  listEmpleados: Empleado[] = [];
  blocked: boolean;
  loading: boolean;
  nuevo: boolean;
  edit: boolean;
  delete: boolean;
  editdelete: boolean;
  totalRecords: number = 0;
  codigo :string;
  nombres :string;
  extension :string;
  celular :string;
  correo :string;
  agenciaSelected: any;
  cargo :string;
  cod_agencia_proceso :string;
  funcion :String;
  dataEmpleado: Empleado;
  listAgencias: any [];

  documents: any[];
  documentsAux: any[];
  selectedDocuments: any[];

  constructor(private serviceDirectorio:DirectorioService) { }

  ngOnInit(): void {
    this.initList();
  }

  initList(){
    this.blocked = false;
    this.listarEmpleados();
    this.obtenerAgencias();
  }

  listarEmpleados() {
    this.documents = null;
    this.serviceDirectorio.getEmpleados()
      .pipe(first())
      .subscribe(
        data => {
          console.log('DATOSEMP: ' + data.data);
          this.documents = data.data;
          this.loading = false;
          console.log('IF: ' + localStorage.getItem('statefilter-local')  );
          if(localStorage.getItem('statefilter-local') !== undefined && localStorage.getItem('statefilter-local')){
          }
        },
        error => {
          this.loading = false;
        });
  }

  obtenerAgencias() {
    this.serviceDirectorio.getAgenciasProcesos().subscribe(resp => {
      console.log('DATOSAGE: ' + resp.error);
      if (resp.error == 'Ok') this.listAgencias = resp.data;
    }, err => {
      console.log('error al obtener datos sucursales:   ' + err);
    });
  }

  nuevoE(){
    console.log('NUEVO: ');
    this.nuevo = true;
    this.edit = false;
    this.nombres = '';
    this.extension = '';
    this.celular = '';
    this.correo = '';
    this.funcion = 'I';
  }

  cancelar(){
    console.log('CANCELAR: ');
    this.nuevo = false;
    this.editdelete = false;
  }

  editar(){
    console.log('EDITAR: ');
    this.editdelete = true;
    this.edit = true;
    this.delete = false;
  }

  eliminar(){
    console.log('ELIMINAR: ');
    this.editdelete = true;
    this.delete = true;
    this.edit = false;
  }

  guardar(){
    console.log('EDITAR / ELIMINAR: ');
    this.edit = false;
    console.log('Funcion: ' + this.funcion);
    if(this.funcion == 'E'){
      this.dataEmpleado = {
        Cod_empleado: this.codigo,
        Nombre: this.nombres,
        Cargo: this.cargo,
        Extension: this.extension,
        Celular: this.celular,
        Correo: this.correo,
        Agencia_Proceso: '',
        Cod_agencia_proceso: this.agenciaSelected,
      };
      this.serviceDirectorio.editarEmpleado(this.dataEmpleado)
      .pipe(
        finalize(() => {
        })).subscribe(
          data => {
            if (data.error == 'Ok'){
              Swal.fire({
                icon: 'info',
                title: 'Aviso!',
                text: 'Información almacenada correctamente',
              })
            }
          },
          error => {
            console.log("ERROOOOOOORRRRRRR: "+error);
            Swal.fire({
              icon: 'error',
              title: 'Oops...',
              text: 'Error al editar los datos',
            })
          });
    }
    if(this.funcion == 'I'){
      this.dataEmpleado = {
        Cod_empleado: '',
        Nombre: this.nombres,
        Cargo: this.cargo,
        Extension: this.extension,
        Celular: this.celular,
        Correo: this.correo,
        Agencia_Proceso: '',
        Cod_agencia_proceso: this.agenciaSelected,
      };

      this.serviceDirectorio.ingresarEmpleado(this.dataEmpleado)
      .pipe(
        finalize(() => {
        })).subscribe(
          data => {
            if (data.error == 'Ok'){
              Swal.fire({
                icon: 'info',
                title: 'Aviso!',
                text: 'Información almacenada correctamente',
              })
            }
          },
          error => {
            console.log("ERROOOOOOORRRRRRR: "+error);
            Swal.fire({
              icon: 'error',
              title: 'Oops...',
              text: 'Error al guardar los datos',
            })
          });
    }
    this.editdelete = false;
    this.nuevo = false;
    this.listarEmpleados();
  }


  viewEdicion(document: any, tipo: String) {
    this.funcion = tipo;
    console.log(document);
    this.codigo = document.codigo;
    this.nuevo = true;
    this.nombres = document.nombre;
    this.extension = document.extension;
    this.celular = document.celular;
    this.correo = document.correo;
    this.cod_agencia_proceso = document.cod_agencia_proceso;
    this.cargo = document.cargo;
    this.agenciaSelected = document.cod_agencia_proceso;
  }

  viewEliminacion(document: any){
    console.log('ELIMINAR: ');
    this.edit = true;
    this.dataEmpleado = {
      Cod_empleado: document.codigo,
      Nombre: document.nombre,
      Cargo: document.cargo,
      Extension: document.extension,
      Celular: document.celular,
      Correo: document.correo,
      Agencia_Proceso: document.agencia_proceso,
      Cod_agencia_proceso: document.cod_agencia_proceso,
    };
    Swal.fire({
      icon: 'warning',
      html: `Está seguro de eliminar a: <b>${document.nombre}</b> ?`,
      showCancelButton: true,
      confirmButtonText: `Aceptar`,
      cancelButtonText: `Cerrar`
    }).then((result) => {
      if (result.isConfirmed) {
        this.serviceDirectorio.eliminarEmpleado(this.dataEmpleado)
      .pipe(
        finalize(() => {
        })).subscribe(
          data => {
            if (data.error == 'Ok'){
              Swal.fire({
                icon: 'info',
                title: 'Aviso!',
                text: 'Información eliminada correctamente',
              })
            }
          },
          error => {
            console.log("ERROOOOOOORRRRRRR: "+error);
            Swal.fire({
              icon: 'error',
              title: 'Oops...',
              text: 'Error al guardar los datos',
            })
          });
      }
    });
  }

  clear(table: Table) {
    table.clear();
    localStorage.removeItem('statefilter-local');
  }

  changeConsulta(e) {
    console.log('AGENCIA->' + e.value);
    this.agenciaSelected = e.value;
  }

}
