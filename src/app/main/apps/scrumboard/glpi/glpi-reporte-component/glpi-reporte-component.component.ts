import { Component, OnInit, ViewChild } from '@angular/core';
import {
  ChartComponent,
  ApexAxisChartSeries,
  ApexChart,
  ApexXAxis,
  ApexDataLabels,
  ApexStroke,
  ApexYAxis,
  ApexTitleSubtitle,
  ApexLegend,
  ApexMarkers,
  ApexPlotOptions,
  
  ApexGrid,
  ApexTheme,
  ApexFill,
  ApexNoData,
  ApexNonAxisChartSeries,
  ApexResponsive
} from "ng-apexcharts";
import { GlpiService } from '../../databalance/Services/glpi.service';
export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  yaxis: ApexYAxis;
  xaxis: ApexXAxis;
  grid: ApexGrid;
  colors: string[];
  legend: ApexLegend;
  labels: string[];
  theme: ApexTheme;
  stroke: ApexStroke;
  title: ApexTitleSubtitle;
  fill: ApexFill;
  noData: ApexNoData;
};

export type ChartOptions2 = {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  responsive: ApexResponsive[];
  labels: any;
};

@Component({
  selector: 'app-glpi-reporte-component',
  templateUrl: './glpi-reporte-component.component.html',
  styleUrls: ['./glpi-reporte-component.component.scss']
})
export class GlpiReporteComponentComponent implements OnInit {
  @ViewChild("chart") chart: ChartComponent;
  public chartOptions: Partial<ChartOptions>;
  public chartOptions2: Partial<ChartOptions2>;
  public chartOptions3: Partial<ChartOptions2>;
  public chartOptions4: Partial<ChartOptions2>;
  public chartOptionsPerspectiva: Partial<ChartOptions>;
  labels1: any[]=[];
  data1: any[]=[];
  labels2: any[]=[];
  data2: any[]=[];
  labels3: any[]=[];
  data3: any[]=[];
  labels4: any[]=[];
  data4: any[]=[];

  labels5: any[]=[];
  data5: any[]=[];
  constructor(
public glpiservice: GlpiService

  ) { 
  
    
    this.chartOptions = {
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
        type: "area",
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
labels:['a','b']
  ,
      xaxis: {
        labels: {
          rotate: -45
        },
        categories: ["sdfafa","bsadfsadfsd"],
        title: {
          text: "Fechas"
        }
      },
      yaxis: {
        title: {
          text: "Tickets"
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

    //--------------------------------------------------------

    this.chartOptions2 = {
      series: [44, 55, 13, 43, 22],
      chart: {
        width: 700,
        type: "pie",
        toolbar: {
          show: true
        },
      },
      labels: ["Team A", "Team B", "Team C", "Team D", "Team E"],
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 600
            },
            legend: {
              position: "bottom"
            }
          }
        }
      ]
    };//---------------------------------------------------------------


    this.chartOptions3 = {
      series: [44, 55, 13, 43, 22],
      chart: {
        width: 500,
        type: "pie",
        toolbar: {
          show: true
        },
      },
      labels: ["Team A", "Team B", "Team C", "Team D", "Team E"],
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 600
            },
            legend: {
              position: "bottom"
            }
          }
        }
      ]
    };
    //-----------------------------------------------
    this.chartOptions4 = {
      series: [44, 55, 13, 43, 22],
      chart: {
        width: 500,
        type: "donut",
        toolbar: {
          show: true
        },
      },
      labels: ["Team A", "Team B", "Team C", "Team D", "Team E"],
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 600
            },
            legend: {
              position: "bottom"
            }
          }
        }
      ]
    };

    //----------------------------------------------------


    this.chartOptionsPerspectiva = {
      series: [
        {
          name: "Categoria",
          data: []

        },
        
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
        categories: []
      }
    };

  }

  ngOnInit(): void {

this.getreportes();
  }


  mostrargraficos(){

  }

  getreportes(){

    this.glpiservice.getIncidentesPorDia().subscribe(resp => {
      console.log('Datos:', resp);

      if (resp.error == "Ok") {
        resp.data.forEach(obj => {
          this.labels1.push(obj.fecha);
          this.data1.push(obj.contador);
          
        });

        console.log('ESTOS SON LOS LABELS:  ',this.labels1);
        console.log('ESTOS SON LOS datos1:  ',this.data1)
this.chartOptions.series=[{name:'Tickets', data:this.data1}]
this.chartOptions.xaxis= {
  labels: {
    show: true,
    rotate: -45,
    rotateAlways: true,
    minHeight: 100,
    maxHeight: 180,
  },
  categories: this.labels1,
  title: {
    text: "Fechas"
  },
 
  tickPlacement: 'on'
}

      }else {

          console.log("Mostar mensaje de error")
        }
      }, err => {
        console.log('error:   ' + err);
      });

      //---------------------------------------------
      this.glpiservice.getTicketsProcesos().subscribe(resp => {
        console.log('Datos:', resp);
  
        if (resp.error == "Ok") {
           resp.data.forEach(obj => {
            this.labels2.push(obj.categoria+' : '+obj.contador);
            this.data2.push(obj.contador);
            
          }); 
  
          console.log('ESTOS SON LOS LABELS222:  ',this.labels2);
          console.log('ESTOS SON LOS datos22:  ',this.data2) 
  this.chartOptions2.series=this.data2
  this.chartOptions2.labels=this.labels2;












  this.chartOptionsPerspectiva = {
    series: [
      {
        name: "Categoria",
        data: this.data2

      },
      
    ],
    chart: {
      type: "bar",
      height: 500
    },
    plotOptions: {
      bar: {
        horizontal: true,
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
      categories: this.labels2
    }
  };














  
        }else {
  
            console.log("Mostar mensaje de error")
          }
        }, err => {
          console.log('error:   ' + err);
        });
      


      //---------------------

      this.glpiservice.getTicketsEstados().subscribe(resp => {
        console.log('Datos3333:', resp);
  
        if (resp.error == "Ok") {
           resp.data.forEach(obj => {
            this.labels3.push(obj.estado +' : '+obj.contador);
            this.data3.push(obj.contador);
            
          }); 
  
          console.log('ESTOS SON LOS LABEL333:  ',this.labels2);
          console.log('ESTOS SON LOS datos3333:  ',this.data2) 
  this.chartOptions3.series=this.data3
  this.chartOptions3.labels=this.labels3;
  
        }else {
  
            console.log("Mostar mensaje de error")
          }
        }, err => {
          console.log('error:   ' + err);
        });
        
        //-----------------------------------------------------

        this.glpiservice.getTiempoRes().subscribe(resp => {
          console.log('44444:', resp);
    
          if (resp.error == "Ok") {
             resp.data.forEach(obj => {
              this.labels4.push(obj.dia +'  : '+obj.contador);
              this.data4.push(obj.contador);
              
            }); 
    
            console.log('ESTOS SON LOS LABEL333:  ',this.labels4);
            console.log('ESTOS SON LOS datos3333:  ',this.data4) 
    this.chartOptions4.series=this.data4
    this.chartOptions4.labels=this.labels4;
    
          }else {
    
              console.log("Mostar mensaje de error")
            }
          }, err => {
            console.log('error:   ' + err);
          });

//--------------------------------------          

  }

}
