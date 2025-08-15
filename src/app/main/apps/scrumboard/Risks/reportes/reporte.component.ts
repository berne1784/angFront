import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, Validators, FormBuilder, FormControl } from '@angular/forms';
import { Subject } from 'rxjs';
import { RiskService } from '../../../_services/risk.service';
import Swal from "sweetalert2";
import { SelectionModel } from '@angular/cdk/collections';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { MatPaginator } from '@angular/material/paginator';
import { DatePipe } from '@angular/common';
import { MatDatepickerInputEvent } from '@angular/material/datepicker';
import { MAT_DATE_FORMATS } from '@angular/material/core';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { SicService } from 'src/app/_services/sic.service';
//yyyy-MM-dd HH:mm:ss
import { DateAdapter } from '@angular/material/core';
import { first } from 'rxjs/operators';

export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}

export const MY_DATE_FORMATS = {
  parse: {
    dateInput: 'DD/MM/YYYY',
  },
  display: {
    dateInput: 'DD/MM/YYYY',
    monthYearLabel: 'MMMM YYYY',
    dateA11yLabel: 'LL',
    monthYearA11yLabel: 'MMMM YYYY'
  },
};

var ELEMENT_DATA: PeriodicElement[] = [
  { position: 1, name: 'Hydrogen', weight: 1.0079, symbol: 'H' },
  { position: 2, name: 'Helium', weight: 4.0026, symbol: 'He' },
  { position: 3, name: 'Lithium', weight: 6.941, symbol: 'Li' },
  { position: 4, name: 'Beryllium', weight: 9.0122, symbol: 'Be' },
  { position: 5, name: 'Boron', weight: 10.811, symbol: 'B' },
  { position: 6, name: 'Carbon', weight: 12.0107, symbol: 'C' },
  { position: 7, name: 'Nitrogen', weight: 14.0067, symbol: 'N' },
  { position: 8, name: 'Oxygen', weight: 15.9994, symbol: 'O' },
  { position: 9, name: 'Fluorine', weight: 18.9984, symbol: 'F' },
  { position: 10, name: 'Neon', weight: 20.1797, symbol: 'Ne' },
];

@Component({
  selector: 'app-reporte',
  templateUrl: './reporte.component.html',
  styleUrls: ['./reporte.component.scss'],
  providers: [
    { provide: MAT_DATE_FORMATS, useValue: MY_DATE_FORMATS }
  ]
})
export class ReporteComponent implements OnInit {
  
  selection = new SelectionModel<PeriodicElement>(true, []);
  user: any;
  listrie: any[];
  public pageSize = 10;
  public currentPage = 0;
  public totalSize = 0;
  @ViewChild(MatPaginator) paginator: MatPaginator;
      
  
  fields = [{ id: 'causa1', label: '', value: '' }, { id: 'causa2', label: '', value: '' }, { id: 'causa3', label: '', value: '' }];
  fieldscon = [{ id: 'consec1', label: '', value: '' }, { id: 'consec2', label: '', value: '' }, { id: 'consec3', label: '', value: '' }];
  formdynamico = new FormGroup({});

  columnsToDisplayS: string[];

  displayedColumns: string[] = ['idUsuario', 'nombre', 'atrsUser', 'cargos'];
  dataSource: MatTableDataSource<any>;
  //displayedColumns: string[] = ['Id', 'Secuencia', 'Evento', 'Estado', 'Riesgo', 'edit'];
  //dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);

  currentUser: any;

  ingresoForm: FormGroup;
  request: any;
  existsData: Boolean = false;

  dateIC: Date;
  dateFC: Date;

  blocked: boolean;
  loading: boolean;

  listProcesos: any [];
  
  procesoSelected: any;

  listEstados: any [];
  estadoSelected: any;

  constructor(
    private datePipe: DatePipe,
    private _formBuilder: FormBuilder, 
    public riskService: RiskService,
    public router:Router,
    public risk: RiskService,
    private dateAdapter: DateAdapter<Date>,
    private authenticationService: AuthenticationService,
    public SicService: SicService,
  ) { 
    this.dateAdapter.setLocale('es-ES'); //dd/MM/yyyy
  }

  ngOnInit(): void {
    var data = JSON.parse(localStorage.getItem('currentStoreUser'));

    this.user = data.detailUsers[0].username
    //this.user='etene'
    this.initForms();
    this.initList();
  }

  initList(){
    this.getRiskProcesos();
    this.getRiskEstados();
  }

  initForms(){
    var fechaActual = new Date();
    var fechaInicio = new Date(fechaActual.getFullYear(),fechaActual.getMonth(),1);
    this.ingresoForm = this._formBuilder.group({
      startDate: new FormControl({ value: fechaInicio, disabled: true }, Validators.required),
      endDate: new FormControl({ value: fechaActual, disabled: true }, Validators.required),
      procesoForm: ['',],
      estadoForm: ['',],
    });
  }

  getRiskProcesos() {
    this.riskService.getRiskProceso().subscribe(resp => {
      console.log('respppppppp', resp)
      if (resp.responseCode == 'Ok') {
        this.listProcesos = resp.jsonArray
        console.log('ESTA ES LA LISTA DE SERVICIOS', this.listProcesos)
      } else {

      }
    }, err => {
      this.listProcesos = [];
      console.log('error:   ' + err);
    })
  }

  getRiskEstados() {
    this.riskService.getRiskEstados().subscribe(resp => {
      console.log('respppppppp', resp)
      if (resp.responseCode == 'Ok') {
        this.listEstados = resp.jsonArray
        console.log('ESTA ES LA LISTA DE ESTADOS', this.listProcesos)
      } else {

      }
    }, err => {
      this.listEstados = [];
      console.log('error:   ' + err);
    })
  }

  applyFilter(filterValue: string) {
    filterValue = filterValue.trim(); // Remove whitespace
    filterValue = filterValue.toLowerCase(); // Datasource defaults to lowercase matches
    this.dataSource.filter = filterValue;
  }

  changeConsulta(e) {

    console.log('Cambio consulta:, ', e);
   
      /*if (this.ingresoForm.get('agenciaForm')) this.ingresoForm.controls['agenciaForm'].disable();
      this.ingresoForm.removeControl('agenciaForm'); 
      this.agenciaSelected = "";       */
    

    if (this.ingresoForm.valid ) {
      console.log('Valido');
      this.request = {
        fechaIni: this.datePipe.transform(this.ingresoForm.get('startDate').value, "yyyy-MM-dd HH:mm:ss"),
        fechaFin: this.datePipe.transform(this.ingresoForm.get('endDate').value, "yyyy-MM-dd HH:mm:ss"),
        //agencia: this.agenciaSelected,        
        estado: this.ingresoForm.get('estadoForm').value,
      }
      console.log('Datos filtro:', this.request);
      /*this.service.getReporteConsolidado(this.request)
        .pipe(first())
        .subscribe(resp => {
          console.log('Datos:', resp);
          if (resp.responseCode = 'Ok') {
            this.listUsuarios = resp.data
            this.dataSource = new MatTableDataSource(this.listUsuarios);
            if(this.listUsuarios){
              if(this.listUsuarios.length>0){
                this.existsData = true;
              }else{
                this.existsData = false;
              }
            }else{
              this.existsData = false;
            }
            this.paginator._intl.itemsPerPageLabel = 'Items por página';
            this.dataSource.paginator = this.paginator;
          }
        }, err => {
          console.log('error:   ' + err);
        });*/

    } else {
      console.log('Invalido');
      return;
    }
  }

  onClearProceso(event: any) {
    this.procesoSelected = "";
    event.stopPropagation();
  }

  onClearEstado(event: any) {
    this.estadoSelected = "";
    event.stopPropagation();
  }

  descargarreporte(){

    var fechaIni= this.datePipe.transform(this.ingresoForm.get('startDate').value, "yyyy-MM-dd HH:mm:ss");
    var fechaFin= this.datePipe.transform(this.ingresoForm.get('endDate').value, "yyyy-MM-dd HH:mm:ss");
    var proceso = this.procesoSelected;
    var estado = this.estadoSelected;
        
    var where = "  trc.FECHA_RIESGO between TO_TIMESTAMP('" + fechaIni + "','yyyy-mm-dd HH24:MI:SS') and TO_TIMESTAMP('" + fechaFin + "','yyyy-mm-dd HH24:MI:SS')";
    if(estado){
      if (estado=="null"){
        where = where + " and trc.ID_ESTADO is null ";
      }else{
        where = where + " and trc.ID_ESTADO = '" + estado + "' ";
      }
    }
    if (proceso){
      if (proceso=="null"){
        where = where + " and trc.proceso_principal is null ";
      }else{
        where = where + " and trc.proceso_principal = '" + proceso + "' ";
      }
    }
    console.log('Datos filtro:', where);

    var resquest = {"where":where};

    this.risk.getreportFilter(resquest).pipe(first()).subscribe(resp => {
        console.log('Datos:', resp.response);
        //window.open(resp.response, '_blank');
        var curUser = this.authenticationService.currentUserValue;
        this.SicService.getResponseFile(resp.response,curUser.token).pipe(first()).subscribe(respFile => {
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
        console.log('Error al generar reporte: ' + err);
        //console.log('error:   ' + err);
      })
  }

  descargarreportemapa(){

    this.risk.getreportmapa().pipe(first()).subscribe(resp => {
        //console.log('Datos:', resp.response);
    
        window.open(resp.response, '_blank');
    
      }, err => {
    
        //console.log('error:   ' + err);
    
      })
  } 

}
