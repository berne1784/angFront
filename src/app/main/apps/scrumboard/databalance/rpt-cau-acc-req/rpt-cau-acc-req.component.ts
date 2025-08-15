import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { DataBalanceService } from '../Services/dataBalance.service';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { SicService } from 'src/app/_services/sic.service';

@Component({
  selector: 'app-rpt-cau-acc-req',
  templateUrl: './rpt-cau-acc-req.component.html',
  styleUrls: ['./rpt-cau-acc-req.component.scss']
})
export class RptCauAccReqComponent implements OnInit {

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
  anio:string='2025'

  constructor(
      private _formBuilder: FormBuilder, 
      public dataService: DataBalanceService,
      private authenticationService: AuthenticationService,
      public SicService: SicService
  ) {
    this.anio='2021'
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

  }

  fillSelects() {

    this.dataService.getdataHallazgo().subscribe(resp => {
      console.log('esta es la respuesta:: ', resp)
      if (resp.error = 'Ok') {

        this.listplan = resp.data.areaSolicitada;
        this.listanio = resp.data.tipoSolicitud;

      } else {
        console.log('errorrr')
      }
    }, err => {

    });


    this.dataService.getRptConMes().subscribe(async resp => {
      if (resp.error = 'Ok') {
        console.log('Reporte>>>>>', resp);

        this.listMes = resp.data.meses;

      } else {
        console.log('error');
      }

    }, err => {

    });
  }

  changePlan(e) {
    console.log('entra al cambio de plannn', e)
    this.deshAnio = false;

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

    if (this.anioform.valid && this.lineaForm.valid && this.planform.valid) {
      this.dataService.getReporteRequerimiento(this.selectedmes, this.selectedanio, this.selectedplan, this.anio).subscribe(resp => {
        //window.open(resp.data, '_blank');
        var curUser = this.authenticationService.currentUserValue;
        this.SicService.getResponseFile(resp.data,curUser.token).subscribe(respFile => {
          //console.log("Reponse File",respFile);
          var filename = resp.data.substring(resp.data.lastIndexOf('/')+1);
          let binaryData = [];
          binaryData.push(respFile);
          let downloadLink = document.createElement('a');
          downloadLink.href = window.URL.createObjectURL(new Blob(binaryData, { type: 'blob' }));
          downloadLink.setAttribute('download', filename);
          downloadLink.click();
        });
      }, err => {
      });
    } else {

      this.message("Seleccione todos los datos para Generar el Reporte");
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

}
