import { DatePipe } from '@angular/common';
import { IfStmt } from '@angular/compiler';
import { Component, OnInit, ViewChild, ViewEncapsulation, ɵConsole } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators  } from '@angular/forms';
import { AnyRecord } from 'dns';
import { forEach } from 'lodash';
import { fuseAnimations } from 'src/@fuse/animations';
import Swal from 'sweetalert2';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { SicService } from 'src/app/_services/sic.service';
import { ReactiveFormsModule } from '@angular/forms';

import {
  ApexNonAxisChartSeries,
  ApexResponsive,
  ApexChart,
  ChartComponent
} from "ng-apexcharts";
import { PeriodicElement } from '../../Risks/ana-risks/ana-risks.component';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { SelectionModel } from '@angular/cdk/collections';
import { Router } from '@angular/router';
import { DataBalanceService } from '../../databalance/Services/dataBalance.service';
import { MatOption } from '@angular/material/core';
import { MatSelect } from '@angular/material/select';


const data = {
  chart: {
    caption: "Nordstorm's Customer Satisfaction Score for 2017",
    lowerlimit: "0",
    upperlimit: "100",
    showvalue: "1",
    numbersuffix: "%",
    theme: "fusion",
    showtooltip: "0"
  },
  colorrange: {
    color: [
      {
        minvalue: "0",
        maxvalue: "50",
        code: "#F2726F"
      },
      {
        minvalue: "50",
        maxvalue: "75",
        code: "#FFC533"
      },
      {
        minvalue: "75",
        maxvalue: "100",
        code: "#62B58F"
      }
    ]
  },
  dials: {
    dial: [
      {
        value: "81"
      }
    ]
  }
};

var ELEMENT_DATA: PeriodicElement[] = [

];


@Component({
  selector: 'app-reports-req-usr-proceso',
  templateUrl: './reports-req-usr-proceso.component.html',
  styleUrls: ['./reports-req-usr-proceso.component.scss'],
  encapsulation: ViewEncapsulation.None,
  animations: fuseAnimations
})

export class ReportsReqUsrProcesoComponent implements OnInit {

  panelOpenState = false;
  width = 600;
  height = 400;
  type = "angulargauge";
  dataFormat = "json";
  dataSource2 = data;

  @ViewChild('mySelProc') mySelectProc: MatSelect;
  @ViewChild('allSelected') private allSelected: MatOption;
  @ViewChild('mySelSolA') mySelectSolA: MatSelect;
  @ViewChild('allSelected2') private allSelected2: MatOption;
  @ViewChild('mySelEsta') mySelectEsta: MatSelect;
  @ViewChild('allSelected3') private allSelected3: MatOption;

  @ViewChild('mySelProc4') mySelectProc4: MatSelect;
  @ViewChild('allSelected4') private allSelected4: MatOption;
  @ViewChild('mySelProc8') mySelectProc8: MatSelect;
  @ViewChild('allSelected8') private allSelected8: MatOption;
  @ViewChild('mySelProc5') mySelectProc5: MatSelect;
  @ViewChild('allSelected5') private allSelected5: MatOption;

  @ViewChild("chart") chart: ChartComponent;

  //displayedColumns: string[] = ['descripcion', 'anexo', 'estado', 'entregable', 'fdesde', 'fentregable', 'fmodificacion', 'estrategia', 'responsable', 'recomendaciones', 'reporte'];
  displayedColumns: string[] = ['descripcion', 'anexo', 'estado', 'entregable', 'fmodificacion', 'estrategia', 'responsable', 'recomendaciones', 'reporte'];
  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
  selection = new SelectionModel<PeriodicElement>(true, []);
  public array: any;

  public pageSize = 10;
  public currentPage = 0;
  public totalSize = 0;
  @ViewChild(MatPaginator) paginator: MatPaginator;

  anioform: FormGroup;
  consultaform: FormGroup;

  listanio: any = [];
  selectedanio: string = '';

  selectedproceso: any[] = [];
  selectedproceso2: any[] = [];
  listProceso: any = [];
  selectProcesoUsuario: any = [] = [];
  selectProcesoSolicitadoA: any = [] = [];

  selectedConsulta: any[] = [];
  listConsulta: any = [];

  selectedFechaInicio: Date;
  selectedFechaFin: Date;

  selectedTipo: any[] = [];
  listTip: any = [];
  selectedEstado: any[] = [];
  listEstados: any = [];
  listFuente: any = [] = [];
  selectedFuente: any = [] = [];
  listProcesoUsuario: any = [] = [];
  listProcesoSolicitadoA: any = [] = [];
  listProcesoSolcitadoPorVarios: any = [] = [];
  listProcesoSolicitadoAUnico: any = [] = [];


  request: any;


  data: any;
  searchText: any;

  directasVal: any = 0;
  directasCum: any = 0;

  eventualVal: any = 0;
  eventualCum: any = 0;

  totalVal: any = 0;
  totalCum: any = 0;

  selected = '2';
  deshabilitacampos: boolean = true;
  deshConsulta: boolean = true;
  deshAnio: boolean = true;
  deshProceso: boolean = true;
  deshEstado: boolean = true;
  deshMes: boolean = true;
  control: number = 1;
  datafromlocal: string;
  currentUser : string;
  user: any;

  bloquearboton: boolean = false;
  fechacierre: any;
  response: any;
  listact: any[];

  constructor(private _formBuilder: FormBuilder,
    private datePipe: DatePipe,
    public dataService: DataBalanceService, 
    public router: Router,
    private authenticationService: AuthenticationService,
    public SicService: SicService,
  ) {
    this.bloquearboton = false;
  }

  ngOnInit(): void {
    this.bloquearboton = false;
    this.datafromlocal = localStorage.getItem('currentStoreUser');
    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
    this.user = JSON.parse(this.datafromlocal);

    this.initForms();
    this.fillSelects();

    //FUENTE
    /*this.listFuente = [
      {
        id: 1,
        nombre: 'CON FUENTE'
      },
      {
        id: 2,
        nombre: 'SIN FUENTE'
      }
    ];*/

  }

  applyFilter(filterValue: string) {
    filterValue = filterValue.trim(); // Remove whitespace
    filterValue = filterValue.toLowerCase(); // Datasource defaults to lowercase matches
    this.dataSource.filter = filterValue;
  }
  public handlePage(e: any) {
    this.currentPage = e.pageIndex;
    this.pageSize = e.pageSize;
    this.iterator();
  }
  private iterator() {
    const end = (this.currentPage + 1) * this.pageSize;
    const start = this.currentPage * this.pageSize;
    const part = this.array.slice(start, end);
    this.dataSource = part;
  }
  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  masterToggle() {
    this.isAllSelected() ?
      this.selection.clear() :
      this.dataSource.data.forEach(row => this.selection.select(row));
  }

  /** The label for the checkbox on the passed row */
  checkboxLabel(row?: PeriodicElement): string {
    if (!row) {
      return `${this.isAllSelected() ? 'select' : 'deselect'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.position + 1}`;
  }


  initForms() {
    this.consultaform = this._formBuilder.group({
      addConsulta: ['', Validators.required],
      addSolPor: ['', Validators.required],
      addSolA: ['', Validators.required],
      addTipo: ['', Validators.required],
      addFuente: ['', Validators.required],
      addEstado: ['', Validators.required],
    });

    this.anioform = this._formBuilder.group({
      fecha_inicio: [new Date(), Validators.required],
      fecha_fin: [new Date(), Validators.required],
    });

    this.selectedFechaInicio = new Date();
    this.selectedFechaFin = new Date();
  }

  fillSelects() {
    this.fill();
    this.listConsulta = [{ id: '1', value: 'Fecha en la que se creó' }, { id: '2', value: 'Fecha en la que se cargó entregable' }, { id: '3', value: 'Fecha de Aprobación' }];
  }

  async fill() {
    //this.bloquearboton = true;  
    await this.dataService.getDataParRepByUsuario(this.currentUser).subscribe(async resp => {
      if (resp.error = 'Ok') {
        console.log(resp);
        this.listProceso = resp.data.procesos;
        this.deshProceso = false;
        this.listEstados = resp.data.tiposEstados;
        this.listFuente = resp.data.tiposFuente;
        this.listProcesoUsuario = resp.data.procesoUsuario;
        this.listProcesoSolicitadoA = resp.data.procesoSolicitadoA;
        this.listProcesoSolcitadoPorVarios = resp.data.procesoSolicitadoPorVarios;

        this.listTip = resp.data.tiposSolicitud;
        console.log(resp);
      } else {
        console.log('error')
      }
    }, err => {

    });
  }

  async fillReport(data) {
    //this.bloquearboton = true;
    await this.dataService.getAnexo1(data).subscribe(async resp => {
      if (resp.error = 'Ok') {
        ELEMENT_DATA = resp.data.registros;
        this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
        this.dataSource.paginator = this.paginator;
        console.log('maooooooooooooooooooo', resp.data.registros);
      } else {
        console.log('error')
      }
    }, err => {

    });
  }

  changeProceso(e) {
    //console.log(this.selectedproceso);

    //this.search();
    this.bloquearboton = false;
  }

  changeSolA(e) {
    //console.log(this.selectedproceso);

    //this.search();
    this.bloquearboton = false;
  }

  search() {
    this.bloquearboton = true;
    this.listact = []
    this.directasVal = 0;
    this.eventualVal = 0;
    this.totalVal = 0;
    ELEMENT_DATA = []
    this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);

    this.data = {
      consulta: this.selectedConsulta,
      fecha_inicio: this.datePipe.transform(this.selectedFechaInicio, "dd/MM/yyyy"),
      fecha_fin: this.datePipe.transform(this.selectedFechaFin, "dd/MM/yyyy"),
      solicitado_por: this.selectProcesoUsuario,
      solicitado_a: this.selectedproceso2,
      tipo_acciones: this.selectedTipo,
      estado: this.selectedEstado
    }

    console.log("busqueda data>>>>", JSON.stringify(this.data));


    this.dataService.getAnexo1(data).subscribe(async resp => {
      if (resp.error = 'Ok') {

        this.listact = resp.data.registros;

        //console.log('LISTAD E RIESGOS:', this.listrie);
        ELEMENT_DATA = this.listact;
        this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
        this.dataSource.paginator = this.paginator;

        //this.dataSource = resp.data.registros;
        console.log('maooooooooooooooooooo', resp.data.registros);
      } else {
        console.log('error')
      }
    }, err => {

    });



    this.dataService.getlistAct(this.data).subscribe(resp => {
      console.log('Datos:', resp.data);
      if (resp.data != null) {
        this.listact = resp.data.actividades;

        //console.log('LISTAD E RIESGOS:', this.listrie);
        ELEMENT_DATA = this.listact;
        this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
        this.dataSource.paginator = this.paginator;
        //this.paginator._intl.itemsPerPageLabel = 'Items por página';

      }
      this.bloquearboton = false;
    }, err => {
      console.log('error:   ' + err);
    });




  }

  loadList(lista: any) {

    var detalle: any = [];
    lista.forEach(element => {
      detalle.push({
        value: element
      });
    });

    return detalle;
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

  editar(e) {
    console.log('ingresa aqui');
    console.log(e);

    if (e.id_estado == "PEN" || e.id_estado == "FDT" || e.id_estado == "RFT") {//FDT 
      localStorage.setItem('detalle', JSON.stringify(e));
      this.router.navigate(['boards/data3/fill/']);
    } else {
      localStorage.setItem('detalleQry', JSON.stringify(e));
      this.router.navigate(['boards/data11/query/']);
    }

  }

  changeConsulta() {
    if (this.consultaform.valid && this.anioform.valid) {
      this.request = {
        consulta: this.selectedConsulta,
        fecha_inicio: this.datePipe.transform(this.selectedFechaInicio, "dd/MM/yyyy"),
        fecha_fin: this.datePipe.transform(this.selectedFechaFin, "dd/MM/yyyy"),
        solicitado_por: this.selectProcesoUsuario,
        solicitado_a: this.selectedproceso2,
        tipo_acciones: this.selectedTipo,
        fuentes: this.selectedFuente,
        estado: this.selectedEstado
      }

      console.log(JSON.stringify(this.request));
      this.fillReport(this.request);

    } else {
      return;
    }
  }

  toggleAllSelection() {
    if (this.allSelected.selected) {
      this.mySelectProc.options.forEach((item: MatOption) => item.select());
    } else {
      this.mySelectProc.options.forEach((item: MatOption) => { item.deselect() });
    }
    //this.mySelectProc.close();
  }

  toggleAllSelection2() {
    if (this.allSelected2.selected) {
      this.mySelectSolA.options.forEach((item: MatOption) => item.select());
    } else {
      this.mySelectSolA.options.forEach((item: MatOption) => { item.deselect() });
    }
    //this.mySelectProc.close();
  }

  toggleAllSelection3() {
    if (this.allSelected3.selected) {
      this.mySelectEsta.options.forEach((item: MatOption) => item.select());
    } else {
      this.mySelectEsta.options.forEach((item: MatOption) => { item.deselect() });
    }
    //this.mySelectProc.close();
  }

  toggleAllSelection4() {
    if (this.allSelected4.selected) {
      this.mySelectProc4.options.forEach((item: MatOption) => item.select());
    } else {
      this.mySelectProc4.options.forEach((item: MatOption) => { item.deselect() });
    }
    //this.mySelectProc.close();
  }

  toggleAllSelection8() {
    if (this.allSelected8.selected) {
      this.mySelectProc8.options.forEach((item: MatOption) => item.select());
    } else {
      this.mySelectProc8.options.forEach((item: MatOption) => { item.deselect() });
    }
    //this.mySelectProc.close();
  }

  toggleAllSelection5() {
    if (this.allSelected5.selected) {
      this.mySelectProc5.options.forEach((item: MatOption) => item.select());
    } else {
      this.mySelectProc5.options.forEach((item: MatOption) => { item.deselect() });
    }
    //this.mySelectProc.close();
  }

  visualizarPDF(e) {

    this.dataService.getReporteHallazgosSolicitud(e.id_requerimiento).subscribe(resp => {
      console.log('Datos:', resp.data);
      //window.open(resp.data, '_blank');
      var curUser = this.authenticationService.currentUserValue;
      this.SicService.getResponsePDFFile(resp.data,curUser.token).subscribe(respFile => {
        //console.log("Response File",respFile);
        var filename = resp.data.substring(resp.data.lastIndexOf('/')+1);
        let file = new File([respFile], filename, {type: "application/pdf"});
        //console.log("File",file);
        let fileurl = URL.createObjectURL(file);
        //console.log("File URL",fileurl);
        window.open(fileurl,"_blank");
      });

    }, err => {

      //console.log('error:   ' + err);

    })


    console.log('este es el elementoooooo', e)
  }

  limpiarComponentes(){    
    console.log('ingresa a limpiar componentes');    
    this.initForms();
    this.fillSelects();
    this.dataSource = null;
    this.dataSource.paginator = null;    
    this.initForms();
  }
}
