import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { DataBalanceService } from '../Services/dataBalance.service';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { SicService } from 'src/app/_services/sic.service';

@Component({
  selector: 'app-rpt-por-act',
  templateUrl: './rpt-por-act.component.html',
  styleUrls: ['./rpt-por-act.component.scss']
})
export class RptPorActComponent implements OnInit {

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

  blocked : boolean;

  constructor(
    private _formBuilder: FormBuilder, 
    public dataService: DataBalanceService,
    private authenticationService: AuthenticationService,
    public SicService: SicService,
  ) { }

  ngOnInit(): void {

    this.initForms();
    this.fillSelects();

    this.deshPlan = false;
    this.blocked = false;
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

  async generar() {

    if (this.anioform.valid && this.persform.valid && this.planform.valid) {
      this.blocked = true;
      var response = await this.dataService.getReportActividad(this.selectedplan, this.selectedanio, this.selectedcondicion).toPromise();  
       if(response){
        console.log(response);
        //window.open(response.data, '_blank');
        var curUser = this.authenticationService.currentUserValue;
            this.SicService.getResponseFile(response.data,curUser.token).subscribe(respFile => {
              //console.log("Reponse File",respFile);
              var filename = response.data.substring(response.data.lastIndexOf('/')+1);
              let binaryData = [];
              binaryData.push(respFile);
              let downloadLink = document.createElement('a');
              downloadLink.href = window.URL.createObjectURL(new Blob(binaryData, { type: 'blob' }));
              downloadLink.setAttribute('download', filename);
              downloadLink.click();
            });
       }
       this.blocked = false;
      /*this.dataService.getReportActividad(this.selectedplan, this.selectedanio, this.selectedcondicion).subscribe(resp => {
        window.open(resp.data, '_blank');
      }, err => {
      });*/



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
