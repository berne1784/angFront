import { Component, OnInit, Pipe } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { DataBalanceService } from '../Services/dataBalance.service';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { SicService } from 'src/app/_services/sic.service';
import { DomSanitizer, SafeHtml, SafeStyle, SafeScript, SafeUrl, SafeResourceUrl } from '@angular/platform-browser';
@Component({
  selector: 'app-rpt-cau-acc',
  templateUrl: './rpt-cau-acc.component.html',
  styleUrls: ['./rpt-cau-acc.component.scss']
})

export class RptCauAccComponent implements OnInit {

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

  anio_pre: any;
  plan_pre: any;

/*   urlSafe: String='https://serviciosenlinea.crea.fin.ec:8185/docsDataBalanced/CausasyAccionesDB1614195804025.html';
 */
  constructor(
    private _formBuilder: FormBuilder, 
    public dataService: DataBalanceService,
    private authenticationService: AuthenticationService,
    public SicService: SicService,
    ) { }

  ngOnInit(): void {

    this.lineaForm = this._formBuilder.group({
      addLinea: ['', Validators.required],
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
    this.deshPlan = false;
    this.initForms();
    this.fillSelects();
  }

  initForms() {
    this.planform = this._formBuilder.group({
      addplan: ['', Validators.required],
    });
    this.anioform = this._formBuilder.group({
      addanio: ['2020', Validators.required],
    });
  }
  
  fillSelects() {
    this.fill();
  }

  async fill() {
    await this.dataService.obtenerPlanAnio().subscribe(async resp => {
      if (resp.error = 'Ok') {
        console.log('Data>>>>>>>', resp);

        this.plan_pre = resp.data.plan_predeterminado;
        this.anio_pre = resp.data.anio_predeterminado;
        
        this.listplan = resp.data.planes;
        this, this.listanio = resp.data.periodos;

        this.selectedplan = this.plan_pre;
        this.fillperiodo(this.selectedplan);

        console.log('Plan>>>>>>>', this.plan_pre);
        this.selectedanio = this.anio_pre;
        this.anioform.get('addanio').setValue(this.selectedanio);
        this.planform.get('addplan').setValue(this.selectedplan);
      } else {
        console.log('error')
      }
    }, err => {	

    })
  }

  fillperiodo(val) {
    this.selectedanio = ''
    this.listanio = []
    this.dataService.getPeriodo(val).subscribe(resp => {
      console.log('entra al periodo')
      if (resp.error = 'Ok') {
        console.log('entra al periodoooo', resp)
        this.listanio = resp.data
      } else {
        console.log('errorrr');
      }
    }, err => {
    })
  }

  changeMes(e) {
    console.log(this.selectedmes);
  }

  changeAnio(e) {
    console.log('entra al cambio de anio', e.value)
    this.selectedanio = e.value;
  }
/*   transform(value: string, type: string): SafeHtml | SafeStyle | SafeScript | SafeUrl | SafeResourceUrl {
    switch (type) {
      case 'html':
        return this._sanitizer.bypassSecurityTrustHtml(value);
      case 'style':
        return this._sanitizer.bypassSecurityTrustStyle(value);
      case 'script':
        return this._sanitizer.bypassSecurityTrustScript(value);
      case 'url':
        return this._sanitizer.bypassSecurityTrustUrl(value);
      case 'resourceUrl':
        return this._sanitizer.bypassSecurityTrustResourceUrl(value);
      default:
        return this._sanitizer.bypassSecurityTrustHtml(value);
    }
  } */

  generar() {

    this.dataService.getReporteCausaAccion(this.selectedmes, this.selectedanio).subscribe(resp => {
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
