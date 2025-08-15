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
@Component({
  selector: 'app-dia-apr-req',
  templateUrl: './dia-apr-req.component.html',
  styleUrls: ['./dia-apr-req.component.scss']
})
export class DiaAprReqComponent implements OnInit {

  displayedColumns: string[] = ['id', 'finicio', 'fentrega', 'tipo', 'descripcion', 'estado'];
  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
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
  constructor(private _formBuilder: FormBuilder, public dataService: DataBalanceService, public dataservice: DataBalanceService, public router: Router,
    public dialogRef: MatDialogRef<DiaAprReqComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  ngOnInit(): void {

    this.id_culminar = this.data.name;
    this.horizontalStepperStep1 = this._formBuilder.group({

    });

    this.getlist();
  }

  getlist() {

    this.dataService.getCargarAcpReq(this.data).subscribe(resp => {
      console.log('Datos:', resp.data);
      this.listact = resp.data;
      ELEMENT_DATA = this.listact;
      this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
      this.dataSource.paginator = this.paginator;
      this.paginator._intl.itemsPerPageLabel = 'Items por página';

    }, err => {
      console.log('error:   ' + err);
    });
  }

  aceptar(element) {
    console.log("Data ", element);

    this.dataguardar = {
      id_requerimiento: element.id
    }

    console.log('Datos para aceptar Req. ', this.dataguardar);

    Swal.fire({
      title: 'Finalizar',
      text: "¿Esta seguro de Aceptar el Requerimiento?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Si, estoy seguro',
      cancelButtonText: 'No, cancelar'
    }).then((result) => {
      if (result.value) {
        this.dataService.acceptReq(this.dataguardar).subscribe(resp => {
          if (resp.error != "Error") {
            Swal.fire({
              title: 'Buen trabajo',
              text: 'Se ha completado.   ',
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
          text: 'No hemos aceptado nada:   ',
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
