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
import { DataBalanceService } from 'src/app/main/apps/scrumboard/databalance/Services/dataBalance.service';
export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}
var ELEMENT_DATA: PeriodicElement[] = [];
var ELEMENT_DATA_A: PeriodicElement[] = [];

@Component({
  selector: 'app-dia-apr-cya-req',
  templateUrl: './dia-apr-cya-req.component.html',
  styleUrls: ['./dia-apr-cya-req.component.scss']
})
export class DiaAprCyaReqComponent implements OnInit {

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
  startDate = new FormControl();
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

  listRespuestas = [{name : 'SI', value : 'S' }, {name : 'NO', value : 'N' }];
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
  dataguardar: any;

  isdata: boolean = false;

  constructor(private _formBuilder: FormBuilder, public dataService: DataBalanceService, public dataservice: DataBalanceService, public router: Router,
    public dialogRef: MatDialogRef<DiaAprCyaReqComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  ngOnInit(): void {

    console.log('INGRESAAAAAAAAAAAAAAAAAAAAAAAAAA', this.data);

    this.isdata = this.data.estatus;

    let newDate = new Date();
    this.startDate = new FormControl(newDate);

    this.id_culminar = this.data.name;
    this.horizontalStepperStep1 = this._formBuilder.group({

    });

    this.horizontalStepperStep2 = this._formBuilder.group({

    });
    this.horizontalStepperStep3 = this._formBuilder.group({
      question1:new FormControl({value : ''},[Validators.required]),
      question2:new FormControl({value : ''},[Validators.required])
    });
    this.getlist();
  }

  getlist() {

    this.dataService.getCausaAccionRequerimiento(this.data).subscribe(resp => {
      console.log('Datos:', resp.data);

      if (resp.data != null) {

        if (resp.data.causas != null && resp.data.causas.length > 0) {

          this.listact = resp.data.causas;
          ELEMENT_DATA = this.listact;
          this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
          this.dataSource.paginator = this.paginator;
          this.paginator._intl.itemsPerPageLabel = 'Items por página';
        } else {
          ELEMENT_DATA = [];
          this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
          this.dataSource.paginator = this.paginator;
          this.paginator._intl.itemsPerPageLabel = 'Items por página';
        }

        if (resp.data.acciones != null && resp.data.acciones.length > 0) {
          ELEMENT_DATA_A = resp.data.acciones;
          this.dataSourceA = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA_A);
          this.dataSourceA.paginator = this.paginatorA;
          this.paginatorA._intl.itemsPerPageLabel = 'Items por página';
        } else {
          ELEMENT_DATA_A = [];
          this.dataSourceA = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA_A);
          this.dataSourceA.paginator = this.paginatorA;
          this.paginatorA._intl.itemsPerPageLabel = 'Items por página';
        }

      } else {
        ELEMENT_DATA = [];
        this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
        this.dataSource.paginator = this.paginator;
        this.paginator._intl.itemsPerPageLabel = 'Items por página';

        ELEMENT_DATA_A = [];
        this.dataSourceA = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA_A);
        this.dataSourceA.paginator = this.paginatorA;
        this.paginatorA._intl.itemsPerPageLabel = 'Items por página';
      }
    }, err => {
      console.log('error:   ' + err);
    });
  }



  guardarAPR() {

    this.dataguardar = {
      id_requerimiento: this.data.id_requerimiento,
      question1 : this.horizontalStepperStep3.get("question1").value,
      question2 : this.horizontalStepperStep3.get("question2").value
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
        this.dataService.approveCausaAccionRequerimiento(this.dataguardar).subscribe(resp => {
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
      id_requerimiento: this.data.id_requerimiento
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
        this.dataService.deleteCausaAccionRequerimiento(this.dataguardar).subscribe(resp => {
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
