import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { Validators, FormGroup, FormBuilder, FormControl } from '@angular/forms';
import { Subject } from 'rxjs';
import { RiskService } from '../../../_services/risk.service';
import { repeat } from 'lodash';
import Swal from "sweetalert2";
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { MatTableDataSource } from '@angular/material/table';
import { SelectionModel } from '@angular/cdk/collections';
import { Router } from '@angular/router';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { DataBalanceService } from '../Services/dataBalance.service';
export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}
var ELEMENT_DATA: PeriodicElement[] = [];
var ELEMENT_DATA_A: PeriodicElement[] = [];

@Component({
  selector: 'app-dia-ana',
  templateUrl: './dia-apr-causas.component.html',
  styleUrls: ['./dia-apr-causas.component.scss']
})
export class DiaAprCausasComponent implements OnInit {
  mostrar_rechazo : boolean;
  displayedColumns: string[] = ['id', 'causa'];
  displayedColumnsA: string[] = ['id', 'fecha_ejecucion', 'actividad', 'responsable', 'medio_verificacion'];
  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
  dataSourceA = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA_A);
  selection = new SelectionModel<PeriodicElement>(true, []);
  form: FormGroup;
  horizontalStepperStep1: FormGroup;
  horizontalStepperStep2: FormGroup;
  horizontalStepperStep3: FormGroup;
  horizontalStepperStep4: FormGroup;
  isLinear = true;
  private _unsubscribeAll: Subject<any>;
  tiporiesgos: any[];
  partesint: any[];
  factores: any[];
  tiporiesgoop: any[];
  tiporiesgoopdet: any[];
  listaactividades: any[];
  datafromlocal: any;
  listact: any[];

  public pageSize = 10;
  public currentPage = 0;
  public totalSize = 0;
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatPaginator) paginatorA: MatPaginator;

  imgList: any = [];
  img1: any;
  fileToUpload: File = null;
  uploading: boolean;
  nombreimg: any;
  id_culminar: string;
  atiempo: any = null;
  listproceso: any;
  agencia: boolean;
  selectedproceso2: string;
  dataguardar: { id_actividad_cabecera: string; id_actividad_detalle: string; id_perspectiva: string; id_objetivo: string; id_linea: string; id_periodo: string; id_plan: string; codigo: string; };
  constructor(private _formBuilder: FormBuilder, public dataService: DataBalanceService, public dataservice: DataBalanceService, public router: Router,
    public dialogRef: MatDialogRef<DiaAprCausasComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  ngOnInit(): void {

    console.log('INGRESAAAAAAAAAAAAAAAAAAAAAAAAAA', this.data)

    this.mostrar_rechazo = true;

    if(this.data.mostrar_rechazo != undefined){
      this.mostrar_rechazo = this.data.mostrar_rechazo;
    }
    
    console.log("mostrar_rechazo: ",this.mostrar_rechazo);

    this.id_culminar = this.data.name;
    this.horizontalStepperStep1 = this._formBuilder.group({

    });

    this.horizontalStepperStep2 = this._formBuilder.group({

    });
    this.getlist();
  }

  getlist() {

    this.dataService.getCargarCausaAccion(this.data).subscribe(resp => {
      console.log('Datos:', resp.data);
      this.listact = resp.data.causas;
      ELEMENT_DATA = this.listact;
      this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
      this.dataSource.paginator = this.paginator;
      this.paginator._intl.itemsPerPageLabel = 'Items por página';

      ELEMENT_DATA_A = resp.data.acciones;
      this.dataSourceA = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA_A);
      this.dataSourceA.paginator = this.paginatorA;
      this.paginatorA._intl.itemsPerPageLabel = 'Items por página';


    }, err => {
      console.log('error:   ' + err);
    });
  }









  guardarAPR() {
    this.dataguardar = {
      id_actividad_cabecera: this.data.id_actividad_cabecera,
      id_actividad_detalle: this.data.id_actividad_detalle,
      id_perspectiva: this.data.id_perspectiva,
      id_objetivo: this.data.id_objetivo,
      id_linea: this.data.id_linea,
      id_periodo: this.data.id_periodo,
      id_plan: this.data.id_plan,
      codigo: this.data.codigo


    }



    console.log('guardaaaaaaaaaaaaaaaaaaaaaa', this.dataguardar)
    Swal.fire({
      title: 'Finalizar',
      text: "¿Esta seguro de APROBAR las causas y acciones?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Si, estoy seguro',
      cancelButtonText: 'No, cancelar'
    }).then((result) => {
      if (result.value) {
        this.dataService.approveCausaAccion(this.dataguardar).subscribe(resp => {
          if (resp.error != "Error") {
            Swal.fire({
              title: 'Buen trabajo',
              text: 'Se ha completado el aprobar   ',
              timer: 5000,
              timerProgressBar: true,
              onOpen: (toast) => {
                toast.addEventListener('mouseenter', Swal.stopTimer)
                toast.addEventListener('mouseleave', Swal.resumeTimer)
                var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
                zippi.play();
              }
            });

            this.dialogRef.close();

          } else {
            Swal.fire({
              title: 'Error',
              text: 'Ocurrio un problema   ' + resp.mensaje,
              timer: 5000,
              timerProgressBar: true,
              position: 'bottom-end',
              onOpen: (toast) => {
                toast.addEventListener('mouseenter', Swal.stopTimer)
                toast.addEventListener('mouseleave', Swal.resumeTimer)
                var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
                zippi.play();
              }
            })
          }

        }), err => {
          Swal.fire({
            title: 'OH NO!',
            text: 'Ha ocurrido un error' + err,
            timer: 5000,
            timerProgressBar: true,
            position: 'bottom-end',
            onOpen: (toast) => {
              toast.addEventListener('mouseenter', Swal.stopTimer)
              toast.addEventListener('mouseleave', Swal.resumeTimer)
              var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
              zippi.play();
            }
          })

        }
      } else {
        Swal.fire({
          title: 'OK',
          text: 'No hemos Aprobado nada:   ',
          timer: 5000,
          timerProgressBar: true,
          position: 'bottom-end',
          onOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer)
            toast.addEventListener('mouseleave', Swal.resumeTimer)
            var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
            zippi.play();
          }
        })


      }

    });

  }

  guardarREC() {

    this.dataguardar = {
      id_actividad_cabecera: this.data.id_actividad_cabecera,
      id_actividad_detalle: this.data.id_actividad_detalle,
      id_perspectiva: this.data.id_perspectiva,
      id_objetivo: this.data.id_objetivo,
      id_linea: this.data.id_linea,
      id_periodo: this.data.id_periodo,
      id_plan: this.data.id_plan,
      codigo: this.data.codigo


    }



    console.log('guardaaaaaaaaaaaaaaaaaaaaaa', this.dataguardar)
    Swal.fire({
      title: 'Finalizar',
      text: "¿Esta seguro de RECHAZAR las causas y acciones?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Si, estoy seguro',
      cancelButtonText: 'No, cancelar'
    }).then((result) => {
      if (result.value) {
        this.dataService.recCausasAciones(this.dataguardar).subscribe(resp => {
          if (resp.error != "Error") {
            Swal.fire({
              title: 'Buen trabajo',
              text: 'Se ha completado el rechazo   ',
              timer: 5000,
              timerProgressBar: true,
              onOpen: (toast) => {
                toast.addEventListener('mouseenter', Swal.stopTimer)
                toast.addEventListener('mouseleave', Swal.resumeTimer)
                var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
                zippi.play();
              }
            });

            this.dialogRef.close();

          } else {
            Swal.fire({
              title: 'Error',
              text: 'Ocurrio un problema   ' + resp.mensaje,
              timer: 5000,
              timerProgressBar: true,
              position: 'bottom-end',
              onOpen: (toast) => {
                toast.addEventListener('mouseenter', Swal.stopTimer)
                toast.addEventListener('mouseleave', Swal.resumeTimer)
                var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
                zippi.play();
              }
            })
          }

        }), err => {
          Swal.fire({
            title: 'OH NO!',
            text: 'Ha ocurrido un error' + err,
            timer: 5000,
            timerProgressBar: true,
            position: 'bottom-end',
            onOpen: (toast) => {
              toast.addEventListener('mouseenter', Swal.stopTimer)
              toast.addEventListener('mouseleave', Swal.resumeTimer)
              var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
              zippi.play();
            }
          })

        }
      } else {
        Swal.fire({
          title: 'OK',
          text: 'No hemos RECHAZADO nada:   ',
          timer: 5000,
          timerProgressBar: true,
          position: 'bottom-end',
          onOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer)
            toast.addEventListener('mouseleave', Swal.resumeTimer)
            var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
            zippi.play();
          }
        })


      }

    });

  }

}
