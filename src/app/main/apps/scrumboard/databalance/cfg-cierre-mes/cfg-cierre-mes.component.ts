import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { DataBalanceService } from '../Services/dataBalance.service';
import { MatDatepickerInputEvent } from '@angular/material/datepicker';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-cfg-cierre-mes',
  templateUrl: './cfg-cierre-mes.component.html',
  styleUrls: ['./cfg-cierre-mes.component.scss']
})
export class CfgCierreMesComponent implements OnInit {

  startDate = new FormControl();

  listplan: any = [];
  selectedplan: string = '';

  listanio: any = [];
  selectedanio: string = '';

  selectedcondicion: any[] = [];
  listCondicion: any = [];

  selectedmes: string = '';
  listMes: any = [];

  deshPlan: boolean = true;
  deshAnio: boolean = true;
  deshCondicion: boolean = true;
  deshMes: boolean = true;

  anioform: FormGroup;
  planform: FormGroup;
  persform: FormGroup;
  lineaForm: FormGroup;

  dateIC: Date;
  ingresoForm: FormGroup;
  fechacierre: any;
  data: any;

  constructor(private _formBuilder: FormBuilder, public dataService: DataBalanceService, private datePipe: DatePipe) {
  }

  ngOnInit(): void {

    this.initForms();
    this.fillSelects();

    this.deshPlan = false;
  }

  initForms() {
    this.planform = this._formBuilder.group({
      addplan: ['', Validators.required],
    });
    this.anioform = this._formBuilder.group({
      addanio: ['2020', Validators.required],
    });
    this.persform = this._formBuilder.group({
      addpers: ['', Validators.required],
    });
    this.lineaForm = this._formBuilder.group({
      addLinea: ['', Validators.required],
    });

    this.ingresoForm = this._formBuilder.group({

      fechacierre: [new Date(), Validators.required],
    });

  }

  fillSelects() {

    this.dataService.getRptConMes().subscribe(async resp => {
      if (resp.error = 'Ok') {
        console.log('Reporte>>>>>', resp);

        this.listplan = resp.data.planes;
        this.listCondicion = resp.data.clasificacion;
        this.listMes = resp.data.meses;

      } else {
        console.log('error');
      }

    }, err => {

    });
  }

  changePlan(e) {
    console.log('entra al cambio de plannn', e)

    this.listanio = [];
    this.selectedanio = '';
    this.deshAnio = false;
    this.anioform.get('addanio').setValue(null);
    this.fillperiodo(e.value);

  }

  changeAnio(e) {
    //this.deshabilitacampos = false;
    console.log('entra al cambio de anio', e.value);
    this.deshCondicion = false;
    this.deshMes = false;
  }

  changeCondicion(e) {
    console.log(this.selectedcondicion);
  }

  changeMes(e) {
    console.log(this.selectedmes);

    //buscar si existe fecha ya cargada para ese mes
    this.loadDateCloses();
  }

  loadDateCloses() {

    this.dataService.getProcesoFecha(this.selectedplan, this.selectedanio, this.selectedmes).subscribe(resp => {

      if (resp.error != "Error") {
        this.data = resp.data;
        this.fechacierre = this.data;
        let splitFC = this.fechacierre.split('-');
        let newDate = new Date(splitFC[1] + "/" + splitFC[0] + "/" + splitFC[2]);
        console.log(newDate);
        this.startDate = new FormControl(newDate);

      }else{
        this.startDate = new FormControl();
        this.fechacierre = undefined;
      }

    }, err => {
      Swal.fire({
        title: 'Error',
        text: 'Ha ocurrido un error al recuperar la información:   ' + err,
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

    });
  }

  fillperiodo(val) {
    this.selectedanio = ''
    this.listanio = []
    this.dataService.getPeriodo(val).subscribe(resp => {
      console.log('entra al periodo')
      if (resp.error = 'Ok') {
        console.log('entra al periodoooo', resp)
        this.listanio = resp.data
        //this.mostraranio = false;
      } else {
        console.log('errorrr');

      }
    }, err => {

    })

  }

  generar() {

    console.log(this.fechacierre);

    if (this.lineaForm.valid && this.anioform.valid && this.planform.valid) {
      if (this.fechacierre != null && this.fechacierre != undefined && this.fechacierre != '') {
        var datasend = {
          id_plan: this.selectedplan,
          id_periodo: this.selectedanio,
          mes: this.selectedmes,
          fcierre: this.fechacierre
        };

        this.dataService.saveProcesoFecha(datasend).subscribe(resp => {

          if (resp.error != "Error") {
            this.data = resp.data;
            Swal.fire({
              icon: 'success',
              title: 'BUEN TRABAJO',
              text: 'Fecha de cierre Guardada correctamente..',
              timer: 4000,
              onOpen: (toast) => {
                toast.addEventListener('mouseenter', Swal.stopTimer)
                toast.addEventListener('mouseleave', Swal.resumeTimer)
                var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
                zippi.play();
              }

              //footer: '<a href>Why do I have this issue?</a>'
            });

          } else {
            Swal.fire({
              title: 'Error',
              text: 'Ha ocurrido un error al almacenar:   ' + resp.mensaje,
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

        }, err => {
          Swal.fire({
            title: 'Error',
            text: 'Ha ocurrido un error al almacenar:   ' + err,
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

        });

      } else {
        this.message("Seleccione la fecha de cierre");
      }
    } else {

      this.message("Seleccione todos los datos.");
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

  addEventI(type: string, event: MatDatepickerInputEvent<Date>) {
    console.info('Fecha Escogida: ' +  `${event.value}`);
    //this.dateIC = new Date(`${event.value}`);
    //this.fechacierre = this.datePipe.transform(this.dateIC.setDate(this.dateIC.getDate()), "dd-MM-yyyy");
    this.fechacierre = this.datePipe.transform(`${event.value}`, "dd-MM-yyyy");
    console.info('Fecha convertida: ' + this.fechacierre);
  }

  reprocesar(){

    if (this.lineaForm.valid && this.anioform.valid && this.planform.valid) {
      var datasend = {
        id_plan: this.selectedplan,
        id_periodo: this.selectedanio,
        mes: this.selectedmes
      };

      this.dataService.callCierreAutomaticas(datasend).subscribe(resp => {

        if (resp.error != "Error") {
          this.data = resp.data;
          Swal.fire({
            icon: 'success',
            title: 'BUEN TRABAJO',
            text: 'Se ejecuto Correctamente..',
            timer: 4000,
            onOpen: (toast) => {
              toast.addEventListener('mouseenter', Swal.stopTimer)
              toast.addEventListener('mouseleave', Swal.resumeTimer)
              var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
              zippi.play();
            }

            //footer: '<a href>Why do I have this issue?</a>'
          });

        } else {
          Swal.fire({
            title: 'Error',
            text: 'Ha ocurrido un error al procesar:   ' + resp.mensaje,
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

      }, err => {
        Swal.fire({
          title: 'Error',
          text: 'Ha ocurrido un error al procesar:   ' + err,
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

      });
    }else{
      this.message("Para realizar el reproceso debe seleccionar el Plan, Periodo y el Mes.");
    }

  }
}
