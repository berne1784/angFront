import { Component, Inject, OnInit } from '@angular/core';
import { FormControl,FormBuilder, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { DataBalanceService } from '../../databalance/Services/dataBalance.service';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-dia-apr-clu-req',
  templateUrl: './dia-apr-clu-req.component.html',
  styleUrls: ['./dia-apr-clu-req.component.scss']
})
export class DiaAprCluReqComponent implements OnInit {

  ingresoForm: FormGroup;
  dataguardar: any;
  img1: any;
  listRespuestas = [{name : 'SI', value : 'S' }, {name : 'NO', value : 'N' }];
  //mostrarPreguntas : boolean;

  constructor(private _formBuilder: FormBuilder, public dataService: DataBalanceService, public dialogRef: MatDialogRef<DiaAprCluReqComponent>, @Inject(MAT_DIALOG_DATA) public data: any) { }

  ngOnInit(): void {
    //this.data.id_tipo ='3';
    console.log('Aprobacion de Entregables Req.', this.data);
 //   this.mostrarPreguntas = !(this.data.fuente === 'No Aplica');
 //   console.log('mostrarPreguntas: ', this.mostrarPreguntas);
    //console.log('this.data.id_tipo = 1: ', this.data.id_tipo == '1');
    this.img1 = this.data.anexo;
    this.ingresoForm = this._formBuilder.group({
      obs: ['', Validators.required],
    //  question1:new FormControl({disabled :  !(this.mostrarPreguntas && this.data.id_tipo == '1'), value : ''},[Validators.required]),
    //  question2:new FormControl({disabled :  !(this.mostrarPreguntas && this.data.id_tipo == '1'), value : ''},[Validators.required]),
      question3:new FormControl({disabled :  !(this.data.id_tipo == '1'), value : ''},[Validators.required]),
    });
    
  }

  approve() {

    console.log("Aprobar: ", this.dataguardar);
    if (this.ingresoForm.valid) {
      console.log("guardar aprobacion");

      this.dataguardar = {
        id_requerimiento: this.data.id,
        observacion: this.ingresoForm.get("obs").value,
      //  question1 : this.ingresoForm.get("question1").value,
     //   question2 : this.ingresoForm.get("question2").value,
        question3 : this.ingresoForm.get("question3").value,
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
          this.dataService.approveAdjuntoReq(this.dataguardar).subscribe(resp => {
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
      this.message("Faltan campos de llenar");
    }
  }

  torefuse() {

    console.log("Rechazar", this.dataguardar);
    if (this.ingresoForm.valid) {
      console.log("guardar rechazo");
      this.dataguardar = {
        id_requerimiento: this.data.id,
        observacion: this.ingresoForm.get("obs").value,
       // question1 : this.ingresoForm.get("question1").value,
       // question2 : this.ingresoForm.get("question2").value,
        question3 : this.ingresoForm.get("question3").value,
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
      this.message("Faltan campos de llenar");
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
