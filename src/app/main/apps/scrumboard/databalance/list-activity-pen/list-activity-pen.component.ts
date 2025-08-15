import { DatePipe } from '@angular/common';
import { IfStmt } from '@angular/compiler';
import { Component, OnInit, ViewChild, ViewEncapsulation, ɵConsole } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AnyRecord } from 'dns';
import { forEach } from 'lodash';
import { fuseAnimations } from 'src/@fuse/animations';
import Swal from 'sweetalert2';
import { DataBalanceService } from '../Services/dataBalance.service';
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
import { MatMenuTrigger } from '@angular/material/menu';
import { Console } from 'console';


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
export type ChartOptions = {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  responsive: ApexResponsive[];
  labels: any;
};

@Component({
  selector: 'app-list-activity',
  templateUrl: './list-activity-pen.component.html',
  styleUrls: ['./list-activity-pen.component.scss'],
  encapsulation: ViewEncapsulation.None,
  animations: fuseAnimations
})
export class ListActivityPenComponent implements OnInit {
  width = 600;
  height = 400;
  type = "angulargauge";
  dataFormat = "json";
  dataSource2 = data;

  @ViewChild(MatMenuTrigger, {static: false}) matMenuTrigger: MatMenuTrigger;
  @ViewChild("chart") chart: ChartComponent;
  public chartOptions: Partial<ChartOptions>;

  displayedColumns: string[] = ['codigo', 'descripcion',  'ffin', 'entregable', 'presupuesto', 'gasto', 'clasificacion', 'peso', 'meta', 'logro', 'estado'];
  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
  selection = new SelectionModel<PeriodicElement>(true, []);
  public array: any;

  public pageSize = 10;
  public currentPage = 0;
  public totalSize = 0;
  @ViewChild(MatPaginator) paginator: MatPaginator;

  searchForm: FormGroup;
  anioform: FormGroup;
  planform: FormGroup;
  persform: FormGroup;
  objetivoForm: FormGroup;
  lineaForm: FormGroup;
  anio_pre: any;
  plan_pre: any;
  usr: any = 0;
  listEstados = "PEN"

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
  username:String;


  bloquearboton: boolean = false;
  fechacierre: any;

  menuX:string="0px";
  menuY:string="0px";

  constructor(private _formBuilder: FormBuilder,
    public dataService: DataBalanceService, public router: Router, public datePipe:DatePipe
  ) {
    this.bloquearboton = false;
    this.chartOptions = {
      series: [0],
      chart: {
        type: "donut"
      },
      labels: ["Sin Información"],
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 200
            },
            legend: {
              position: "bottom"
            }
          }
        }
      ]
    };
  }

  ngOnInit(): void {
    this.bloquearboton = false;
    this.datafromlocal = localStorage.getItem('currentStoreUser');
    this.user = JSON.parse(this.datafromlocal);
    this.username = this.user.detailUsers[0].username;
    this.initForms();
    this.fillSelects();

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

  }

  fillSelects() {
    this.fill();
  }
  async fill() {
    this.bloquearboton = true;
    await this.dataService.getDataPre(this.username).subscribe(async resp => {
      if (resp.error = 'Ok') {
        console.log('Data>>>>>>>', resp);

        this.plan_pre = resp.data.plan_predeterminado;
        this.anio_pre = resp.data.anio_predeterminado;
        this.listEstados = resp.data.estado_predeterminado;
        this.usr = resp.data.usr;
        await this.dataService.getCargarAct().subscribe(async resp => {
          if (resp.error = 'Ok') {
            console.log('MAOOOOOOOOOOOOOOOO', resp);

            this.listplan = resp.data.planes;
            this, this.listanio = resp.data.periodos;
            //this.listProceso = resp.data.procesos;
            this.listEstatus = resp.data.estados;
            this.listMes = resp.data.meses;

            this.selectedplan = this.plan_pre;
            this.fillperiodo(this.selectedplan);
            this.planform.get('addplan').setValue(this.selectedplan);

            this.selectedanio = this.anio_pre;
            this.anioform.get('addanio').setValue(this.selectedanio);

            await this.dataService.getProcesobyuser(this.username).subscribe(async resp => {
              if (resp.error = 'Ok') {

                this.listProceso = resp.data;
                console.log(resp);
                var detalle: any = [];

                if (resp.data != null){
                  resp.data.forEach(element => {
                    if (element.defecto == '1') {
                      detalle.push(element.id_proceso);
                    }

                  });
                
                  this.selectedproceso = detalle;
                  this.persform.get("addpers").setValue(this.selectedproceso);

                  var estados = this.listEstados.split(",");

                  console.log("Estados>>>>> ", estados);
                  this.selectedestatus = estados;
                  this.objetivoForm.get("addobjetivo").setValue(this.selectedestatus);

                //getMonth() empieza desde 0,1...11 getDate() da el dia de la fecha

                /////FECHA CIERRE MES ANTERIOR
                var fechacierreAnt = new Date();
                this.dataService.getFechaCierreAnt().subscribe(async resp => {
                  if (resp.error = 'Ok') {
                    console.log('LA FECHA DE CIERRE ANTERIOR ES:    ', resp);
                    fechacierreAnt = new Date(resp.data);
                    console.log('este es el mes de la fecha cierre anterior:    ', fechacierreAnt.getMonth());

                    console.log('esta es la fechaaaaaaaaaaaaaaaaaciereeeee Anterior: ', fechacierreAnt)
                  }
                }, err => {
                  console.log(err);
                });
                ////////////////////////////////

                  this.dataService.getFechaCierre().subscribe(async resp => {
                    
                    var fecha=new Date(this.datePipe.transform(new Date(),"MM-dd-yyyy"));
                    //fecha.setDate(fecha.getDate() + 220 ); para aumentar la fecha actual
      
                    var fechacierre = new Date();
                    var mes = "";

                    mes = "0" + (fecha.getMonth().toString());
                    mes = mes.substring(mes.length-2,mes.length);

                    console.log("Mes Actual", mes);

                    var mesA: any = [];
                    mesA.push(mes);
                    this.selectedmes = mesA;


                    if (resp.error = 'Ok') {
                      console.log('LA FECHA DE CIERRE ES:    ', resp);
                      fechacierre = new Date(resp.data);
                      console.log('este es el mes de la fecha cierre:    ', fechacierre.getMonth());

                      console.log('esta es la fechaaaaaaaaaaaaaaaaa: ', fecha)
                      console.log('esta es la fechaaaaaaaaaaaaaaaaaciereeeee: ', fechacierre)
                      if (fechacierreAnt >= fecha) {
                        this.selectedmes = mesA;
                        this.lineaForm.get("addLinea").setValue(this.selectedmes);
                        this.search();
                      } else if (fecha.getMonth() == 0 && fechacierreAnt >= fecha){
                        var mesA: any = [];
                        mesA.push('12');
                        this.selectedmes = mesA;
                        this.lineaForm.get("addLinea").setValue(this.selectedmes);
                        this.search();
                      } else if (fecha.getMonth() == 0 && fechacierreAnt < fecha){
                        var mesA: any = [];
                        mesA.push('01');
                        this.selectedmes = mesA;
                        console.log('selectedmes: ' , this.selectedmes);
                        this.lineaForm.get("addLinea").setValue(this.selectedmes);
                        this.search();
                      } 
                      else{
                        console.log('entra en el else');
                        mes = "0" + (fecha.getMonth()+1).toString();
                        mes = mes.substring(mes.length-2,mes.length);
                        console.log("Mes Actual", mes);
                        var mesA: any = [];
                        mesA.push(mes);
                        this.selectedmes = mesA;
                        this.lineaForm.get("addLinea").setValue(this.selectedmes);
                        this.search();
                      }
                    }
                  }, err => {
                    console.log(err);
                  });


                  this.lineaForm.get("addLinea").setValue(this.selectedmes);
                  this.bloquearboton = false;
                  if (this.usr == 1) {
                    //this.deshabilitacampos = false;
                    this.deshPlan = true;
                    this.deshAnio = false;
                    this.deshProceso = false;
                    this.deshEstado = true;
                    this.deshMes = false;
                  } else if (this.usr == 0) {
                    this.deshPlan = false;
                    this.deshAnio = false;
                    this.deshProceso = false;
                    this.deshEstado = false;
                    this.deshMes = false;
                  }


                }else{
                  this.bloquearboton = false;
                }

              } else {
                this.message('No se encontraron Procesos asignados a este usuario');
                console.log('error')
              }
            }, err => {
              console.log(err);
            });

          } else {
            console.log('error');
          }

        }, err => {

        });

      } else {
        console.log('error')
      }
    }, err => {
    });
  }

  changeProceso(e) {
    console.log(this.selectedproceso);

    this.search();
    this.bloquearboton = false;
  }
  changeEstatus(e) {
    console.log(this.selectedestatus);
    this.search();
    this.bloquearboton = false;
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
    this.bloquearboton = true;
    this.listact = []
    this.directasVal = 0;
    this.eventualVal = 0;
    this.totalVal = 0;
    ELEMENT_DATA = []
    this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);

    if (this.persform.valid && this.objetivoForm.valid && this.lineaForm.valid) {

      var proceso: any = [];
      var estatus: any = [];
      var mes: any = [];

      console.log("Procesos", this.selectedproceso);

      proceso = this.loadList(this.selectedproceso.toString().split(","));
      estatus = this.loadList(this.selectedestatus.toString().split(","));
      mes = this.loadList(this.selectedmes.toString().split(","));

      this.data = {
        search: this.searchText == undefined ? "" : this.searchText,
        proceso: proceso,
        estatus: estatus,
        mes: mes,
        id_plan: this.selectedplan,
        id_periodo: this.selectedanio,
      }

      console.log("busqueda data>>>>", JSON.stringify(this.data));

      this.dataService.getlistAct(this.data).subscribe(resp => {
        console.log('Datos:', resp.data);
        if (resp.data != null) {
          this.listact = resp.data.actividades;

          //console.log('LISTAD E RIESGOS:', this.listrie);
          ELEMENT_DATA = this.listact;
          this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
          this.dataSource.paginator = this.paginator;
          //this.paginator._intl.itemsPerPageLabel = 'Items por página';
          if (this.selected == '2') {
            this.directasVal = resp.data.totalDirecto;
            this.eventualVal = resp.data.totalEventual;
            this.totalVal = resp.data.totalEventual + resp.data.totalDirecto;
            var val1 = resp.data.cumplimientoDirecto + '';
            var val2 = resp.data.cumplimientoEventual + '';

            var val3 = val1.replace(',', '.')
            var val4 = val2.replace(',', '.')

            this.directasCum = parseFloat(val3)
            this.eventualCum = parseFloat(val4)

            this.chartOptions = {
              series: [parseFloat(this.directasCum) + parseFloat(this.eventualCum), parseFloat(this.directasCum), parseFloat(this.eventualCum)],
              chart: {
                type: "radialBar"
              },
              labels: ["Total", "Directas", "Eventuales"],
              responsive: [
                {
                  breakpoint: 480,
                  options: {
                    chart: {
                      width: 200
                    },
                    legend: {
                      position: "bottom"
                    }
                  }
                }
              ]
            };


          } else {
            this.directasVal = resp.data.totalDirecto;
            this.eventualVal = resp.data.totalEventual;
            this.totalVal = resp.data.totalEventual + resp.data.totalDirecto;
            this.directasCum = parseFloat(resp.data.pesoDirecto) / 100;
            this.eventualCum = parseFloat(resp.data.pesoEventual) / 100;



            this.chartOptions = {
              series: [(parseFloat(this.directasCum) + parseFloat(this.eventualCum)), parseFloat(this.directasCum), parseFloat(this.eventualCum)],
              chart: {
                type: "radialBar"
              },
              labels: ["Total", "Directas", "Eventuales"],
              responsive: [
                {
                  breakpoint: 480,
                  options: {
                    chart: {
                      width: 200
                    },
                    legend: {
                      position: "bottom"
                    }
                  }
                }
              ]
            };
          }
        }
        this.bloquearboton = false;
      }, err => {
        console.log('error:   ' + err);
      });



    } else {
      this.bloquearboton = false;
      console.log('errorrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr: ', this.persform.valid, this.objetivoForm.valid, this.lineaForm.valid)
      //this.message();
    }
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

  message(msg : string) {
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

  editar(e) {
    console.log('ingresa aqui');
    console.log(e);
    console.log('ESTADOOOOOOOOO: ',e.id_estado);
    if (e.id_estado == "PEN" || e.id_estado == "FDT" || e.id_estado == "RFT") {//FDT 
      localStorage.setItem('detalle', JSON.stringify(e));
      this.router.navigate(['boards/data3/fill/']);
    } else {
      localStorage.setItem('detalleQry', JSON.stringify(e));
      this.router.navigate(['boards/data11/query/']);
    }

  }

  editarExt(e) {
    console.log('ingresa aqui');
    console.log(e);
    console.log('ESTADOOOOOOOOO: ',e.id_estado);
    if (e.id_estado == "PEN" || e.id_estado == "FDT" || e.id_estado == "RFT") {//FDT 
      localStorage.setItem('detalle', JSON.stringify(e));
      const url = this.router.createUrlTree(['boards/data3/fill/','']);
      window.open(url.toString(), '_blank')
    } else {
      localStorage.setItem('detalleQry', JSON.stringify(e));
      const url = this.router.createUrlTree(['boards/data11/query/','']);
      window.open(url.toString(), '_blank')
    }

  }

  changePlan(e) {
    console.log('entra al cambio de plannn', e)


    this.listanio = [];
    this.selectedanio = '';
    this.anioform.get('addanio').setValue(null);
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

  onRightClick(event: MouseEvent, e: any){
    event.preventDefault(); 
    if (e.id_estado == "PEN" || e.id_estado == "FDT" || e.id_estado == "RFT") {//FDT 
      localStorage.setItem('detalle', JSON.stringify(e));
      const url = this.router.createUrlTree(['boards/data3/fill/','']);
      window.open(url.toString(), '_blank')
    } else {
      localStorage.setItem('detalleQry', JSON.stringify(e));
      const url = this.router.createUrlTree(['boards/data11/query/','']);
      window.open(url.toString(), '_blank')
    }    
  }

}
