import { AfterViewInit, Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators, FormsModule } from '@angular/forms';
import { ApexAxisChartSeries, ApexChart, ApexDataLabels, ApexFill, ApexGrid, ApexLegend, ApexNoData, ApexNonAxisChartSeries, ApexPlotOptions, ApexResponsive, ApexStroke, ApexTheme, ApexTitleSubtitle, ApexXAxis, ApexYAxis, ChartComponent } from 'ng-apexcharts';
import { ContractsService } from '../Services/Contracts.service';
import { ListContractsService } from '../../Contracts/list-contracts/list-contracts.service';
import { first } from 'rxjs/operators';
import { MessageService } from 'primeng/api';
import { DatePipe } from '@angular/common';
import { ListAdendumsService } from '../../Adendums/list-adendums/list-adendums.service';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { SicService } from 'src/app/_services/sic.service';


export type chartOptionsPrincipal = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  yaxis: ApexYAxis;
  xaxis: ApexXAxis;
  grid: ApexGrid;
  colors: string[];
  legend: ApexLegend;
  theme: ApexTheme;
  stroke: ApexStroke;
  title: ApexTitleSubtitle;
  fill: ApexFill;
  noData: ApexNoData;
};


export type chartOptionsPresupuesto = {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;

  grid: ApexGrid;
  colors: string[];
  legend: ApexLegend;
  theme: ApexTheme;
  stroke: ApexStroke;
  title: ApexTitleSubtitle;
  fill: ApexFill;
  noData: ApexNoData;
  labels: any;

  responsive: ApexResponsive[];
};

/**
 * 
 */
@Component({
  selector: 'app-graphics',
  templateUrl: './graphics.component.html',
  styleUrls: ['./graphics.component.scss'],
  providers: [MessageService]
})
/**
 * 
 */
export class GraphicsContractsComponent implements OnInit, AfterViewInit {
  @ViewChild("chartPrincipal") chartPrincipal: ChartComponent;
  public chartOptionsPrincipal: Partial<chartOptionsPrincipal>;
  public chartOptionsPerspectiva: Partial<chartOptionsPrincipal>;
  public chartOptionsPresupuesto: Partial<chartOptionsPrincipal>;
  public chartOptionsPresupuesto2: Partial<chartOptionsPresupuesto>;
  public chartOptionsPresupuesto3: Partial<chartOptionsPresupuesto>;
  public chartOptionsPresupuesto4: Partial<chartOptionsPresupuesto>;
  public chartOptionsPresupuesto5: Partial<chartOptionsPresupuesto>;
  public chartOptionsPresupuesto6: Partial<chartOptionsPresupuesto>;


  hideUploadCon: boolean;
  listProcesos: any[];
  id_proceso: any;
  listProveedores: any[];
  listTipoContratos: any[];
  tipoReporte: any[];
  value: any[];
  readOnly = false;
  contract: any;
  filtersForm: FormGroup;
  Response: any = [];
  pDropdownStyle: any = {};
  /* BANDERAS control de filtros para reportes */
  flag_proceso: boolean = false;
  flag_proveedor: boolean = false;
  flag_tipo_con: boolean = false;
  flag_fcondesde: boolean = false;
  flag_fconhasta: boolean = false;
  flag_fcon_vence_desde: boolean = false;
  flag_fcon_vence_hasta: boolean = false;
  flag_tiempos: boolean = false;
  flag_select_contrato: boolean = false;
  listContracts: any[];
  contracts: any[];

  @ViewChild('hiddenSizeHolder')
  hiddenSizeHolder: ElementRef

  esperado: any;
  conseguido: any;
  constructor(
    private _formBuilder: FormBuilder,
    public dataService: ContractsService,
    private listContractsService: ListContractsService,
    private formBuilder: FormBuilder,
    private messageService: MessageService,
    private datePipe: DatePipe,
    private ListAdendumsService: ListAdendumsService,
    private authenticationService: AuthenticationService,
    public SicService: SicService,
  ) {
    /**/


    this.chartOptionsPrincipal = {
      series: [
        {
          name: "",
          data: [0]
        },
        {
          name: "",
          data: [0]
        }
      ],
      chart: {
        height: 350,
        type: "line",
        dropShadow: {
          enabled: true,
          color: "#000",
          top: 18,
          left: 7,
          blur: 10,
          opacity: 0.2
        },
        toolbar: {
          show: false
        },
        events: {
          dataPointSelection: function (chart, w, e) {
            console.log(e);
          }
        }
      },
      colors: ["#77B6EA", "#545454", "#FF33FB"],
      dataLabels: {
        enabled: true
      },
      stroke: {
        curve: "smooth"
      },
      title: {
        text: "",
        align: "left"
      },
      grid: {
        borderColor: "#e7e7e7",
        row: {
          colors: ["#f3f3f3", "transparent"],
          opacity: 0.5
        }
      },

      xaxis: {
        categories: [""],
        title: {
          text: ""
        }
      },
      yaxis: {
        title: {
          text: ""
        },
        min: 5,
        max: 40
      },
      legend: {
        position: "top",
        horizontalAlign: "right",
        floating: true,
        offsetY: -25,
        offsetX: -5
      }
    };

    this.chartOptionsPresupuesto2 = {
      series: [44, 55, 13, 43, 22],
      chart: {
        height: 350,
        type: "pie",
        dropShadow: {
          enabled: true,
          color: "#000",
          top: 18,
          left: 7,
          blur: 10,
          opacity: 0.2
        },
        toolbar: {
          show: false
        },
        events: {
          dataPointSelection: function (chart, w, e) {
            console.log(e);
          }
        }
      },
      colors: ["#77B6EA", "#545454", "945454", "#FF33FB"],
      dataLabels: {
        enabled: true
      },
      stroke: {
        curve: "smooth"
      },
      title: {
        text: "",
        align: "left"
      },
      grid: {
        borderColor: "#e7e7e7",
        row: {
          colors: ["#f3f3f3", "transparent"],
          opacity: 0.5
        }
      },
      labels: ["Presupuesto", "Gasto", "Saldo"],

      legend: {
        position: "top",
        horizontalAlign: "right",
        floating: true,
        offsetY: -25,
        offsetX: -5
      }
    };

    this.chartOptionsPresupuesto3 = {
      series: [44, 55, 13, 43, 22],
      chart: {
        height: 350,
        type: "pie",
        dropShadow: {
          enabled: true,
          color: "#000",
          top: 18,
          left: 7,
          blur: 10,
          opacity: 0.2
        },
        toolbar: {
          show: false
        },
        events: {
          dataPointSelection: function (chart, w, e) {
            console.log(e);
          }
        }
      },
      colors: ["#77B6EA", "#545454", "945454", "#FF33FB"],
      dataLabels: {
        enabled: true
      },
      stroke: {
        curve: "smooth"
      },
      title: {
        text: "",
        align: "left"
      },
      grid: {
        borderColor: "#e7e7e7",
        row: {
          colors: ["#f3f3f3", "transparent"],
          opacity: 0.5
        }
      },
      labels: ["Presupuesto", "Gasto", "Saldo"],

      legend: {
        position: "top",
        horizontalAlign: "right",
        floating: true,
        offsetY: -25,
        offsetX: -5
      }
    };
    
    this.chartOptionsPresupuesto4 = {
      series: [44, 55, 13, 43, 22],
      chart: {
        height: 350,
        type: "pie",
        dropShadow: {
          enabled: true,
          color: "#000",
          top: 18,
          left: 7,
          blur: 10,
          opacity: 0.2
        },
        toolbar: {
          show: false
        },
        events: {
          dataPointSelection: function (chart, w, e) {
            console.log(e);
          }
        }
      },
      colors: ["#77B6EA", "#545454", "945454", "#FF33FB"],
      dataLabels: {
        enabled: true
      },
      stroke: {
        curve: "smooth"
      },
      title: {
        text: "",
        align: "left"
      },
      grid: {
        borderColor: "#e7e7e7",
        row: {
          colors: ["#f3f3f3", "transparent"],
          opacity: 0.5
        }
      },
      labels: ["Presupuesto", "Gasto", "Saldo"],

      legend: {
        position: "top",
        horizontalAlign: "right",
        floating: true,
        offsetY: -25,
        offsetX: -5
      }
    };
    
    this.chartOptionsPresupuesto5 = {
      series: [44, 55, 13, 43, 22],
      chart: {
        height: 350,
        type: "pie",
        dropShadow: {
          enabled: true,
          color: "#000",
          top: 18,
          left: 7,
          blur: 10,
          opacity: 0.2
        },
        toolbar: {
          show: false
        },
        events: {
          dataPointSelection: function (chart, w, e) {
            console.log(e);
          }
        }
      },
      colors: ["#77B6EA", "#545454", "945454", "#FF33FB"],
      dataLabels: {
        enabled: true
      },
      stroke: {
        curve: "smooth"
      },
      title: {
        text: "",
        align: "left"
      },
      grid: {
        borderColor: "#e7e7e7",
        row: {
          colors: ["#f3f3f3", "transparent"],
          opacity: 0.5
        }
      },
      labels: ["Presupuesto", "Gasto", "Saldo"],

      legend: {
        position: "top",
        horizontalAlign: "right",
        floating: true,
        offsetY: -25,
        offsetX: -5
      }
    };
    
    this.chartOptionsPresupuesto6 = {
      series: [44, 55, 13, 43, 22],
      chart: {
        height: 350,
        type: "pie",
        dropShadow: {
          enabled: true,
          color: "#000",
          top: 18,
          left: 7,
          blur: 10,
          opacity: 0.2
        },
        toolbar: {
          show: false
        },
        events: {
          dataPointSelection: function (chart, w, e) {
            console.log(e);
          }
        }
      },
      colors: ["#77B6EA", "#545454", "945454", "#FF33FB"],
      dataLabels: {
        enabled: true
      },
      stroke: {
        curve: "smooth"
      },
      title: {
        text: "",
        align: "left"
      },
      grid: {
        borderColor: "#e7e7e7",
        row: {
          colors: ["#f3f3f3", "transparent"],
          opacity: 0.5
        }
      },
      labels: ["Presupuesto", "Gasto", "Saldo"],

      legend: {
        position: "top",
        horizontalAlign: "right",
        floating: true,
        offsetY: -25,
        offsetX: -5
      }
    };
  }

  /**
   * 
   */
  ngOnInit(): void {
    this.hideUploadCon = true;
    this.contract = {};
    this.listarProcesos("%");
    this.listarProveedores("%");
    this.hideUploadCon = true;
  }

  /**
   * 
   * @param event 
   */
  onChangeProceso(event) {
    console.log(event);
    // this.listarResponsables(event.value);
  }
  onChangeTipoProceso(event) {
    console.log('---------------------> ', event);
    console.log('---------------------> **** tipoReporte ', this.contract.tipoReporte);
    this.turnOffAllFlags();
    if (event.value == '1') {
      this.turnOnFlagsContratos();
    }
    if (event.value == '2') {
      this.turnOnFlagsConvenios();
    }
    if (event.value == '3') {
      this.turnOnFlagsFiniquitos();
    }
    if (event.value == '4') {
      this.turnOnFlagsAdendums();
    }
    if (event.value == '5') {
      this.turnOnFlagsTiempos();
    }



    // this.listarResponsables(event.value);
  }
  /**
   * 
   */
  ngAfterViewInit() {

    this.listTipoContratos = [

      {label: 'SERVICIOS PROFESIONALES', value: '1'},
      {label: 'ARRIENDO', value: '2'},
      {label: 'PUBLICIDAD', value: '3'},
      {label: 'CONTRATOS DE OBRA', value: '4'},
      {label: 'DESARROLLO Y MANTENIMIENTO', value: '5'},
      {label: 'SERVICIOS COOPERATIVOS', value: '6'},
      {label: 'SERVICIOS COMPLEMENTARIOS', value: '7'},
      {label: 'CONTRATOS DE ADHESIÓN', value: '8'},
      {label: 'SERVICIO TÉCNICO ESPECIALIZADO', value: '9'},
      {label: 'CONTRATO DE COMPRA DE BIENES (MUEBLES, EQUIPOS, Y/O SUMINISTROS)', value: '10'}
    ];

    this.tipoReporte = [
      { label: 'CONTRATOS', value: '1' },
      { label: 'CONVENIOS', value: '2' },
      { label: 'FINIQUITOS', value: '3' },
      { label: 'ADEMDUMS', value: '4' },
      { label: 'TIEMPOS ATENCION', value: '5' }
    ];

    console.log('-------->  ngAfterViewInit');

    this.getConSuscriProcesos();

    this.getReporteSolicitudesPeriodo();

    this.getConSuscriProveedores();
    
    this.getConSuscriMeses();
    
    this.getConSuscriAnios();
    
    this.getConSuscriFechas();

    /*FLAGS CONTROL*/
    if (!this.contract.tipoReporte) {
      this.turnOffAllFlags();
    }

    this.listarContracts('(5)', 0, '%');
  }

  turnOffAllFlags() {
    this.flag_fcon_vence_desde = false;
    this.flag_fcon_vence_hasta = false;
    this.flag_fcondesde = false;
    this.flag_fconhasta = false;
    this.flag_proceso = false;
    this.flag_proveedor = false;
    this.flag_tipo_con = false;
    this.flag_select_contrato = false;
  }

  turnOnFlagsContratos() {
    this.flag_fcon_vence_desde = true;
    this.flag_fcon_vence_hasta = true;
    this.flag_fcondesde = true;
    this.flag_fconhasta = true;
    this.flag_proceso = true;
    this.flag_proveedor = true;
    this.flag_tipo_con = true;
  }

  turnOnFlagsAdendums() {
    this.flag_fcondesde = true;
    this.flag_fconhasta = true;
    this.flag_proceso = true;
    this.flag_proveedor = true;
  }
  turnOnFlagsFiniquitos() {
    this.flag_fcondesde = true;
    this.flag_fconhasta = true;
    this.flag_proceso = true;
    this.flag_proveedor = true;
  }

  turnOnFlagsConvenios() {
    this.flag_fcondesde = true;
    this.flag_fconhasta = true;
    this.flag_proceso = true;
    this.flag_proveedor = true;
  }


  turnOnFlagsTiempos() {
    this.flag_select_contrato = true;
  }

  /**
   * 
   * @param proceso 
   */
  listarProcesos(proceso: string) {
    this.listProcesos = null;
    this.listContractsService.getProcesos(proceso)
      .pipe(first())
      .subscribe(
        data => {
          //console.log(data);
          var lista = [];
          for (let proc of data.jsonArray) {
            lista.push({ label: (proc.nombre), value: proc.id_proceso });
            console.log(" lista.push: " + proc.nombre);
          }
          this.listProcesos = lista;
        },
        error => {
          console.log("ERROOOOOOORRRRRRR: " + error);
        });
  }
  /**
   * 
   * @param prov 
   */
  listarProveedores(prov: string) {
    this.listProveedores = null;
    this.listContractsService.getProveedores(prov)
      .pipe(first())
      .subscribe(
        data => {
          //console.log(data);
          var lista = [];
          for (let prov of data.jsonArray) {
            lista.push({ label: (prov.prov_representante), value: prov.PROV_NUMERO_IDENTIFICA });
          }
          this.listProveedores = lista;
        },
        error => {
          console.log("ERROOOOOOORRRRRRR: " + error);

        });
  }

  getConSuscriFechas(){
    
    this.dataService.getConSuscriFechas().subscribe(resp => {
      //console.log('-------->  Datos getConSuscriAnios:', resp);
      //console.log('Datos:', resp);

      if (resp.responseCode == "Ok") {

        //console.log('esta es la respuest: ', resp.data.series);
        //console.log('esta es la respuest: ', resp.data.labels);

        this.esperado = resp.data.Esperado;
        this.conseguido = resp.data.Conseguido;
        //console.log('this.esperado------> ', this.esperado);
        //console.log('esperadooo', this.esperado)

        this.chartOptionsPresupuesto6 = {
          series: resp.data.series,
          chart: {
            height: 350,
            type: "pie",
            dropShadow: {
              enabled: true,
              color: "#000",
              top: 18,
              left: 7,
              blur: 10,
              opacity: 0.2
            },
            toolbar: {
              show: true
            },
            events: {
              click: function (chart, w, e) {
                console.log(e);
              }
            }
          },

          colors: ["#0064bf", "#ebbc18", "#bb8139", "#FF33FB"],
          dataLabels: {
            enabled: true
          },
          stroke: {
            curve: "smooth"
          },
          title: {
            text: "CONTRATOS SUSCRITOS POR FECHA",
            align: "center"
          },
          grid: {
            borderColor: "#e7e7e7",
            row: {
              colors: ["#f3f3f3", "transparent"],
              opacity: 0.5
            }
          },

          labels: resp.data.labels,

          legend: {
            position: "bottom",
            horizontalAlign: "center",
            floating: false,
            show: true

          }
        };
      } else {
        console.log("ERROR PIE CHART FECHA")
      }

    }, err => {
      console.log('error on getConSuscriFechas:   ' + err);
    });
  }

  getConSuscriAnios(){
    
    this.dataService.getConSuscriAnios().subscribe(resp => {
      //console.log('-------->  Datos getConSuscriAnios:', resp);
      //console.log('Datos:', resp);

      if (resp.responseCode == "Ok") {

        //console.log('esta es la respuest: ', resp.data.series);
        //console.log('esta es la respuest: ', resp.data.labels);

        this.esperado = resp.data.Esperado;
        this.conseguido = resp.data.Conseguido;
        //console.log('this.esperado------> ', this.esperado);
        //console.log('esperadooo', this.esperado)

        this.chartOptionsPresupuesto5 = {
          series: resp.data.series,
          chart: {
            height: 350,
            type: "pie",
            dropShadow: {
              enabled: true,
              color: "#000",
              top: 18,
              left: 7,
              blur: 10,
              opacity: 0.2
            },
            toolbar: {
              show: true
            },
            events: {
              click: function (chart, w, e) {
                console.log(e);
              }
            }
          },

          colors: ["#0064bf", "#ebbc18", "#bb8139", "#FF33FB"],
          dataLabels: {
            enabled: true
          },
          stroke: {
            curve: "smooth"
          },
          title: {
            text: "CONTRATOS SUSCRITOS POR AÑO",
            align: "center"
          },
          grid: {
            borderColor: "#e7e7e7",
            row: {
              colors: ["#f3f3f3", "transparent"],
              opacity: 0.5
            }
          },

          labels: resp.data.labels,

          legend: {
            position: "bottom",
            horizontalAlign: "center",
            floating: false,
            show: true

          }
        };
      } else {
        console.log("ERROR PIE CHART AÑO")
      }

    }, err => {
      console.log('error on getConSuscriAnios:   ' + err);
    });
  }

  getConSuscriMeses(){
    
    this.dataService.getConSuscriMeses().subscribe(resp => {
      //console.log('-------->  Datos getConSuscriMeses:', resp);
      //console.log('Datos:', resp);

      if (resp.responseCode == "Ok") {

        //console.log('esta es la respuest: ', resp.data.series);
        //console.log('esta es la respuest: ', resp.data.labels);

        this.esperado = resp.data.Esperado;
        this.conseguido = resp.data.Conseguido;
        //console.log('this.esperado------> ', this.esperado);
        //console.log('esperadooo', this.esperado)

        this.chartOptionsPresupuesto4 = {
          series: resp.data.series,
          chart: {
            height: 350,
            type: "pie",
            dropShadow: {
              enabled: true,
              color: "#000",
              top: 18,
              left: 7,
              blur: 10,
              opacity: 0.2
            },
            toolbar: {
              show: true
            },
            events: {
              click: function (chart, w, e) {
                console.log(e);
              }
            }
          },

          colors: ["#0064bf", "#ebbc18", "#bb8139", "#FF33FB"],
          dataLabels: {
            enabled: true
          },
          stroke: {
            curve: "smooth"
          },
          title: {
            text: "CONTRATOS SUSCRITOS POR MESES",
            align: "center"
          },
          grid: {
            borderColor: "#e7e7e7",
            row: {
              colors: ["#f3f3f3", "transparent"],
              opacity: 0.5
            }
          },

          labels: resp.data.labels,

          legend: {
            position: "bottom",
            horizontalAlign: "center",
            floating: false,
            show: true

          }
        };
      } else {
        console.log("ERROR PIE CHART MES")
      }

    }, err => {
      console.log('error on getConSuscriMeses:   ' + err);
    });
  }

  getConSuscriProveedores(){
    
    this.dataService.getConSuscriProveedores().subscribe(resp => {
      //console.log('-------->  Datos getConSuscriProveedores:', resp);
      //console.log('Datos:', resp);

      if (resp.responseCode == "Ok") {

        //console.log('esta es la respuest: ', resp.data.series);
        //console.log('esta es la respuest: ', resp.data.labels);

        this.esperado = resp.data.Esperado;
        this.conseguido = resp.data.Conseguido;
        //console.log('this.esperado------> ', this.esperado);
        //console.log('esperadooo', this.esperado)

        this.chartOptionsPresupuesto3 = {
          series: resp.data.series,
          chart: {
            height: 350,
            type: "pie",
            dropShadow: {
              enabled: true,
              color: "#000",
              top: 18,
              left: 7,
              blur: 10,
              opacity: 0.2
            },
            toolbar: {
              show: true
            },
            events: {
              click: function (chart, w, e) {
                console.log(e);
              }
            }
          },

          colors: ["#0064bf", "#ebbc18", "#bb8139", "#FF33FB"],
          dataLabels: {
            enabled: true
          },
          stroke: {
            curve: "smooth"
          },
          title: {
            text: "CONTRATOS SUSCRITOS POR PROVEEDOR",
            align: "center"
          },
          grid: {
            borderColor: "#e7e7e7",
            row: {
              colors: ["#f3f3f3", "transparent"],
              opacity: 0.5
            }
          },

          labels: resp.data.labels,

          legend: {
            position: "bottom",
            horizontalAlign: "center",
            floating: false,
            show: true

          }
        };
      } else {
        console.log("ERROR PIE CHART PROVEEDOR")
      }

    }, err => {
      console.log('error on getConSuscriProveedores:   ' + err);
    });
  }
  
  getConSuscriProcesos(){
    
    this.dataService.getConSuscriProcesos().subscribe(resp => {
      //console.log('-------->  Datos getConSuscriProcesos:', resp);
      //console.log('Datos:', resp);

      if (resp.responseCode == "Ok") {

        //console.log('esta es la respuest: ', resp.data.series);
        //console.log('esta es la respuest: ', resp.data.labels);

        this.esperado = resp.data.Esperado;
        this.conseguido = resp.data.Conseguido;
        //console.log('this.esperado------> ', this.esperado);
        //console.log('esperadooo', this.esperado)

        this.chartOptionsPresupuesto2 = {
          series: resp.data.series,
          chart: {
            height: 350,
            type: "pie",
            dropShadow: {
              enabled: true,
              color: "#000",
              top: 18,
              left: 7,
              blur: 10,
              opacity: 0.2
            },
            toolbar: {
              show: true
            },
            events: {
              click: function (chart, w, e) {
                console.log(e);
              }
            }
          },

          colors: ["#0064bf", "#ebbc18", "#bb8139", "#FF33FB"],
          dataLabels: {
            enabled: true
          },
          stroke: {
            curve: "smooth"
          },
          title: {
            text: "CONTRATOS SUSCRITOS POR PROCESO",
            align: "center"
          },
          grid: {
            borderColor: "#e7e7e7",
            row: {
              colors: ["#f3f3f3", "transparent"],
              opacity: 0.5
            }
          },

          labels: resp.data.labels,

          legend: {
            position: "bottom",
            horizontalAlign: "center",
            floating: false,
            show: true

          }
        };
      } else {
        console.log("ERROR PIE CHART")
      }

    }, err => {
      console.log('error on getConSuscriProcesos:   ' + err);
    });
  }

  getReporteSolicitudesPeriodo() {
    var that = this;
    this.dataService.getReporteSolicitudesPeriodo().subscribe(resp => {

      //console.log('Datos getReporteSolicitudesPeriodo----> ', resp);
      var lista = [];
      this.Response = resp;
      //console.log(' series ------>', this.Response.data.series);
      //console.log(' periodos ------>', Object.keys(this.Response.data))
      //console.log(' periodos ------>', this.Response.data.periodos)

      this.chartOptionsPrincipal = {
        series: that.Response.data.series,
        chart: {
          height: 350,
          type: "line",
          dropShadow: {
            enabled: true,
            color: "#000",
            top: 18,
            left: 7,
            blur: 10,
            opacity: 0.2
          },
          toolbar: {
            show: true
          },
          events: {
            click: function (chart, w, e) {
              console.log(e);
              /*that.filldetallle(that.selectedplan, e.globals.categoryLabels[e.dataPointIndex]);
              console.log(e.globals.categoryLabels[e.dataPointIndex]);
              that.selectedTipo = '1';
              that.selectedanio = e.globals.categoryLabels[e.dataPointIndex];*/
            }
          }
        },

        colors: ["#0064bf", "#ebbc18", "#33FF52", "#FF33FB"],
        dataLabels: {
          enabled: true
        },
        stroke: {
          curve: "smooth"
        },
        title: {
          text: "SOLICITUDES X PERIODO",
          align: "left"
        },
        grid: {
          borderColor: "#e7e7e7",
          row: {
            colors: ["#f3f3f3", "transparent"],
            opacity: 0.5
          }
        },

        xaxis: {
          categories: that.Response.data.periodos,
          title: {
            text: "Periodo"
          }
        },
        yaxis: {
          title: {
            text: "Cantidad"
          },
          min: 0,
          max: 10
        },
        legend: {
          position: "top",
          horizontalAlign: "center",
          floating: true,
          offsetY: -25,
          offsetX: -5
        }
      };


    }, err => {
      console.log('error:   ' + err);
    });
  }

  /**
   * 
   * @param event 
   */
  onRowSelect(event: any) {
    this.contract = event.data;
    this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Registro: ' + event.data.contrato, life: 3000 });
  }

  generarReporte() {

    if (this.contract.tipoReporte == '1') {///LLAMA GENERAR REPORTE CONTRATOS
      if (!this.contract.FCONTRATODESDE) {
        this.contract.FCONTRATODESDE = '01/01/1900';
      } else {
        this.contract.FCONTRATODESDE = this.datePipe.transform(this.contract.FCONTRATODESDE, "dd/MM/yyyy");
      }

      if (!this.contract.FCONTRATOHASTA) {
        this.contract.FCONTRATOHASTA = this.datePipe.transform(new Date(), "dd/MM/yyyy");
      } else {
        this.contract.FCONTRATOHASTA = this.datePipe.transform(this.contract.FCONTRATOHASTA, "dd/MM/yyyy");
      }

      if (!this.contract.FECHAVENCEDESDE) {
        this.contract.FECHAVENCEDESDE = '01/01/1900';
      } else {
        this.contract.FECHAVENCEDESDE = this.datePipe.transform(this.contract.FECHAVENCEDESDE, "dd/MM/yyyy");
      }

      if (!this.contract.FECHAVENCEHASTA) {
        this.contract.FECHAVENCEHASTA = this.datePipe.transform(new Date(), "dd/MM/yyyy");
      } else {
        this.contract.FECHAVENCEHASTA = this.datePipe.transform(this.contract.FECHAVENCEHASTA, "dd/MM/yyyy");
      }


      this.dataService.getreport(this.contract.ID_PROCESO, this.contract.ID_PROVEEDOR, this.contract.TCON_ID, this.contract.FCONTRATODESDE, this.contract.FCONTRATOHASTA, this.contract.FECHAVENCEDESDE, this.contract.FECHAVENCEHASTA).pipe(first()).subscribe(resp => {
        //window.open(resp.response, '_blank');
        var curUser = this.authenticationService.currentUserValue;
        this.SicService.getResponseFile(resp.response,curUser.token).subscribe(respFile => {
          //console.log("Reponse File",respFile);
          var filename = resp.response.substring(resp.response.lastIndexOf('/')+1);
          let binaryData = [];
          binaryData.push(respFile);
          let downloadLink = document.createElement('a');
          downloadLink.href = window.URL.createObjectURL(new Blob(binaryData, { type: 'blob' }));
          downloadLink.setAttribute('download', filename);
          downloadLink.click();
        });
      }, err => {
        //console.log('error:   ' + err);
      });
    }

    if (this.contract.tipoReporte == '4') {///LLAMA GENERAR REPORTE ADENDUMS
      if (!this.contract.FCONTRATODESDE) {
        this.contract.FCONTRATODESDE = '01/01/1900';
      } else {
        this.contract.FCONTRATODESDE = this.datePipe.transform(this.contract.FCONTRATODESDE, "dd/MM/yyyy");
      }

      if (!this.contract.FCONTRATOHASTA) {
        this.contract.FCONTRATOHASTA = this.datePipe.transform(new Date(), "dd/MM/yyyy");
      } else {
        this.contract.FCONTRATOHASTA = this.datePipe.transform(this.contract.FCONTRATOHASTA, "dd/MM/yyyy");
      }

      this.dataService.getreportAdendum(this.contract.ID_PROCESO, this.contract.ID_PROVEEDOR, this.contract.FCONTRATODESDE, this.contract.FCONTRATOHASTA).subscribe(resp => {
        //window.open(resp.response, '_blank');
        var curUser = this.authenticationService.currentUserValue;
      this.SicService.getResponseFile(resp.response,curUser.token).subscribe(respFile => {
        //console.log("Reponse File",respFile);
        var filename = resp.response.substring(resp.response.lastIndexOf('/')+1);
        let binaryData = [];
        binaryData.push(respFile);
        let downloadLink = document.createElement('a');
        downloadLink.href = window.URL.createObjectURL(new Blob(binaryData, { type: 'blob' }));
        downloadLink.setAttribute('download', filename);
        downloadLink.click();
      });
      }, err => {
        //console.log('error:   ' + err);
      });
    }

    if (this.contract.tipoReporte == '3') {///LLAMA GENERAR REPORTE FINIQUITOS
      if (!this.contract.FCONTRATODESDE) {
        this.contract.FCONTRATODESDE = '01/01/1900';
      } else {
        this.contract.FCONTRATODESDE = this.datePipe.transform(this.contract.FCONTRATODESDE, "dd/MM/yyyy");
      }

      if (!this.contract.FCONTRATOHASTA) {
        this.contract.FCONTRATOHASTA = this.datePipe.transform(new Date(), "dd/MM/yyyy");
      } else {
        this.contract.FCONTRATOHASTA = this.datePipe.transform(this.contract.FCONTRATOHASTA, "dd/MM/yyyy");
      }

      this.dataService.getreportFiniquitos(this.contract.ID_PROCESO, this.contract.ID_PROVEEDOR, this.contract.FCONTRATODESDE, this.contract.FCONTRATOHASTA).subscribe(resp => {
        //window.open(resp.response, '_blank');
        var curUser = this.authenticationService.currentUserValue;
        this.SicService.getResponseFile(resp.response,curUser.token).subscribe(respFile => {
          //console.log("Reponse File",respFile);
          var filename = resp.response.substring(resp.response.lastIndexOf('/')+1);
          let binaryData = [];
          binaryData.push(respFile);
          let downloadLink = document.createElement('a');
          downloadLink.href = window.URL.createObjectURL(new Blob(binaryData, { type: 'blob' }));
          downloadLink.setAttribute('download', filename);
          downloadLink.click();
        });
      }, err => {
        //console.log('error:   ' + err);
      });
    }

    if (this.contract.tipoReporte == '2') {///LLAMA GENERAR REPORTE CONVENIOS
      if (!this.contract.FCONTRATODESDE) {
        this.contract.FCONTRATODESDE = '01/01/1900';
      } else {
        this.contract.FCONTRATODESDE = this.datePipe.transform(this.contract.FCONTRATODESDE, "dd/MM/yyyy");
      }

      if (!this.contract.FCONTRATOHASTA) {
        this.contract.FCONTRATOHASTA = this.datePipe.transform(new Date(), "dd/MM/yyyy");
      } else {
        this.contract.FCONTRATOHASTA = this.datePipe.transform(this.contract.FCONTRATOHASTA, "dd/MM/yyyy");
      }

      this.dataService.getreporteCovenios(this.contract.ID_PROCESO, this.contract.ID_PROVEEDOR, this.contract.FCONTRATODESDE, this.contract.FCONTRATOHASTA).subscribe(resp => {
        //window.open(resp.response, '_blank');
        var curUser = this.authenticationService.currentUserValue;
        this.SicService.getResponseFile(resp.response,curUser.token).subscribe(respFile => {
          //console.log("Reponse File",respFile);
          var filename = resp.response.substring(resp.response.lastIndexOf('/')+1);
          let binaryData = [];
          binaryData.push(respFile);
          let downloadLink = document.createElement('a');
          downloadLink.href = window.URL.createObjectURL(new Blob(binaryData, { type: 'blob' }));
          downloadLink.setAttribute('download', filename);
          downloadLink.click();
        });
      }, err => {
        //console.log('error:   ' + err);
      });
    }
    if (this.contract.tipoReporte == '5') {///LLAMA GENERAR REPORTE CONVENIOS
      
      if (this.contract.id_sol_con == null) {
        this.contract.id_sol_con = 0;
      }
      console.log('event.value------> todos ', this.contract.id_sol_con);
      this.dataService.getRepTiemposAtencion(this.contract.id_sol_con).subscribe(resp => {
        //window.open(resp.response, '_blank');
        var curUser = this.authenticationService.currentUserValue;
      this.SicService.getResponseFile(resp.response,curUser.token).subscribe(respFile => {
        //console.log("Reponse File",respFile);
        var filename = resp.response.substring(resp.response.lastIndexOf('/')+1);
        let binaryData = [];
        binaryData.push(respFile);
        let downloadLink = document.createElement('a');
        downloadLink.href = window.URL.createObjectURL(new Blob(binaryData, { type: 'blob' }));
        downloadLink.setAttribute('download', filename);
        downloadLink.click();
      });
      }, err => {
        //console.log('error:   ' + err);
      });
    }

  }
  limpiarFiltros() {
    this.contract = {};
  }

  calculateDropdownSize() {
    this.pDropdownStyle['width'] = `${this.hiddenSizeHolder.nativeElement.offsetWidth}px`
  }

  onSelectContract(event: any) {
    this.contract.id_sol_con=event.value;
    /* this.dataService.verifyContract(event.value,this.tipoSolicitud+'')
                         .pipe(first())
                         .subscribe(
                             data => {
                               console.log(data);
                               this.contract = [];
                               this.contract = this.contracts.filter(f => f.CON_SOL_ID == event.value)[0];
                               this.listarResponsables(this.contract.ID_PROCESO);
                               this.hideBtnSave = false;
                             },
                             error => {
                               console.log("ERROOOOOOORRRRRRR: "+error);
                               this.messageService.add({severity:'warn', summary: 'Información', detail: error, life: 5000});
                               this.contract = [];
                               this.hideBtnSave = true;
                               return;
                             });*/
  }

  listarContracts(estado: string, tipo: number, lider: string) {
    this.listContracts = [];
    this.contracts = [];
    //ESTADO SOLICITUD, TIPO SOLICITUD
    this.ListAdendumsService.listContracts(estado, tipo, lider)
      .pipe(first())
      .subscribe(
        data => {
          console.log(data);
          var lista = [];
          this.contracts = data.jsonArray;
          this.contracts.forEach(contract => {
            contract.CON_FECHA = new Date(contract.CON_FECHA);
            contract.CON_FECHA_VENCE = new Date(contract.CON_FECHA_VENCE);
          });

          for (let prov of data.jsonArray) {
            lista.push({ label: (prov.CON_NUMERO), value: prov.CON_SOL_ID });
          }
          this.listContracts = lista;
        },
        error => {
          this.listContracts = [];
          this.contracts = [];

        });
  }
}
