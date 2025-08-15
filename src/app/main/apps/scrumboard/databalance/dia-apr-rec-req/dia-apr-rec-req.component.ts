import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { DataBalanceService } from '../Services/dataBalance.service';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { DiaCerReqEarComponent } from '../dia-cer-req-ear/dia-cer-req-ear.component';

@Component({
  selector: 'app-dia-apr-rec-req',
  templateUrl: './dia-apr-rec-req.component.html',
  styleUrls: ['./dia-apr-rec-req.component.scss']
})
export class DiaAprRecReqComponent implements OnInit {

  ingresoForm: FormGroup;
  dataguardar: any;
  img1: any;

  constructor(private _formBuilder: FormBuilder, public dialog: MatDialog, public dataService: DataBalanceService, public dialogRef: MatDialogRef<DiaAprRecReqComponent>, @Inject(MAT_DIALOG_DATA) public data: any) { }

  ngOnInit(): void {

    console.log('Aprobacion de Entregables Req.', this.data);
    this.img1 = this.data.element.anexo;
    this.ingresoForm = this._formBuilder.group({
      obs: ['', Validators.required]
    });
  }

  abrirDialog(): void {
    const dialogRef = this.dialog.open(DiaCerReqEarComponent, {
      width: '1000px',
      data: {
        id_requerimiento: this.data.element.id,
        id_actividad_cabecera: this.data.id_actividad_cabecera,
        id_actividad_detalle: this.data.id_actividad_detalle,
        id_perspectiva: this.data.id_perspectiva,
        id_objetivo: this.data.id_objetivo,
        id_linea: this.data.id_linea,
        id_periodo: this.data.id_periodo,
        id_plan: this.data.id_plan,
        codigo: this.data.codigo,
        observacion: this.ingresoForm.get("obs").value
      }
    });
    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
    });
  }

 /* approve() {
    console.log("Aprobar");
    if (this.ingresoForm.valid) {
      console.log("guardar aprobacion");

      this.dataguardar = {
        id_requerimiento: this.data.element.id,
        observacion: this.ingresoForm.get("obs").value,
        codigo: this.data.codigo,
        id_actividad_cabecera: this.data.id_actividad_cabecera,
        id_actividad_detalle: this.data.id_actividad_detalle,
        id_linea: this.data.id_linea,
        id_objetivo: this.data.id_objetivo,
        id_periodo: this.data.id_periodo,
        id_perspectiva: this.data.id_perspectiva,
        id_plan: this.data.id_plan
      }

      console.log('Datos para aprobar adj. Req. ', this.dataguardar);

      Swal.fire({
        title: 'Finalizar',
        text: "¿Esta seguro de aprobar entregable del Req.?",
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
  }*/

  torefuse() {

    console.log("Rechazar");
    if (this.ingresoForm.valid) {
      console.log("guardar rechazo");
      this.dataguardar = {
        id_requerimiento: this.data.element.id,
        observacion: this.ingresoForm.get("obs").value,
      }

      console.log('Datos para rechazar adj. Req. ', this.dataguardar);

      Swal.fire({
        title: 'Finalizar',
        text: "¿Esta seguro de rechazar entregable del Req.?",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Si, estoy seguro',
        cancelButtonText: 'No, cancelar'
      }).then((result) => {
        if (result.value) {
          this.dataService.refuseAdjunto(this.dataguardar).subscribe(resp => {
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

  descargarImg1() {
    window.open(this.img1, '_blank');
  }

}
