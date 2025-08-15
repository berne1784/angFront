import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder } from '@angular/forms';

import Swal from 'sweetalert2';
import { DataBalanceService } from 'src/app/main/apps/scrumboard/databalance/Services/dataBalance.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { SelectionModel } from '@angular/cdk/collections';
import { Router } from '@angular/router';
import { RiskService } from '../../../_services/risk.service';

export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}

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


var ELEMENT_DATA6: PeriodicElement[] = [];

@Component({
  selector: 'app-qry-risk-list',
  templateUrl: './risk-list-inv.component.html',
  styleUrls: ['./risk-list-inv.component.scss'],
})

export class RiskListInvComponent implements OnInit {
  width = 600;
  height = 400;
  type = "angulargauge";
  dataFormat = "json";
  dataSource2 = data;

  dataSource6 = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA6);
  displayedColumns: string[] = ['id', 'nombre', 'descripcion', 'ip', 'hostname', 'custodio'];

  selection = new SelectionModel<PeriodicElement>(true, []);
  public array: any;

  public pageSize = 10;
  public currentPage = 0;
  public totalSize = 0;

  @ViewChild(MatPaginator) paginator: MatPaginator;

  /*searchForm: FormGroup;
  anioform: FormGroup;
  planform: FormGroup;
  persform: FormGroup;
  objetivoForm: FormGroup;
  lineaForm: FormGroup;
  anio_pre: any;
  plan_pre: any;
  usr: any = 0;*/
  listEstados = "PEN";
  bandera: boolean = false;

  mostrarperspectiva: boolean = true;
  mostrarobjetivo: boolean = true;
  mostrarlinea: boolean = true;
  front: boolean = true;

  listact: any[];

  listplan: any = [];
  selectedplan: string = '';

  listanio: any = [];
  selectedanio: string = '';

  selectedproceso: any[] = [];
  listProceso: any = [];

  selectedestatus: any[] = [];
  listEstatus: any = [];

  selectedmes: string = '';
  listMes: any = [];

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
  deshPlan: boolean = true;
  deshAnio: boolean = true;
  deshProceso: boolean = true;
  deshEstado: boolean = true;
  deshMes: boolean = true;
  control: number = 1;
  datafromlocal: string;
  user: any;


  bloquearboton: boolean = false;
  listrie6: any;

  constructor(private _formBuilder: FormBuilder,
    public dataService: DataBalanceService, public router: Router,
    public riskService: RiskService
  ) {
    this.bloquearboton = false;
  }

  ngOnInit(): void {
    this.bloquearboton = false;
    var data = JSON.parse(localStorage.getItem('currentStoreUser'));

    this.dataSource6 = new MatTableDataSource<PeriodicElement>([]);
    this.user = data.detailUsers[0].username;
    this.changeEstatus('');
    //this.initForms();
    /*this.dataService.getDataPre(this.user).subscribe(async resp => {
      if (resp.error = 'Ok') {
        console.log('Data>>>>>>>', resp);
        resp.data.roles.forEach(element => {
          if (element.id_rol == 'ADM' || element.id_rol == 'OSI') {
            this.bandera = true;
          }
        });
        this.riskService.getEstados((this.bandera ? "null" : this.user)).subscribe(resp => {
          this.listEstatus = resp.jsonArray
        }, err => {

        })
      } else {
        console.log('error')
      }
    }, err => {
    });*/

    //this.fillSelects();

  }

  applyFilter(filterValue: string) {
    filterValue = filterValue.trim(); // Remove whitespace
    filterValue = filterValue.toLowerCase(); // Datasource defaults to lowercase matches
    this.dataSource6.filter = filterValue;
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
    this.dataSource6 = part;
  }

  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource6.data.length;
    return numSelected === numRows;
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  masterToggle() {
    this.isAllSelected() ?
      this.selection.clear() :
      this.dataSource6.data.forEach(row => this.selection.select(row));
  }

  /** The label for the checkbox on the passed row */
  checkboxLabel(row?: PeriodicElement): string {
    if (!row) {
      return `${this.isAllSelected() ? 'select' : 'deselect'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.position + 1}`;
  }


  /*initForms() {
    this.planform = this._formBuilder.group({
      addplan: ['', Validators.required],
    });
    this.anioform = this._formBuilder.group({
      addanio: ['2020', Validators.required],
    });
    this.searchForm = this._formBuilder.group({
      word: ['', Validators.required],
    });
    this.anioform = this._formBuilder.group({
      addanio: ['2020', Validators.required],
    });
    this.persform = this._formBuilder.group({
      addpers: ['', Validators.required],
    });
    this.objetivoForm = this._formBuilder.group({
      addobjetivo: ['', Validators.required],
    });
    this.lineaForm = this._formBuilder.group({
      addLinea: ['', Validators.required],
    });

  }*/

  fillSelects() {
    this.fill();
  }

  async fill() {
  }

  changeEstatus(e) {
    this.data = {
      /*consulta: this.selectedConsulta,
      fecha_inicio: this.datePipe.transform(this.selectedFechaInicio, "dd/MM/yyyy"),
      fecha_fin: this.datePipe.transform(this.selectedFechaFin, "dd/MM/yyyy"),
      solicitado_por: this.selectedproceso,
      solicitado_a: this.selectedproceso2,
      tipo_acciones: this.selectedTipo,
      fuentes: this.selectedFuente,
      estado: this.selectedEstado*/
    }
    //this.riskService.getAllRiesgoEstadoUserQry((this.bandera ? "null" : this.user), this.selectedestatus).subscribe(resp => {
    this.riskService.getInventarioSI(data).subscribe(async resp => {
      console.log('Datos:', resp);
      if (resp.error = 'Ok') {
        this.listrie6 = resp.data.registros;
        ELEMENT_DATA6 = this.listrie6;
        this.dataSource6 = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA6);

        this.dataSource6.paginator = this.paginator;
        this.paginator._intl.itemsPerPageLabel = 'Items por página';
      } else {
        console.log('error')
      }
      /*
            if (resp.error = 'Ok') {
              ELEMENT_DATA = resp.data.registros;
              this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
              this.dataSource.paginator = this.paginator;
              console.log('maooooooooooooooooooo', resp.data.registros);
            } else {
              console.log('error')
            }*/
    }, err => {
      //console.log('error:   ' + err);
    })
  }

  changeMes(e) {
    console.log(this.selectedmes);
    this.search();
    this.bloquearboton = false;
  }

  changeAvance(e) {
    console.log(this.selected);
    this.search();
    this.bloquearboton = false;
  }

  searchByWord(e) {
    console.log(e.target.value);
    this.searchText = e.target.value;
    this.search();
    this.bloquearboton = false;
  }

  search() {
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

  changePlan(e) {
    console.log('entra al cambio de plannn', e);
    this.listanio = [];
    this.selectedanio = '';
    //this.anioform.get('addanio').setValue(null);
    this.fillperiodo(e.value);
  }

  changeAnio(e) {
    //this.deshabilitacampos = false;
    console.log('entra al cambio de anio', e.value)
    this.search();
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
}
