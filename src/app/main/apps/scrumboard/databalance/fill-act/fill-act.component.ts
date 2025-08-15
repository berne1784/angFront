import { SelectionModel } from '@angular/cdk/collections';
import { Component, OnInit, ViewChild, ViewEncapsulation, ɵConsole } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormGroupDirective, NgForm, Validators } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { url } from 'inspector';
import { fuseAnimations } from 'src/@fuse/animations';
import { PeriodicElement } from '../../Risks/ana-risks/ana-risks.component';
import { DataBalanceService } from '../Services/dataBalance.service';
import Swal from 'sweetalert2';
import { RiskService } from '../../../_services/risk.service';
import { environment } from 'src/environments/environment';
import { ErrorStateMatcher } from '@angular/material/core';
import { ReturnStatement } from '@angular/compiler';
import { resolve } from 'dns';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { ActivatedRoute, Router } from '@angular/router';
import { MatPaginator } from '@angular/material/paginator';

export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = form && form.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}




var ELEMENT_DATA: PeriodicElement[] = [

];
@Component({
  selector: 'app-fill-act',
  templateUrl: './fill-act.component.html',
  styleUrls: ['./fill-act.component.scss'],
  encapsulation: ViewEncapsulation.None,
  animations: fuseAnimations
}) 
export class FillActComponent implements OnInit {
  imgList: any = [];
  img1: any;
  img2: any;
  img3: any;
  gasto: any;
  presupuesto: any;
  datafromlocal: any;
  fileToUpload: File = null;
  uploading: boolean;
  nombreimg: any;
  infoForm: FormGroup;
  valorForm: FormGroup; 
  excForm: FormGroup;
  displayedColumns: string[] = ['id', 'rechazo', 'adjunto'];
  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
  selection = new SelectionModel<PeriodicElement>(true, []);
  muestracargando: boolean = false;
  tipoactividad: any = "";
  mes: any = "";
  meta: any = "";
  indicador: any = "";
  entregable: any = "";
  descRelacionMedir: any = "";
  data: any;
  datosguardar: any;
  respUpload: any;
  bloquearboton: boolean = false;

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
  mostrarexceso: boolean = false;
  mostrarpresu: boolean;
  readd: FileReader = new FileReader();
  readd3: FileReader = new FileReader();
  listrefuse: any;
  @ViewChild(MatPaginator) paginator: MatPaginator;
  data2: any;
  periodo: any;
  plan: any;
  pesp: any;
  obj: any;
  linea: any;
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }
  constructor(private _formBuilder: FormBuilder,
    public dataService: DataBalanceService,
    public riskService: RiskService,
    public router: Router) {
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

    this.bloquearboton = false;
    this.muestracargando = false;

  }

  ngOnInit(): void {
    this.bloquearboton = false;

    const data = localStorage.getItem('detalle');
    this.datafromlocal = JSON.parse(data);

    this.initForms();
    this.fillrefuse(this.datafromlocal.codigo);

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
        this.periodo=resp.data[0].id_periodo;
        this.plan=resp.data[0].id_plan;
        this.pesp=resp.data[0].id_perspectiva;
        this.obj=resp.data[0].id_objetivo;
        this.linea=resp.data[0].id_linea;
        this.tipoactividad = resp.data[0].nombre_tipo_actividad;
        this.mes = resp.data[0].mes;
        this.meta = resp.data[0].meta;
        this.indicador = resp.data[0].indicador;
        this.entregable = this.datafromlocal.entregable;
        this.descRelacionMedir = resp.data[0].descRelacionMedir;
        this.valorForm.get('presupuesto').setValue(resp.data[0].presupuestodet);

        //cambio 03/06/2021
        if(resp.data[0].anexo_exceso != ''){
          this.valorForm.get('gasto').setValue(resp.data[0].gastos);
          if (parseFloat(resp.data[0].presupuestodet) < parseFloat(resp.data[0].gastos)) {
            this.mostrarexceso = true;
            this.img3=resp.data[0].anexo_exceso
            console.log(resp.data[0].anexo_exceso);
          } else {
            this.mostrarexceso = false;
          }
        }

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


        this.data2 = {
          id_actividad_cabecera: this.datafromlocal.id_actividad_cabecera,
          id_actividad_detalle: this.datafromlocal.id_actividad_detalle,
          id_periodo:this.periodo,
          id_plan :this.plan,
          id_linea :this.linea,
          id_perspectiva :this.pesp,
          id_objetivo :this.obj
          
        }
    console.log('ENVIOOOOOO', JSON.stringify(this.data2))
        this.dataService.getPOA(this.data2).subscribe(resp => {
          console.log('Datos2222222222222222222222:', resp.data);
    
          if (resp.error == "Ok") {
            
            console.log("maoooooooooooooooooooooooooo", resp.data);
    
    
    
          } else {
            console.log("Mostar mensaje de error")
          }
        }, err => {
          console.log('error:   ' + err);
        });

      } else {
        console.log("Mostar mensaje de error")
      }
    }, err => {
      console.log('error:   ' + err);
    });

this.img1=this.datafromlocal.anexo_act


  }


  fillrefuse(codigo) {

    console.log('ENTRA EN EL REFUSEEEE')
    let datarefuse = {
      codigo: codigo
    }
    this.dataService.getrefuse(datarefuse).subscribe(resp => {
      //console.log('DatoEWERSFDVGSDFGSDFGDSFGSDFGSDFGDSFGDSFs:', resp.data[0]);

      if (resp.error == "Ok") {
        this.listrefuse = resp.data;
        ELEMENT_DATA = this.listrefuse;
        this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
        this.dataSource.paginator = this.paginator;
        this.paginator._intl.itemsPerPageLabel = 'Items por página';
      } else {
        console.log("Mostar mensaje de error")
      }
    }, err => {
      console.log('error:   ' + err);
    });
  }
  initForms() {


    console.log('acttttttttttttttttttttttttttttttttttt', this.datafromlocal)
    this.infoForm = this._formBuilder.group({

      observacion: ['', Validators.required],
    });

    if (this.datafromlocal.presupuesto == 0) {
      this.mostrarpresu = false;

      this.valorForm = this._formBuilder.group({
        observacion: ['', ''],
        presupuesto: ['0', ''],
        gasto: ['', ''],
      });

      this.excForm = this._formBuilder.group({
        observacion: ['', ''],

      });

    } else {

      this.mostrarpresu = true;
      this.valorForm = this._formBuilder.group({
        observacion: ['', Validators.required],
        presupuesto: ['0', ''],
        gasto: ['', Validators.required],
      });

      this.excForm = this._formBuilder.group({
        observacion: ['', Validators.required],

      });
    }


  }
  clickInputFile() {

    let input = document.getElementById("imageQuest");
    input.click();
    this.muestracargando = false;
  }
  clickInputFile2() {
    let input = document.getElementById("imageQuestfa");
    input.click();
  }
  clickInputFile3() {
    let input = document.getElementById("imageQuestex");
    input.click();
    this.muestracargando = false;
  }

  async renderImage(e) {
    this.muestracargando = true;
    //console.log('entra aqui', 0)
    let reader = new FileReader();
    this.imgList[0] = e.target.files[0];
    reader.readAsDataURL(e.target.files[0]);
    this.readd = reader;
    this.fileToUpload = this.imgList[0];
    //this.nombreimg=this.fileToUpload[0].name;
    //this.fileToUpload

    await this.pushimagen(this.imgList[0], 0);
    this.img1 = null;
    setTimeout(() => {
      let img = <HTMLDivElement>document.querySelector(".img-default");
      console.log('result:    ', this.fileToUpload.type.substring(0, 5));
      if (this.respUpload != null) {
        this.img1 = this.respUpload.data;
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



  async renderImage3(e) {
    this.muestracargando = true;
    //console.log('entra aqui', 0)
    let reader = new FileReader();
    this.imgList[0] = e.target.files[0];
    reader.readAsDataURL(e.target.files[0]);
    this.fileToUpload = this.imgList[0];
    this.readd3 = reader;
    await this.pushimagen3(this.imgList[0], 0);
    this.img3 = null;
    setTimeout(() => {

      let img = <HTMLDivElement>document.querySelector(".img-defaultex");
      console.log('result:    ', this.fileToUpload.type.substring(0, 5));

      if (this.respUpload != null) {
        this.img3 = this.respUpload.data;
        if (this.fileToUpload.type.substring(0, 5) == 'image') {
          img.style.backgroundImage = `url(${reader.result})`
        } else {
          img.style.backgroundImage = `url('../../assets/images/backgrounds/adj.png')`
        }
      } else {
        this.img3 = null;
        img.style.backgroundImage = `url('../../assets/images/backgrounds/addjj.png')`;
      }
    }, 300);

  }

  async pushimagen(data, index = 0) {

    this.uploading = true;
    this.respUpload = null;
    let img = <HTMLDivElement>document.querySelector(".img-default");
    await this.dataService.upload(data).subscribe(resp => {
      console.log('ESTA ES LA RESPUESTA::::.     ', resp);

      this.respUpload = resp;
      console.log('ESTA ES asdasdasdasda asdasdasdasdasdasdasd::::.     ', this.respUpload);
      this.img1 = this.respUpload.data;
      if (this.respUpload != null) {
        this.img1 = this.respUpload.data;
        if (this.fileToUpload.type.substring(0, 5) == 'image') {
          img.style.backgroundImage = `url(${this.readd.result})`
        } else {
          img.style.backgroundImage = `url('../../assets/images/backgrounds/adj.png')`
        }
      } else {
        this.img1 = null;
        img.style.backgroundImage = `url('../../assets/images/backgrounds/addjj.png')`;
      }
      this.muestracargando = false;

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

      });
      console.log('ESTA ES LA EROOOOOORRR::::.     ', err);
      this.respUpload = null;
    });

  }
  async pushimagen3(data, index = 0) {

    this.uploading = true;
    this.respUpload = null;
    let img = <HTMLDivElement>document.querySelector(".img-defaultex");
    await this.dataService.upload(data).subscribe(resp => {
      console.log('E333333333333333333333333333333333333  ', resp);

      this.respUpload = resp;
      console.log('ESTA ES33333333333333333333333333333333333333333333333     ', this.respUpload);
      if (this.respUpload != null) {
        this.img3 = this.respUpload.data;
        if (this.fileToUpload.type.substring(0, 5) == 'image') {
          img.style.backgroundImage = `url(${this.readd3.result})`
        } else {
          img.style.backgroundImage = `url('../../assets/images/backgrounds/adj.png')`
        }
      } else {
        this.img3 = null;
        img.style.backgroundImage = `url('../../assets/images/backgrounds/addjj.png')`;
      }
      this.muestracargando = false;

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

      });
      console.log('ESTA ES LA EROOOOOORRR::::.     ', err);
      this.respUpload = null;
    });

  }

  save() {
    console.log("Guardar Actividad para aprobacion");

    console.log(this.img1);
    console.log(this.img2);
    console.log(this.img3);


    if (!this.img1) {
      Swal.fire({
        title: 'Advertencia.',
        text: 'Complete la Información de anexos *',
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
      return;
    }

    if (this.mostrarexceso && this.excForm.invalid) {
      Swal.fire({
        title: 'Advertencia.',
        text: 'Complete la Información del exceso',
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
      return;
    }
    if (
      this.mostrarexceso && this.excForm.valid && !this.img3) {

      Swal.fire({
        title: 'Advertencia.',
        text: 'Ingresa el anexo de excesos',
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
      return;

    }

    if (this.infoForm.valid && this.valorForm.valid) {

      this.datosguardar = {

        id_actividad_cabecera: this.datafromlocal.id_actividad_cabecera,
        id_actividad_detalle: this.datafromlocal.id_actividad_detalle,
        codigo: this.datafromlocal.codigo,
        observacion_actividad: this.infoForm.get('observacion').value,
        observacion_gasto: this.valorForm.get('observacion').value,
        gasto: this.valorForm.get('gasto').value,
        observacion_exceso: this.excForm.get('observacion').value,
        anexo_act: this.img1 == undefined ? null : this.img1,
        anexo_gasto: this.img2 == undefined ? null : this.img2,
        anexo_exceso: this.img3 == undefined ? null : this.img3,
        estado: "PAP",
        id_periodo:  this.datafromlocal.id_periodo
      }

      console.log(JSON.stringify(this.datosguardar));


      this.guardar();


    } else {
      this.message();

    }
  }

  descargarImg3() {
    window.open(this.img3, '_blank');
  }

  message() {
    Swal.fire({
      title: 'Advertencia.',
      text: 'Complete la Información requerida con *',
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



  guardar() {
    this.bloquearboton = true;
    this.dataService.saveDetalle(this.datosguardar).subscribe(resp => {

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

        this.bloquearboton = false;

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

      /* this.router.navigate(['boards/']); */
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
      //console.log('error:   ' + err);

    })


  }
  calculaexceso() {
    var gasto = this.valorForm.get('gasto').value
    console.log('gastoooooooo', gasto)

    var presupuesto = this.valorForm.get('presupuesto').value
    console.log('gastoooooooo', presupuesto)

    if (gasto > presupuesto) {
      this.mostrarexceso = true;
    } else {
      this.mostrarexceso = false;
    }
  }
  hasError(field: string, error: string): boolean {
    if (error === 'any' || error === '') {
      console.log('Campo con error', field)

      return (
        this.infoForm.controls[field].dirty &&
        this.infoForm.controls[field].invalid
      );
    }
    this.infoForm.controls[field].pending;
    return (
      this.infoForm.controls[field].dirty &&
      this.infoForm.controls[field].hasError(error)


    );
  }

}
