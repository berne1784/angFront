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
import { resolve } from 'dns';
var ELEMENT_DATA: PeriodicElement[] = [

];
@Component({
  selector: 'app-apr-act',
  templateUrl: './apr-act.component.html',
  styleUrls: ['./apr-act.component.scss'],
  encapsulation: ViewEncapsulation.None,
  animations: fuseAnimations
})
export class AprActComponent implements OnInit {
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
  readd3: FileReader = new FileReader();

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
  fdesde: any;
  descripcion: any;
  muestracargando: boolean=false;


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

    const data = localStorage.getItem('detalleApr');
    this.datafromlocal = JSON.parse(data);
    //console.log(this.datafromlocal);
    this.initForms();
    this.data = {
      id_actividad_cabecera: this.datafromlocal.id_actividad_cabecera,
      id_actividad_detalle: this.datafromlocal.id_actividad_detalle,
      codigo: this.datafromlocal.codigo,
      mes: this.datafromlocal.ffin.split('-')[1],
      id_plan: this.datafromlocal.id_plan,
      id_periodo: this.datafromlocal.id_periodo
      
    }
    this.fdesde=this.datafromlocal.fdesde;
    this.descripcion=this.datafromlocal.descripcion;

    this.dataService.getDetail(this.data).subscribe(resp => {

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
        if (parseFloat(resp.data[0].presupuestodet )< parseFloat(resp.data[0].gastos)) {
          this.mostrarexceso = true;
        } else {
          this.mostrarexceso = false;
        }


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
    this.muestracargando = false;
  }
  renderImage(e) {
    let reader = new FileReader();
    this.imgList[0] = e.target.files[0];
    reader.readAsDataURL(e.target.files[0]);
    this.fileToUpload = this.imgList[0];
    //this.nombreimg=this.fileToUpload[0].name;
    //this.fileToUpload
    this.pushimagen(this.imgList[0], 0,e);
    this.img1 = this.imgList[0].name;
    setTimeout(() => {
      let img = <HTMLDivElement>document.querySelector(".img-default");
      if (this.fileToUpload.type.substring(0, 5) == 'image') {
        img.style.backgroundImage = `url(${reader.result})`
      } else {
        img.style.backgroundImage = `url('../../assets/images/backgrounds/adj.png')`
      }

    }, 300);

  }

  renderImage2(e) {
    let reader = new FileReader();
    this.imgList[0] = e.target.files[0];
    reader.readAsDataURL(e.target.files[0]);
    this.fileToUpload = this.imgList[0];
    //this.nombreimg=this.fileToUpload[0].name;
    //this.fileToUpload
    this.pushimagen(this.imgList[0], 0,e);
    this.img1 = this.imgList[0].name;
    setTimeout(() => {
      let img = <HTMLDivElement>document.querySelector(".img-defaultfa");
      if (this.fileToUpload.type.substring(0, 5) == 'image') {
        img.style.backgroundImage = `url(${reader.result})`
      } else {
        img.style.backgroundImage = `url('../../assets/images/backgrounds/adj.png')`
      }

    }, 300);

  }

  renderImage3(e) {
    let reader = new FileReader();
    this.imgList[0] = e.target.files[0];
    reader.readAsDataURL(e.target.files[0]);
    this.fileToUpload = this.imgList[0];
    //this.nombreimg=this.fileToUpload[0].name;
    //this.fileToUpload
    this.pushimagen(this.imgList[0], 0,e);
    this.img1 = this.imgList[0].name;
    setTimeout(() => {
      let img = <HTMLDivElement>document.querySelector(".img-defaultex");
      if (this.fileToUpload.type.substring(0, 5) == 'image') {
        img.style.backgroundImage = `url(${reader.result})`
      } else {
        img.style.backgroundImage = `url('../../assets/images/backgrounds/adj.png')`
      }

    }, 300);

  }


  async renderImagerec(e) {
    this.muestracargando = true;
    let reader = new FileReader();
    this.imgList[0] = e.target.files[0];
    reader.readAsDataURL(e.target.files[0]);
    this.readd3 = reader;

    this.fileToUpload = this.imgList[0];
    //this.nombreimg=this.fileToUpload[0].name;
    //this.fileToUpload
    
      this.pushimagenREC(this.imgList[0], 0,e)


  
    this.img4 = this.imgList[0].name;

 

  }


  async pushimagen(data, index = 0,e) {
  
    this.uploading = true;

    const promise = new Promise((resolve, reject) => {
      try {
        this.dataService.upload(data).subscribe(resp => {
         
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
          this.respUpload = null;
        });

      } catch (e) {
        reject();
      }
    });
    return promise;
  }



    async pushimagenREC(data, index = 0,e) {
      let reader = new FileReader();
    reader.readAsDataURL(e.target.files[0]);
    this.uploading = true;
    this.respUpload = null;
    let img = <HTMLDivElement>document.querySelector(".img-defaultex");
     this.dataService.upload(data).subscribe(resp => {
console.log('ESATAAAA ES LA RESPUESTAAAA::::::',resp)
this.respUpload = resp;
      let img = <HTMLDivElement>document.querySelector(".img-defaultrec");
      if (this.fileToUpload.type.substring(0, 5) == 'image') {
        img.style.backgroundImage = `url(${reader.result})`
      } else {
        img.style.backgroundImage = `url('../../assets/images/backgrounds/adj.png')`
      }

      if (this.respUpload != null) {
        this.img4 = this.respUpload.data;
        if (this.fileToUpload.type.substring(0, 5) == 'image') {
          img.style.backgroundImage = `url(${reader.result})`
          this.img4 = this.respUpload.data;
          
        } else {
          img.style.backgroundImage = `url('../../assets/images/backgrounds/adj.png')`
          this.img4 = this.respUpload.data;
          
        }
      } else {
        this.img4 = null;
        img.style.backgroundImage = `url('../../assets/images/backgrounds/addjj.png')`;
        
      }

      this.muestracargando=false;
      return this.respUpload = resp;
    
   
   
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
          this.muestracargando = false;

        }

      });
      this.respUpload = null;
    });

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


    this.myFlagForButtonToggle = e.value;
    this.aprForm = this._formBuilder.group({
      calif: ['', Validators.required],
      observacion: ['', ''],

    });

    this.recForm = this._formBuilder.group({

      observacion: ['', Validators.required],

    });
    this.accion = e.value;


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
    
    this.guardar();
  }

  guardar() {
    this.datosGuardar = {};
    if (this.accion == 'REC') {
      

      var data = this.datafromlocal.codigo.split('.');
      this.datosGuardar = {
        id_cabecera: this.datafromlocal.id_actividad_cabecera,
        id_detalle: this.datafromlocal.id_actividad_detalle,
        codigo: this.datafromlocal.codigo,
        mes: this.datafromlocal.ffin.split('-')[1],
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
      var data = this.datafromlocal.codigo.split('.');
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
        id_perspectiva: data[0],
        id_objetivo: data[1],
        id_linea: data[2],

      }
    }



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
        this.router.navigate(['boards/14/listaaprobacion']);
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
      this.router.navigate(['boards/14/listaaprobacion']);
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
