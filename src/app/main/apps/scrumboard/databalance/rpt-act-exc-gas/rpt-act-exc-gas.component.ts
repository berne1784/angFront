import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { DataBalanceService } from '../Services/dataBalance.service';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { SicService } from 'src/app/_services/sic.service';

@Component({
  selector: 'app-rpt-act-exc-gas',
  templateUrl: './rpt-act-exc-gas.component.html',
  styleUrls: ['./rpt-act-exc-gas.component.scss']
})
export class RptActExcGasComponent implements OnInit {

  listplan: any = [];
  selectedplan: string = '';

  listanio: any = [];
  selectedanio: string = '';

  selectedproceso: any[] = [];
  listProceso: any = [];

  selectedmes: string = '';
  listMes: any = [];

  selectedPlan: string = '';

  deshPlan: boolean = true;
  deshAnio: boolean = true;
  deshCondicion: boolean = true;
  deshMes: boolean = true;

  anioform: FormGroup;
  planform: FormGroup;
  persform: FormGroup;
  lineaForm: FormGroup;

  listActExceso : any[] = [];
  rowGroupMetadata: any;

  deshProceso = false;

  data : any;

  constructor(private _formBuilder: FormBuilder, 
              public dataService: DataBalanceService,
              private authenticationService: AuthenticationService,
              public SicService: SicService,
  ) { }

  ngOnInit(): void {

    this.initForms();
    this.fillSelects();
    this.deshPlan = false;
    this.updateRowGroupMetaData();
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

  onSort() {
    this.updateRowGroupMetaData();
}

  updateRowGroupMetaData() {
      console.log(this.listActExceso),
      this.rowGroupMetadata = {};
      let sumPres = 0;
      let sumGasto = 0;
      if (this.listActExceso) {
          for (let i = 0; i < this.listActExceso.length; i++) {
              let rowData = this.listActExceso[i];
              let representativeName = rowData.codigo+'';
              //console.log(representativeName);
              let TotalPresupuesto = Number(rowData.presupuestodet);
              let TotalGasto = Number(rowData.gastosdet);



              console.log(i+" - "+representativeName+" - "+rowData.mes+" - "+TotalPresupuesto+" - "+TotalGasto+" - "+rowData.presupuesto);

              if (i == 0) {
                  this.rowGroupMetadata[representativeName] = { index: 0, size: 1, TotalPresupuesto : Number(rowData.presupuesto), TotalGasto : Number(rowData.gastos) };
                  sumPres = 0;
                  sumGasto = 0;    
              }else {
                sumPres = sumPres + TotalPresupuesto;
                sumGasto = sumGasto + TotalGasto;
                let previousRowData = this.listActExceso[i - 1];
                let previousRowGroup = previousRowData.codigo+'';
                if (representativeName === previousRowGroup){
                  console.log(i+" - "+representativeName+" - "+rowData.mes+" - "+rowData.presupuesto+" - "+rowData.gastos);
                  this.rowGroupMetadata[representativeName].size++;
                  this.rowGroupMetadata[representativeName].TotalPresupuesto = Number(rowData.presupuesto);
                  this.rowGroupMetadata[representativeName].TotalGasto = Number(rowData.gastos);       
                  sumPres = 0; 
                  sumGasto = 0;        
                }else
                {
                  this.rowGroupMetadata[representativeName] = { index: i, size: 1, TotalPresupuesto : Number(rowData.presupuesto), TotalGasto : Number(rowData.gastos) };   
                  if ((this.listActExceso[i + 1]) != undefined ){
                    if ((this.listActExceso[i + 1]).codigo === representativeName){
                      console.log("SIGUE SUMANDO");
                    }else{
                      sumPres = 0;
                      sumGasto = 0;   
                    }
                  }
       
                }
                
              }
              console.log(this.rowGroupMetadata[representativeName]);

          }
          
      }
  }


  fillSelects() {

    this.dataService.getRptConMes().subscribe(async resp => {
      if (resp.error = 'Ok') {
        console.log('Reporte>>>>>', resp);

        this.listplan = resp.data.planes;
        //this.listCondicion = resp.data.clasificacion;
        this.listMes = resp.data.meses;

      } else {
        console.log('error');
      }

    }, err => {

    });
  }

  search() {

    this.dataService.getActivityExcGast(this.data).subscribe(async resp => {
      if (resp.error = 'Ok') {
        console.log('Reporte>>>>>', resp);

        this.listActExceso = resp.data;
        this.updateRowGroupMetaData();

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
    this.selectedplan = e.value;

  }

  changeAnio(e) {
    //this.deshabilitacampos = false;
    console.log('entra al cambio de anio', e.value);
    this.deshCondicion = false;
    this.deshMes = false;
    this.data = {id_plan : this.selectedplan, id_periodo : e.value};
    this.search();
  }

  changeProceso(e) {
    console.log(this.selectedproceso);

    //this.search();
    //this.bloquearboton = false;
  }

  changeCondicion(e) {
    //console.log(this.selectedcondicion);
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

  downloadAnexo(link : string){
    //window.open(link, '_blank');
    var filename = link.substring(link.lastIndexOf('/')+1);
    if((link.indexOf('.xls') !== -1) || (link.indexOf('.xlsx') !== -1)){ //Excel
      var curUser = this.authenticationService.currentUserValue;
      this.SicService.getResponseFile(link,curUser.token).subscribe(respFile => {
        let binaryData = [];
        binaryData.push(respFile);
        let downloadLink = document.createElement('a');
        downloadLink.href = window.URL.createObjectURL(new Blob(binaryData, { type: 'blob' }));
        downloadLink.setAttribute('download', filename);
        downloadLink.click();
      });
    }
    if(link.indexOf('.pdf') !== -1) {
      var curUser = this.authenticationService.currentUserValue;
      this.SicService.getResponsePDFFile(link,curUser.token).subscribe(respFile => { //PDF
        let file = new File([respFile], filename, {type: "application/pdf"});
        //console.log("File",file);
        let fileurl = URL.createObjectURL(file);
        //console.log("File URL",fileurl);
        window.open(fileurl,"_blank");
      });
    }
  }

  /*generar() {

    if (this.anioform.valid && this.persform.valid && this.planform.valid) {
      this.dataService.getReportActividad(this.selectedplan, this.selectedanio, this.selectedcondicion).subscribe(resp => {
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
      })
    } else {

      this.message("Seleccione todos los datos para Generar el Reporte");
    }

  }*/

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
