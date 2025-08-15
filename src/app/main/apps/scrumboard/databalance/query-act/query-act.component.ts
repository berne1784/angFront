import { SelectionModel } from '@angular/cdk/collections';
import { Component, OnInit, ViewChild, ViewEncapsulation, ɵConsole } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { url } from 'inspector';
import { fuseAnimations } from 'src/@fuse/animations';
import { PeriodicElement } from '../../Risks/ana-risks/ana-risks.component';
import { DataBalanceService } from '../Services/dataBalance.service';
import Swal from 'sweetalert2';
import { RiskService } from '../../../_services/risk.service';
import { Router } from '@angular/router';
import { MatPaginator } from '@angular/material/paginator';
var ELEMENT_DATA: PeriodicElement[] = [

];
@Component({
  selector: 'app-query-act',
  templateUrl: './query-act.component.html',
  styleUrls: ['./query-act.component.scss']
})
export class QueryActComponent implements OnInit {

  options: any = [{ id: 'APR', option: 'APROBAR' }, { id: 'REC', option: 'RECHAZAR' }];
  selecteddes: string;
  imgList: any = [];
  img1: any;
  img2: any;
  img3: any;
  img4: any;
  datafromlocal: any;
  fileToUpload: File = null;
  uploading: boolean;
  nombreimg: any;
  infoForm: FormGroup;
  valorForm: FormGroup;
  excForm: FormGroup;
  aprForm: FormGroup;
  recForm: FormGroup;
  displayedColumns: string[] = ['id', 'rechazo', 'adjunto'];
  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
  selection = new SelectionModel<PeriodicElement>(true, []);
  myFlagForButtonToggle: any;
  tipoactividad: any = "";
  mes: any = "";
  meta: any = "";
  indicador: any = "";
  entregable: any = "";
  descRelacionMedir: any = "";
  data: any;

  listrefuse: any;
  @ViewChild(MatPaginator) paginator: MatPaginator;

  public array: any;

  public pageSize = 10;
  public currentPage = 0;
  public totalSize = 0;

  afuConfig = {
    multiple: false,
    formatsAllowed: ".jpg,.png",
    maxSize: "1",
    uploadAPI: {

    },
    theme: "dragNDrop",
    hideProgressBar: true,
    hideResetBtn: true,
    hideSelectBtn: true,
    fileNameIndex: true,
    replaceTexts: {
      selectFileBtn: 'Select Files',
      resetBtn: 'Reset',
      uploadBtn: 'Upload',
      dragNDropBox: 'Drag N Drop',
      attachPinBtn: 'Attach Files...',
      afterUploadMsg_success: 'Successfully Uploaded !',
      afterUploadMsg_error: 'Upload Failed !',
      sizeLimit: 'Size Limit'
    }
  };
  widgets: any;
  widget1SelectedYear = '2016';
  widget5SelectedDay = 'today';
  chartOptions = {
    responsive: true,
    "spanGaps": false, "legend": { "display": false },
  };
  mostrarexceso: boolean;
  datosGuardar: {};
  dataactividad: any;
  accion: any;
  respUpload: any;
  mostrarpresu: boolean;
  bloquearboton: boolean=false;


  constructor(private _formBuilder: FormBuilder,
    public dataService: DataBalanceService,
    public riskService: RiskService,
    public router: Router) {


      this.bloquearboton=false;
    this.widgets = {
      "widget1": {
        "chartType": "line",
        "datasets": {
          "2016": [{ "label": "Conseguido", "data": [1.2, 0.3, 0.5, 0.99, 0.73, 0.25, 1, 0.6, 0.21, 0.25, 0.98, 0.14], "fill": "start" }, { "label": "Esperado", "data": [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], "fill": "start" }],
          "2017": [{ "label": "Sales", "data": [2.2, 2.9, 3.9, 2.5, 3.8, 3.2, 2.9, 1.9, 3, 0, 1, 3.8], "fill": "start" }],
          "2018": [{ "label": "Sales", "data": [3.9, 2.5, 3.8, 4.1, 1.9, 3, 3.8, 3.2, 2.9, 3.4, 2.2, 2.9], "fill": "start" }]
        },
        "labels": ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"],
        "colors": [{
          "borderColor": "#42bff7", "backgroundColor": "#42bff7", "pointBackgroundColor": ["#1e88e5", "#000000", "#D61808", "#ffff", "#D61808", "#D61808", "#D61808", "#D61808", "#D61808", "#D61808", "#D61808", "#D61808"],
          "pointHoverBackgroundColor": ["#1e88e5"], "pointBorderColor": "#ffffff", "pointHoverBorderColor": "#ffffff"
        }, {
          "borderColor": "#c6ecfd", "backgroundColor": "#c6ecfd", "pointBackgroundColor": "#1e88e5",
          "pointHoverBackgroundColor": "#1e88e5", "pointBorderColor": "#ffffff", "pointHoverBorderColor": "#ffffff"
        }],
        "options": {
          "spanGaps": false, "legend": { "display": false },
          "maintainAspectRatio": false,
          "layout": { "padding": { "top": 32, "left": 32, "right": 32 } }, "elements": {
            "point": { "radius": 4, "borderWidth": 2, "hoverRadius": 4, "hoverBorderWidth": 2 },
            "line": { "tension": 0 }
          }, "scales": {
            "xAxes": [{
              "gridLines": { "display": false, "drawBorder": false, "tickMarkLength": 18 },
              "ticks": { "fontColor": "#ffffff" }
            }], "yAxes": [{ "display": false, "ticks": { "min": 0, "max": 1.5, "stepSize": 0.01 } }]
          },
          "plugins": { "filler": { "propagate": false }, "xLabelsOnTop": { "active": true } }
        }
      }
    };

  }

  ngOnInit(): void {
    this.bloquearboton=false;

    const data = localStorage.getItem('detalleQry');
    this.datafromlocal = JSON.parse(data);
    this.initForms();
    this.data = {
      id_actividad_cabecera: this.datafromlocal.id_actividad_cabecera,
      id_actividad_detalle: this.datafromlocal.id_actividad_detalle,
      codigo: this.datafromlocal.codigo,
      mes: this.datafromlocal.finicio.split('-')[1],
      id_plan: this.datafromlocal.id_plan,
      id_periodo: this.datafromlocal.id_periodo
    }

    console.log(JSON.stringify(this.data));

    this.dataService.getDetail(this.data).subscribe(resp => {
      console.log('Datos:', resp.data[0]);

      if (resp.error == "Ok") {

        this.dataactividad = resp.data[0];
        this.tipoactividad = resp.data[0].nombre_tipo_actividad;
        this.mes = resp.data[0].mes;
        this.meta = resp.data[0].meta;
        this.indicador = resp.data[0].indicador;
        this.entregable = this.datafromlocal.entregable;
        this.descRelacionMedir = resp.data[0].descRelacionMedir;
        this.valorForm.get('presupuesto').setValue(resp.data[0].presupuestodet);
        this.infoForm.get('observacion').setValue(resp.data[0].observacion_actividad);
        this.valorForm.get('observacion').setValue(resp.data[0].observacion_gasto);
        this.valorForm.get('gasto').setValue(resp.data[0].gastos);
        this.excForm.get('observacion').setValue(resp.data[0].observacion_exceso);

        this.img1 = resp.data[0].anexo_act;
        this.img2 = resp.data[0].anexo_gasto;
        this.img3 = resp.data[0].anexo_exceso;

        console.log(resp.data[0].presupuestodet);
        console.log(resp.data[0].gastos);
        
        if (parseFloat(resp.data[0].presupuestodet) < parseFloat(resp.data[0].gastos)) {
          this.mostrarexceso = true;
        } else {
          this.mostrarexceso = false;
        }

        console.log('this.mostrarexceso: ',this.mostrarexceso);

        console.log("Rechazadas", resp.data[0].rechazados.length);

        if (resp.data[0].rechazados.length > 0) {
          this.listrefuse = resp.data[0].rechazados;
          ELEMENT_DATA = this.listrefuse;
          this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
          this.dataSource.paginator = this.paginator;
          this.paginator._intl.itemsPerPageLabel = 'Items por página';
        }else{
          ELEMENT_DATA = this.listrefuse;
          this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
          this.dataSource.paginator = this.paginator;
          this.paginator._intl.itemsPerPageLabel = 'Items por página';
        }

      } else {
        console.log("Mostar mensaje de error")
      }
    }, err => {
      console.log('error:   ' + err);
    });

  }

  initForms() {
    this.infoForm = this._formBuilder.group({

      observacion: [''],
    });

    this.valorForm = this._formBuilder.group({
      observacion: [''],
      presupuesto: ['200', ''],
      gasto: [''],
    });

    this.excForm = this._formBuilder.group({
      observacion: [''],

    });

    this.aprForm = this._formBuilder.group({
      calif: ['', Validators.required],
      observacion: ['', ''],

    });

    this.recForm = this._formBuilder.group({

      observacion: ['', Validators.required],

    });
    if (this.datafromlocal.presupuesto == 0) {
      this.mostrarpresu = false;

    } else {
      this.mostrarpresu = true;

    }

  }
  clickInputFile() {
    let input = document.getElementById("imageQuest");
    input.click();
  }
  clickInputFile2() {
    let input = document.getElementById("imageQuestfa");
    input.click();
  }
  clickInputFile3() {
    let input = document.getElementById("imageQuestex");
    input.click();
  }


  clickInputFilerec() {
    let input = document.getElementById("imageQuestrec");
    input.click();
  }
  renderImage(e) {
    //console.log('entra aqui', 0)
    let reader = new FileReader();
    this.imgList[0] = e.target.files[0];
    reader.readAsDataURL(e.target.files[0]);
    this.fileToUpload = this.imgList[0];
    //this.nombreimg=this.fileToUpload[0].name;
    //this.fileToUpload
    console.log(this.fileToUpload);
    this.pushimagen(this.imgList[0], 0);
    this.img1 = this.imgList[0].name;
    setTimeout(() => {
      let img = <HTMLDivElement>document.querySelector(".img-default");
      console.log('result:    ', this.fileToUpload.type.substring(0, 5))
      if (this.fileToUpload.type.substring(0, 5) == 'image') {
        img.style.backgroundImage = `url(${reader.result})`
      } else {
        img.style.backgroundImage = `url('../../assets/images/backgrounds/adj.png')`
      }

    }, 300);

  }

  renderImage2(e) {
    //console.log('entra aqui', 0)
    let reader = new FileReader();
    this.imgList[0] = e.target.files[0];
    reader.readAsDataURL(e.target.files[0]);
    this.fileToUpload = this.imgList[0];
    //this.nombreimg=this.fileToUpload[0].name;
    //this.fileToUpload
    console.log(this.fileToUpload);
    this.pushimagen(this.imgList[0], 0);
    this.img1 = this.imgList[0].name;
    setTimeout(() => {
      let img = <HTMLDivElement>document.querySelector(".img-defaultfa");
      console.log('result:    ', this.fileToUpload.type.substring(0, 5))
      if (this.fileToUpload.type.substring(0, 5) == 'image') {
        img.style.backgroundImage = `url(${reader.result})`
      } else {
        img.style.backgroundImage = `url('../../assets/images/backgrounds/adj.png')`
      }

    }, 300);

  }

  renderImage3(e) {
    //console.log('entra aqui', 0)
    let reader = new FileReader();
    this.imgList[0] = e.target.files[0];
    reader.readAsDataURL(e.target.files[0]);
    this.fileToUpload = this.imgList[0];
    //this.nombreimg=this.fileToUpload[0].name;
    //this.fileToUpload
    console.log(this.fileToUpload);
    this.pushimagen(this.imgList[0], 0);
    this.img1 = this.imgList[0].name;
    setTimeout(() => {
      let img = <HTMLDivElement>document.querySelector(".img-defaultex");
      console.log('result:    ', this.fileToUpload.type.substring(0, 5))
      if (this.fileToUpload.type.substring(0, 5) == 'image') {
        img.style.backgroundImage = `url(${reader.result})`
      } else {
        img.style.backgroundImage = `url('../../assets/images/backgrounds/adj.png')`
      }

    }, 300);

  }


  renderImagerec(e) {
    //console.log('entra aqui', 0)
    let reader = new FileReader();
    this.imgList[0] = e.target.files[0];
    reader.readAsDataURL(e.target.files[0]);
    this.fileToUpload = this.imgList[0];
    //this.nombreimg=this.fileToUpload[0].name;
    //this.fileToUpload
    console.log(this.fileToUpload);
    this.pushimagen(this.imgList[0], 0);
    this.img4 = this.imgList[0].name;


    console.log()
    setTimeout(() => {
      let img = <HTMLDivElement>document.querySelector(".img-defaultrec");
      console.log('result:    ', this.fileToUpload.type.substring(0, 5))
      if (this.fileToUpload.type.substring(0, 5) == 'image') {
        img.style.backgroundImage = `url(${reader.result})`
      } else {
        img.style.backgroundImage = `url('../../assets/images/backgrounds/adj.png')`
      }

      if (this.respUpload != null) {
        this.img4 = this.respUpload.data;
        if (this.fileToUpload.type.substring(0, 5) == 'image') {
          img.style.backgroundImage = `url(${reader.result})`
        } else {
          img.style.backgroundImage = `url('../../assets/images/backgrounds/adj.png')`
        }
      } else {
        this.img1 = null;
        img.style.backgroundImage = `url('../../assets/images/backgrounds/addjj.png')`;
      }

    }, 300);

  }


  pushimagen(data, index = 0) {
    this.uploading = true;

    const promise = new Promise((resolve, reject) => {
      try {
        this.dataService.upload(data).subscribe(resp => {
          console.log('ESTA ES LA RESPUESTA::::.     ', resp)
          this.respUpload = resp;
        }, err => {
          Swal.fire({
            title: 'Error',
            text: 'Ha ocurrido un error al almacenar el archivo:   ' + err,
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
          console.log('ESTA ES LA EROOOOOORRR::::.     ', err)
          this.respUpload = null;
        });

      } catch (e) {
        reject();
      }
    });
    return promise;
  }


  descargarImg1() {
    window.open(this.img1, '_blank');
  }

  descargarImg2() {
    window.open(this.img2, '_blank');
  }

  descargarImg3() {
    window.open(this.img3, '_blank');
  }

  changetogle(e) {


    console.log('entra al changeeeeeee', e)
    this.myFlagForButtonToggle = e.value;
    this.aprForm = this._formBuilder.group({
      calif: ['', Validators.required],
      observacion: ['', ''],

    });

    this.recForm = this._formBuilder.group({

      observacion: ['', Validators.required],

    });
    this.accion = e.value;
    console.log('esta es la acciooooooooooooooooon', this.accion)


    if (this.accion == 'APR') {
      this.aprForm.get('calif').setValue(this.datafromlocal.meta);

    } else {
      this.aprForm.get('calif').setValue(
        null);

    }


  }

  saveApr() {



    if (this.myFlagForButtonToggle == undefined) {
      Swal.fire({
        title: 'Error',
        text: 'Por favor elige Aprobar o Rechazar ',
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
      return;
    }

    console.log('maoooooooooooooooooooooooooooooooooo', this.myFlagForButtonToggle, this.accion)
    console.log('validaaaaaaaaaaaaaaaaaaaaar', this.aprForm.invalid)
    console.log('validacioooooooooooooon', (this.myFlagForButtonToggle.value == 'APR' && this.aprForm.invalid))

    if (this.myFlagForButtonToggle == "APR") {
      if (this.aprForm.invalid) {
        Swal.fire({
          title: 'Error',
          text: 'Por favor completa el campo  calificacion ',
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
        return;
      }
    } else {
      if (this.recForm.invalid) {
        Swal.fire({
          title: 'Error',
          text: 'Por favor completa la observación del rechazo ',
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
        return;
      }


    }
    console.log('Estos son los aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa', this.accion);
    this.guardar();
  }

  guardar() {
    console.log('Estos son los asdasdasdasdasdfdgsdfgsdfgsdfgsdfgsdfgsdfgdsfgdsfgdsf', this.accion);
    this.datosGuardar = {};
    if (this.accion == 'REC') {
      console.log('EN EL REC')

      var data = this.datafromlocal.codigo.split('.');
      this.datosGuardar = {
        id_cabecera: this.datafromlocal.id_actividad_cabecera,
        id_detalle: this.datafromlocal.id_actividad_detalle,
        codigo: this.datafromlocal.codigo,
        mes: this.datafromlocal.finicio.split('-')[1],
        accion: 'REC',

        id_perspectiva: data[0],
        id_objetivo: data[1],
        id_linea: data[2],
        obsapr: this.aprForm.get('observacion') == undefined ? null : this.aprForm.get('observacion').value,
        obsrec: this.recForm.get('observacion') == undefined ? null : this.recForm.get('observacion').value,
        anexorech: this.img4,
        id_plan: this.datafromlocal.id_plan,
        id_periodo: this.datafromlocal.id_periodo,

      }
    } else {
      console.log('EN EL APR')
      this.datosGuardar = {
        id_cabecera: this.datafromlocal.id_actividad_cabecera,
        id_detalle: this.datafromlocal.id_actividad_detalle,
        codigo: this.datafromlocal.codigo,
        mes: this.datafromlocal.finicio.split('-')[1],
        accion: 'APR',
        logro: this.aprForm.get('calif') == undefined ? null : this.aprForm.get('calif').value,
        obsapr: this.aprForm.get('observacion') == undefined ? null : this.aprForm.get('observacion').value,
        obsrec: this.recForm.get('observacion') == undefined ? null : this.recForm.get('observacion').value,
        anexorech: this.img4,
        id_plan: this.datafromlocal.id_plan,
        id_periodo: this.datafromlocal.id_periodo,

      }
    }


    console.log('GUARDAAAAAAAAAAAAA', JSON.stringify(this.datosGuardar));

    this.bloquearboton=true;

    this.dataService.saveAprRec(this.datosGuardar).subscribe(resp => {

      if (resp.error != "Error") {
        this.data = resp.data;
        Swal.fire({
          icon: 'success',
          title: 'BUEN TRABAJO',
          text: 'Actividad cargada con éxito',
          timer: 4000,
          onOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer)
            toast.addEventListener('mouseleave', Swal.resumeTimer)
            var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
            zippi.play();
          }

          //footer: '<a href>Why do I have this issue?</a>'
        });

        this.ngOnInit();
        this.router.navigate(['boards/' + localStorage.getItem('idproceso')]);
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
      this.bloquearboton=false;
      this.router.navigate(['boards/'+localStorage.getItem('idproceso')]);
      // this.router.navigate(['boards/']); 
      //this.router.navigate(['boards/'+localStorage.getItem('idproceso')]);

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



    })
  }

}
