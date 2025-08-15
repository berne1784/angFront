import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ApexAxisChartSeries, ApexChart, ApexDataLabels, ApexFill, ApexGrid, ApexLegend, ApexNoData, ApexNonAxisChartSeries, ApexPlotOptions, ApexResponsive, ApexStroke, ApexTheme, ApexTitleSubtitle, ApexXAxis, ApexYAxis, ChartComponent } from 'ng-apexcharts';
import { DataBalanceService } from '../Services/dataBalance.service';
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


export type chartOptionsPrincipal0 = {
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

export type chartOptionsPrincipalMes = {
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



export type ChartOptionsPers = {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  labels: string[];
  plotOptions: ApexPlotOptions;
  fill: ApexFill;
  stroke: ApexStroke;
};




@Component({
  selector: 'app-graphics',
  templateUrl: './graphics.component.html',
  styleUrls: ['./graphics.component.scss']
})


export class GraphicsComponent implements OnInit, AfterViewInit {
  @ViewChild("chartPrincipal") chartPrincipal: ChartComponent;
  @ViewChild("chartPrincipal") chartPrincipalO: ChartComponent;
  @ViewChild("chartPrincipal") chartPrincipalMes: ChartComponent;
  @ViewChild("chartPresupuesto") chartPresupuesto: ChartComponent;
  public chartOptionsPrincipal: Partial<chartOptionsPrincipal>;
  public chartOptionsPrincipal0: Partial<chartOptionsPrincipal>;
  public chartOptionsPrincipalMes: Partial<chartOptionsPrincipal>;
  public chartOptionsPresupuesto: Partial<chartOptionsPrincipal>;
  public chartOptionsPresupuesto2: Partial<chartOptionsPresupuesto>;

  public chartOptionsPerspectiva: Partial<chartOptionsPrincipal>;
  public chartOptionsHallazgo1: Partial<chartOptionsPrincipal>;
  public chartOptionsPerspectiva2: Partial<chartOptionsPrincipal>;
  public ChartOptionsPers: Partial<ChartOptionsPers>;

  data: {

  };
  form: FormGroup;

  plan: boolean = true;
  presupuesto: boolean = false;
  perspectivas: boolean = false;
  consolidado: boolean = false;
  combos: boolean = true;
  actividad: boolean = false;
  presu: boolean = false;
  cumplimiento: boolean = false;
  causa: boolean = false;
  causareq: boolean = false;
  hallazgos1: boolean = false;
  excesogastos : boolean = false;

  listplan: any = [];
  selectedplan: string = 'PE-1';

  listanio: any = [];
  selectedanio: string = '2021';


  selectedTipo: string = '';

  deshPlan: boolean = true;
  deshAnio: boolean = true;
  deshCondicion: boolean = true;
  deshMes: boolean = true;

  anioform: FormGroup;
  planform: FormGroup;

  esperado: any;
  conseguido: any;

  esperadoO: any;
  conseguidoO: any;

  esperadoMesO: any;
  conseguidoMesO: any;
  esperadoMes: any;
  conseguidoMes: any;
  listetiquetas: any[];
  listpres: any[];
  listgasto: any[];

  listno: any[];
  listpro: any[];
  listapr: any[];
  listinc: any[];

  constructor(
    private _formBuilder: FormBuilder,
    public dataService: DataBalanceService,
    private authenticationService: AuthenticationService,
    public SicService: SicService
  ) {
    console.log('maoooooooooooooo:   ', this.chartPrincipal)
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
      colors: ["#77B6EA", "#545454"],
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


    this.chartOptionsPrincipal0 = {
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
      colors: ["#77B6EA", "#545454"],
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


    this.chartOptionsPrincipalMes = {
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
      colors: ["#77B6EA", "#545454"],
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



    this.chartOptionsPresupuesto = {
      series: [
        {
          name: "",
          data: [20]
        },
        {
          name: "",
          data: [20]
        }
      ],
      chart: {
        height: 350,
        type: "bar",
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
      colors: ["#77B6EA", "#545454"],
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
      colors: ["#ebbc18", "#0064bf", "#43a047"],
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
  ngAfterViewInit() {





  }


  ngOnInit(): void {

    var that = this;
    this.dataService.getReportePlanEstrategicoAnual(this.selectedplan).subscribe(resp => {
      console.log('Datos:', resp);

      if (resp.error == "Ok") {

        console.log('esta es la respuest: ', resp)

        this.esperado = resp.data.Esperado;
        this.conseguido = resp.data.Conseguido;
        this.esperadoO = resp.data.EsperadoO;
        this.conseguidoO = resp.data.ConseguidoO;

        console.log('esperadooo', this.esperado)
        this.chartOptionsPrincipal = {
          series: [
            {
              name: "Esperado",
              data: this.esperado
            },
            {
              name: "Logrado",
              data: this.conseguido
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
              click: function (chart, w, e) {
                console.log(e);
                that.filldetallle(that.selectedplan, e.globals.categoryLabels[e.dataPointIndex]);
                console.log(e.globals.categoryLabels[e.dataPointIndex]);
                that.selectedTipo = '1';
                that.selectedanio = e.globals.categoryLabels[e.dataPointIndex];
              }
            }
          },

          colors: ["#0064bf", "#ebbc18"],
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
            categories: ["2019", "2020", "2021", "2022", "2023"],
            title: {
              text: "Periodo"
            }
          },
          yaxis: {
            title: {
              text: "Porcentaje"
            },
            min: 0,
            max: 100
          },
          legend: {
            position: "top",
            horizontalAlign: "right",
            floating: true,
            offsetY: -25,
            offsetX: -5
          }
        };


        this.chartOptionsPrincipal0 = {
          series: [
            {
              name: "Esperado",
              data: this.esperadoO
            },
            {
              name: "Logrado",
              data: this.conseguidoO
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
              click: function (chart, w, e) {
                console.log(e);
                that.filldetallle(that.selectedplan, e.globals.categoryLabels[e.dataPointIndex]);
                console.log(e.globals.categoryLabels[e.dataPointIndex]);
                that.selectedTipo = '2';
                that.selectedanio = e.globals.categoryLabels[e.dataPointIndex];


              }
            }
          },

          colors: ["#0064bf", "#ebbc18"],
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
            categories: ["2019", "2020", "2021", "2022", "2023"],
            title: {
              text: "Periodo"
            }
          },
          yaxis: {
            title: {
              text: "Porcentaje"
            },
            min: 0,
            max: 100
          },
          legend: {
            position: "top",
            horizontalAlign: "right",
            floating: true,
            offsetY: -25,
            offsetX: -5
          }
        };


        console.log('esteeee:  ', this.chartPrincipal);
      } else {

        console.log("Mostar mensaje de error")
      }
    }, err => {
      console.log('error:   ' + err);
    });

    this.graficasPresupuestosSaldo();
    this.graficasPresupuestos();
    this.graficasHallazgos();
    this.graficasPromedioPerspectiva();

    //-----------------------------------------------------------------------------------------------------------------



    //this.chartPrincipal.updateOptions(data);


    //this.chartPrincipal.updateOptions(this.chartOptionsPrincipal2)
    this.initForms();
    this.fillSelects();
    this.fillperiodo('PE-1')
    this.deshAnio = false;
    this.deshPlan = false;


  }
  initForms() {
    this.planform = this._formBuilder.group({
      addplan: ['PE-1', Validators.required],
    });
    this.anioform = this._formBuilder.group({
      addanio: ['2021', Validators.required],
    });


  }
  fillSelects() {

    this.dataService.getRptConMes().subscribe(async resp => {
      if (resp.error = 'Ok') {
        console.log('Reporte>>>>>', resp);

        this.listplan = resp.data.planes;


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
    this.graficasPresupuestosSaldo();
    this.graficasPresupuestos();
    this.graficasHallazgos();
    this.graficasPromedioPerspectiva();
  }


  fillperiodo(val) {
    console.log('Entra al fill periodo')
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


  filldetallle(plan, periodo) {
    var that = this;
    console.log('ENTRA A LLENAR EL DETALLE ')
    this.dataService.getReportePlanEstrategicoMes(plan, periodo).subscribe(resp => {
      console.log('Datos:', resp);

      if (resp.error == "Ok") {

        console.log('esta es la respuest: ', resp)

        this.esperadoMes = resp.data.Esperado;
        this.conseguidoMes = resp.data.Conseguido;
        this.esperadoMesO = resp.data.EsperadoO;
        this.conseguidoMesO = resp.data.ConseguidoO;

        console.log('esperadooo', this.esperadoMes)
        this.chartOptionsPrincipalMes = {
          series: [
            {
              name: "Esperado",
              data: this.esperadoMes
            },
            {
              name: "Logrado",
              data: this.conseguidoMes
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
              click: function (chart, w, e) {
                console.log(e);
                console.log(e.globals.categoryLabels[e.dataPointIndex].substring(0, 2));
                that.generareporte(e.globals.categoryLabels[e.dataPointIndex].substring(0, 2), that.selectedTipo);

              }
            }
          },

          colors: ["#0064bf", "#ebbc18"],
          dataLabels: {
            enabled: true
          },
          stroke: {
            curve: "smooth"
          },
          title: {
            text: "Periodo: " + periodo,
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
            categories: ["01-Enero", "02-Febrero", "03-Marzo", "04-Abril", "05-Mayo", "06-Junio", "07-Julio", "08-Agosto", "09-Septiembre", "10-Octubre", "11-Noviembre", "12-Diciembre"],
            title: {
              text: "Mes"
            }
          },
          yaxis: {
            title: {
              text: "Porcentaje"
            },
            min: 0,
            max: 100
          },
          legend: {
            position: "top",
            horizontalAlign: "right",
            floating: true,
            offsetY: -25,
            offsetX: -5
          }
        };





        console.log('esteeee:  ', this.chartPrincipal);
      } else {

        console.log("Mostar mensaje de error")
      }
    }, err => {
      console.log('error:   ' + err);
    });

  }

  graficasPresupuestosSaldo(){
    var that = this;
    this.dataService.getGraficaPresupuestoSaldo(this.selectedplan, this.selectedanio).subscribe(resp => {
      console.log('maooo222222:', resp);
      if (resp.error == "Ok") {
        this.chartOptionsPresupuesto = {
          series: [
            {
              name: "Gasto",
              data: [resp.data.gasto]
            },
            {
              name: "Presupuesto",
              data: [resp.data.presupuesto]
            },

          ],
          chart: {
            height: 350,
            type: "bar",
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
              click: function (chart, w, e) {
                console.log(e);
                this.filldetallle(this.selectedplan, e.globals.categoryLabels[e.dataPointIndex]);
                console.log(e.globals.categoryLabels[e.dataPointIndex]);
                this.selectedTipo = '1';
                this.selectedanio = e.globals.categoryLabels[e.dataPointIndex];
              }
            }
          },
          colors: ["#0064bf", "#ebbc18"],
          dataLabels: {
            enabled: true,

            offsetY: -20,
            style: {
              fontSize: "12px",
              colors: ["#0064bf", "#ebbc18"]
            },
            dropShadow: {
              enabled: false
            },
            background: {
              enabled: true,
              foreColor: "#000000",
              opacity: 0.1
            }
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
          plotOptions: {
            bar: {
              columnWidth: "50%",
              dataLabels: {
                position: "top" // top, center, bottom

              }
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
              text: "Dolares"
            },
            min: 0,

          },
          legend: {
            position: "top",
            horizontalAlign: "right",
            floating: true,
            offsetY: -25,
            offsetX: -5
          }
        };


        //saldoooooo

        var gasto = parseFloat(resp.data.gasto);
        var pres = parseFloat(resp.data.presupuesto);
        var saldo = parseFloat(resp.data.saldo);
        this.chartOptionsPresupuesto2 = {
          series: [
            gasto, pres, saldo
          ],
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
              click: function (chart, w, e) {
                console.log(e);
                that.filldetallle(that.selectedplan, e.globals.categoryLabels[e.dataPointIndex]);
                console.log(e.globals.categoryLabels[e.dataPointIndex]);
                that.selectedTipo = '1';
                that.selectedanio = e.globals.categoryLabels[e.dataPointIndex];
              }
            }
          },
          colors: ["#0064bf", "#ebbc18", "#43a047"],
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
          labels: ['Gasto: ' + gasto, 'Presupuesto: ' + pres, 'Saldo: ' + saldo],
          legend: {
            position: "right",
            horizontalAlign: "right",
            floating: true,
            show: true
          }
        };
      }
    }, err => {
      console.log('error:   ' + err);
    });
  }

  graficasPresupuestos(){
    this.dataService.graficaPresupuestoSaldoResponsable(this.selectedplan, this.selectedanio).subscribe(resp => {
      console.log('mao333333333333333333:', resp);

      if (resp.error == "Ok") {
        this.listpres = [];
        this.listetiquetas = [];
        this.listgasto = [];
        resp.data.forEach(obj => {
          this.listetiquetas.push(obj.responsable)
          this.listpres.push(obj.presupuesto)
          this.listgasto.push(obj.gasto)
        });
        this.chartOptionsPerspectiva = {
          series: [
            {
              name: "Presupuesto",
              data: this.listpres
            },
            {
              name: "Gasto",

              data: this.listgasto
            }
          ],
          chart: {
            type: "bar",
            height: 800
          },
          plotOptions: {
            bar: {
              horizontal: true,
              dataLabels: {
                position: "top"
              }
            }
          },
          colors: ["#ebbc18", "#0064bf", "#43a047"],
          dataLabels: {
            enabled: true,
            offsetX: -6,
            style: {
              fontSize: "12px",
              colors: ["#fff"]
            }
          },
          stroke: {
            show: true,
            width: 1,
            colors: ["#fff"]
          },
          xaxis: {
            categories: this.listetiquetas
          }
        };

      }
    }, err => {
      console.log('error:   ' + err);
    });
  }

  graficasHallazgos(){
    this.dataService.graficaHallazgos(this.selectedplan, this.selectedanio).subscribe(resp => {
      console.log('MAO9999999999999999999999999999999999999:', resp.data.NoIniciados.values);
      if (resp.error == "Ok") {
        this.listpres = [];
        this.listno=[];
        this.listpro=[];
        this.listapr=[];
        this.listinc=[];
        resp.data.NoIniciados.values.forEach(obj => {
          this.listno.push(obj);
        });
        resp.data.EnProceso.values.forEach(obj => {
          this.listpro.push(obj);
        });
        resp.data.Aprobados.values.forEach(obj => {
          this.listapr.push(obj);
        });
        resp.data.Incumplidos.values.forEach(obj => {
          this.listinc.push(obj);
        });
        this.listetiquetas = [ 'Hallazgo',
        'Requerimiento',
        'Acción Correctiva/Correctora',
        'Mejora'];
        this.chartOptionsHallazgo1 = {
          series: [
            {
              name: "No Iniciados",
              data: this.listno

            },
            {
              name: "En Proceso",

              data: this.listpro
            },
             {
              name: "Aprobados  ",

              data: this.listapr
            },
             {
              name: "Incumplidos",

              data: this.listinc
            }
          ],
          chart: {
            type: "bar",
            height: 500,
            events: {
              click: function(chart, w, e) {
                console.log(e.dataPointIndex);
              } 
          }
          },
          plotOptions: {
            bar: {
              horizontal: false,
              dataLabels: {
                position: "top"
              }
            }
          },
          dataLabels: {
            enabled: true,
            offsetX: -6,
            style: {
              fontSize: "12px",
              colors: ["#fff"]
            }
          },
          stroke: {
            show: true,
            width: 1,
            colors: ["#fff"]
          },
          xaxis: {
            categories: this.listetiquetas
          },
         
        }; 
      }
    }, err => {
      console.log('error:   ' + err);
    });
  }

  graficasPromedioPerspectiva(){
    this.dataService.graficaPromedioPerspectiva(this.selectedplan, this.selectedanio).subscribe(resp => {
      console.log('sadasdasdasfdsgfdsfgds555555555555:', resp);

      if (resp.error == "Ok") {
        console.log('MAOOOOOOOOOO', resp.data.data)
        this.listpres = [];
        this.listetiquetas = [];
        this.listgasto = [];

        this.chartOptionsPerspectiva2 = {
          series: [
            {
              name: resp.data.data[0].name,
              data: [resp.data.data[0].data]
            },
            {
              name: resp.data.data[1].name,
              data: [resp.data.data[1].data]
            },
            {
              name: resp.data.data[2].name,
              data: [resp.data.data[2].data]
            },
            {
              name: resp.data.data[3].name,
              data: [resp.data.data[3].data]
            },

          ],
          chart: {
            height: 350,
            type: "bar",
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
            }
          },

          colors: ["#0064bf", "#FF7F27", "#99D877", "#FFF200"],
          dataLabels: {
            enabled: true,

            offsetY: -20,
            style: {
              fontSize: "12px",
              colors: ["#0064bf", "#FF7F27", "#99D877", "#FFF200"]
            },
            dropShadow: {
              enabled: false
            },
            background: {
              enabled: true,
              foreColor: "#000000",
              opacity: 0.1
            }
          },
          stroke: {
            curve: "smooth"
          },
          title: {
            text: "Porcentaje por Perspectiva",
            align: "left"
          },
          grid: {
            borderColor: "#e7e7e7",
            row: {
              colors: ["#f3f3f3", "transparent"],
              opacity: 0.5
            }
          },
          plotOptions: {
            bar: {
              columnWidth: "50%",
              dataLabels: {
                position: "top" // top, center, bottom

              }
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
              text: "Dolares"
            },
            min: 0,

          },
          legend: {
            position: "bottom",
            horizontalAlign: "center",
            floating: true,
            offsetY: 0,
            offsetX: 0
          }
        };
        this.ChartOptionsPers = {
          series: [parseFloat(resp.data.promedio)],
          chart: {
            type: "radialBar",
            offsetY: -20
          },
          plotOptions: {
            radialBar: {
              startAngle: -90,
              endAngle: 90,
              track: {
                background: "#e7e7e7",
                strokeWidth: "97%",
                margin: 5, // margin is in pixels
                dropShadow: {
                  enabled: true,
                  top: 2,
                  left: 0,
                  opacity: 0.31,
                  blur: 2
                }
              },
              dataLabels: {
                name: {
                  show: false
                },
                value: {
                  offsetY: -2,
                  fontSize: "22px"
                }
              }
            }
          },
          fill: {
            type: "gradient",
            gradient: {
              shade: "dark",

              shadeIntensity: 0.5,
              gradientToColors: ["#ABE5A1"],
              inverseColors: true,
              opacityFrom: 1,
              opacityTo: 1,
              stops: [0, 20, 40, 60, 80, 100]
            }
          },
          labels: ["Average Results"]
        };
      }
    }, err => {
      console.log('error:   ' + err);
    });
  }

  generareporte(mes, tipo) {
    this.dataService.getReportConsolidado(this.selectedplan, this.selectedanio, mes, tipo).subscribe(resp => {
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
  }


  mostarrplan() {
    this.plan = true;
    this.presupuesto = false;
    this.perspectivas = false;
    this.consolidado = false;
    this.combos = true;
    this.actividad = false;
    this.presu = false;
    this.cumplimiento = false;
    this.causa = false;
    this.causareq = false;
    this.hallazgos1=false;
    this.excesogastos = false;
  }

  mostrarPresupuesto() {
    this.plan = false;
    this.presupuesto = true;
    this.perspectivas = false;
    this.consolidado = false;
    this.combos = true;
    this.actividad = false;
    this.presu = false;
    this.cumplimiento = false;
    this.causa = false;
    this.causareq = false;
    this.hallazgos1=false;
    this.excesogastos = false;
  }
  mostrarPers() {
    this.plan = false;
    this.presupuesto = false;
    this.perspectivas = true;
    this.consolidado = false;
    this.combos = true;
    this.actividad = false;
    this.presu = false;
    this.cumplimiento = false;
    this.causa = false;
    this.causareq = false;
    this.hallazgos1=false;
    this.excesogastos = false;
  }

  mostrarHallazgo() {
    this.hallazgos1=true;
    this.plan = false;
    this.presupuesto = false;
    this.perspectivas = false;
    this.consolidado = false;
    this.combos = true;
    this.actividad = false;
    this.presu = false;
    this.cumplimiento = false;
    this.causa = false;
    this.causareq = false;
    this.excesogastos = false;
  }

  

  mostrarCons() {
    this.plan = false;
    this.presupuesto = false;
    this.perspectivas = false;
    this.consolidado = true;
    this.combos = false;
    this.actividad = false;
    this.presu = false;
    this.cumplimiento = false;
    this.causa = false;
    this.causareq = false;
    this.hallazgos1=false;
    this.excesogastos = false;
  }

  mostrarAct() {
    this.plan = false;
    this.presupuesto = false;
    this.perspectivas = false;
    this.consolidado = false;
    this.combos = false;
    this.actividad = true;
    this.presu = false;
    this.cumplimiento = false;
    this.causa = false;
    this.causareq = false;
    this.hallazgos1=false;
    this.excesogastos = false;
  }

  mostrarPre() {
    this.plan = false;
    this.presupuesto = false;
    this.perspectivas = false;
    this.consolidado = false;
    this.combos = false;
    this.actividad = false;
    this.presu = true;
    this.cumplimiento = false;
    this.causa = false;
    this.causareq = false;
    this.hallazgos1=false;
    this.excesogastos = false;
  }

  mostrarCum() {
    this.plan = false;
    this.presupuesto = false;
    this.perspectivas = false;
    this.consolidado = false;
    this.combos = false;
    this.actividad = false;
    this.presu = false;
    this.cumplimiento = true;
    this.causa = false;
    this.causareq = false;
    this.hallazgos1=false;
    this.excesogastos = false;
  }

  mostrarCau() {
    this.plan = false;
    this.presupuesto = false;
    this.perspectivas = false;
    this.consolidado = false;
    this.combos = false;
    this.actividad = false;
    this.presu = false;
    this.cumplimiento = false;
    this.causa = true;
    this.causareq = false;
    this.hallazgos1=false;
    this.excesogastos = false;
  }
  mostrarCaureq() {
    this.plan = false;
    this.presupuesto = false;
    this.perspectivas = false;
    this.consolidado = false;
    this.combos = false;
    this.actividad = false;
    this.presu = false;
    this.cumplimiento = false;
    this.causa = false;
    this.causareq = true;
    this.hallazgos1=false;
    this.excesogastos = false;
  }
  mostrarExcGas() {
    this.plan = false;
    this.presupuesto = false;
    this.perspectivas = false;
    this.consolidado = false;
    this.combos = false;
    this.actividad = false;
    this.presu = false;
    this.cumplimiento = false;
    this.causa = false;
    this.causareq = false;
    this.hallazgos1=false;
    this.excesogastos = true;
  }
}
