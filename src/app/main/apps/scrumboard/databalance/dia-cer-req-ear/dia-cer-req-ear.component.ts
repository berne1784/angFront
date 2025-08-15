import { Component, Inject, OnInit, ViewChild, ɵConsole } from '@angular/core';
import { Validators, FormGroup, FormBuilder, FormControl } from '@angular/forms';
import { Subject } from 'rxjs';
import { MatTableDataSource } from '@angular/material/table';
import { SelectionModel } from '@angular/cdk/collections';
import { Router } from '@angular/router';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { DataBalanceService } from '../Services/dataBalance.service';
import { DiaAgrEntComponent } from '../dia-agr-ent/dia-agr-ent.component';
import { DiaAprRepAceComponent } from '../dia-apr-rep-ace/dia-apr-rep-ace.component';
import { DiaAprRecReqComponent } from '../dia-apr-rec-req/dia-apr-rec-req.component';
import { DiaAprCausasComponent } from '../dia-apr-causas/dia-apr-causas.component';
import { MatDatepickerInputEvent } from '@angular/material/datepicker';
import Swal from 'sweetalert2';

export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}
var ELEMENT_DATA: PeriodicElement[] = [];
@Component({
  selector: 'app-dia-cer-req-ear',
  templateUrl: './dia-cer-req-ear.component.html',
  styleUrls: ['./dia-cer-req-ear.component.scss']
})

export class DiaCerReqEarComponent implements OnInit {

  listEstados: any [] = [{id:1, value: 'FUERA DE TIEMPO'}, {id:2, value: 'CERRADO'}];
  ingresoForm: FormGroup;
  estadoSelected: any;
  dataguardar: any;

  constructor(private _formBuilder: FormBuilder, public dataService: DataBalanceService, public dialog: MatDialog, public dataservice: DataBalanceService, public router: Router,
    public dialogRef: MatDialogRef<DiaAprRepAceComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  ngOnInit(): void {
    this.ingresoForm = this._formBuilder.group({
      estadoForm: ['', Validators.required]
    });
  }

  changeConsulta(e) {
    console.log('Cambio consulta:, ', e);
    console.log('Estado: ', this.estadoSelected);
  }

  abrirDialog(e): void {
    console.log(this.data);
    const dialogRef = this.dialog.open(DiaAprCausasComponent, {
      width: '1000px',
      data: {
        id_actividad_cabecera: this.data.id_actividad_cabecera,
        id_actividad_detalle: this.data.id_actividad_detalle,
        id_perspectiva: this.data.id_perspectiva,
        id_objetivo: this.data.id_objetivo,
        id_linea: this.data.id_linea,
        id_periodo: this.data.id_periodo,
        id_plan: this.data.id_plan,
        codigo: this.data.id_perspectiva+'.'+this.data.id_objetivo+'.'+this.data.id_linea+'.'+this.data.id_actividad_cabecera,
        mostrar_rechazo : false
      }
    });
    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
    });
  }

  approve() {
    console.log("Aprobar");
    if (this.ingresoForm.valid) {
      console.log("guardar aprobacion " , this.data);

      this.dataguardar = {
        id_requerimiento: this.data.id_requerimiento,
        observaciones: this.data.observacion,
        codigo: this.data.codigo,
        id_actividad_cabecera: this.data.id_actividad_cabecera,
        id_actividad_detalle: this.data.id_actividad_detalle,
        id_linea: this.data.id_linea,
        id_objetivo: this.data.id_objetivo,
        id_periodo: this.data.id_periodo,
        id_perspectiva: this.data.id_perspectiva,
        id_plan: this.data.id_plan,
        estado: this.estadoSelected
      }
      console.log('Datos para aprobar adj. Req. ', this.dataguardar);

      Swal.fire({
        title: 'Finalizar',
        text: "¿Esta seguro de finalizar el Req.?",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Si, estoy seguro',
        cancelButtonText: 'No, cancelar'
      }).then((result) => {
        if (result.value) {
          console.log(this.dataguardar);
          
          this.dataService.approveAdjunto(this.dataguardar).subscribe(resp => {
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
            text: 'Cancelado   ',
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
    } else {
      console.log("mensaje");
      this.message("Ingrese la Observación");
    }
  }

  torefuse(){

  }

  message(msg) {
    Swal.fire({
      title: 'Advertencia.',
      text: msg,
      icon: 'warning',
      toast: false,
      position: 'bottom-end',
      showConfirmButton: false,
      timer: 2000,
      timerProgressBar: true,
      onOpen: (toast) => {
        toast.addEventListener('mouseenter', Swal.stopTimer)
        toast.addEventListener('mouseleave', Swal.resumeTimer)
        var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
        zippi.play();
      }
    })
  }

}
