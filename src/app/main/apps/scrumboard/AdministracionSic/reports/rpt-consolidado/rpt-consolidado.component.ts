import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { RiskService } from '../../../../_services/risk.service';
import { AdminSicService } from '../../../AdministracionSic/services/admin-sic.service';
import { MatPaginator } from '@angular/material/paginator';
import { DatePipe } from '@angular/common';
import { MatDatepickerInputEvent } from '@angular/material/datepicker';
import { MAT_DATE_FORMATS } from '@angular/material/core';
//yyyy-MM-dd HH:mm:ss
import { DateAdapter } from '@angular/material/core';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { SicService } from 'src/app/_services/sic.service';
import { ToolsComponent } from '../../../../tools/tools.component';
import { first } from 'rxjs/operators';
import Swal from "sweetalert2";
import { MatTableDataSource } from '@angular/material/table';
import { DomSanitizer } from '@angular/platform-browser';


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

@Component({
  selector: 'app-rpt-consolidado',
  templateUrl: './rpt-consolidado.component.html',
  styleUrls: ['./rpt-consolidado.component.scss'],
  providers: [
    { provide: MAT_DATE_FORMATS, useValue: MY_DATE_FORMATS }
  ]
})

export class RptConsolidadoComponent implements OnInit {

  columnsToDisplayS: string[];

  displayedColumns: string[] = ['idUsuario', 'nombre', 'atrsUser', 'cargos'];
  dataSource: MatTableDataSource<any>;
  
  currentUser: any;
  agenciaSelected: any;
  estadoSelected: any;
  request: any;
  existsData: Boolean = false;
  
  listUsuarios: any[];
  listAgencias: any [];
  listEstados: any [] = [{id:'N', value: 'ACTIVADO'}, {id:'S', value: 'ELIMINADO'}, {id:'I', value: 'INHABILITADO'}];

  public array: any;

  public pageSize = 10;
  public currentPage = 0;
  public totalSize = 0;
  ingresoForm: FormGroup;

  @ViewChild(MatPaginator) paginator: MatPaginator;
  dateIC: Date;
  dateFC: Date;

  blocked: boolean;
  loading: boolean;


  constructor(private _formBuilder: FormBuilder, 
    private datePipe: DatePipe,
    public tools: ToolsComponent, 
    private authenticationService: AuthenticationService,
    public SicService: SicService,
    public service: AdminSicService,
    public riskService: RiskService,
    private dateAdapter: DateAdapter<Date>,
    private sanitizer: DomSanitizer
    ) { 
    this.dateAdapter.setLocale('es-ES'); //dd/MM/yyyy 
  }

  ngOnInit(): void {
    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
    this.listUsuarios = [];
    this.initForms();
    this.initList();
  }

  initForms(){
    this.ingresoForm = this._formBuilder.group({
      startDate: new FormControl({ value: new Date(), disabled: true }, Validators.required),
      endDate: new FormControl({ value: new Date(), disabled: true }, Validators.required),
      agenciaForm: ['',],
      estadoForm: ['',],
    });
  }

  initList(){
    this.getAgencias();
  }


  getAgencias(){
    this.blocked = true;
    this.listAgencias = [];

    // llama al listado de las agencias/sucursales
    this.riskService.getComplainSucursales()
      .pipe(first())
      .subscribe(
          resp => { 
            if (resp.responseCode == 'Ok') 
              this.listAgencias = resp.jsonArray;
              this.blocked = false;
          }, 
          err => {
            this.listAgencias = [];
            this.blocked = false;
            console.log('error al obtener datos sucursales:   ' + err);
          });
  }

  addEventI(type: string, event: MatDatepickerInputEvent<Date>) {
    //console.log(`${type}: ${event.value}`);
    this.dateIC = new Date(this.datePipe.transform(`${event.value}`, "yyyy-MM-dd HH:mm:ss"));

    //console.log('MAOOOOOOOOOOOOOOOOOOOOOOOOOOOO');
    console.info(this.dateIC);

    if (this.dateFC < this.dateIC) {
      Swal.fire({
        icon: 'warning',
        title: 'Advertencia',
        text: 'La Fecha Final debe ser mayor o igual a la Fecha Inicial',
        timer: 4000,
        onOpen: (toast) => {
          toast.addEventListener('mouseenter', Swal.stopTimer)
          toast.addEventListener('mouseleave', Swal.resumeTimer)
          var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
          zippi.play();
        }

        //footer: '<a href>Why do I have this issue?</a>'
      });
      return;
    } else {
      var dateInicial = this.datePipe.transform(this.dateIC.setDate(this.dateIC.getDate()), "yyyy-MM-dd HH:mm:ss");
      var dateFinal = this.datePipe.transform(this.dateFC.setDate(this.dateFC.getDate()), "yyyy-MM-dd HH:mm:ss");
    }
  }

  addEventF(type: string, event: MatDatepickerInputEvent<Date>) {
    //console.log(`${type}: ${event.value}`);
    this.dateFC =  new Date(this.datePipe.transform(`${event.value}`, "yyyy-MM-dd HH:mm:ss")); //new Date(`${event.value}`);
    if (this.dateFC < this.dateIC) {
      Swal.fire({
        icon: 'warning',
        title: 'Advertencia',
        text: 'La Fecha Final debe ser mayor o igual a la Fecha Inicial',
        timer: 4000,
        onOpen: (toast) => {
          toast.addEventListener('mouseenter', Swal.stopTimer)
          toast.addEventListener('mouseleave', Swal.resumeTimer)
          var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
          zippi.play();
        }

        //footer: '<a href>Why do I have this issue?</a>'
      });
      return;
    } else {
      var dateInicial = this.datePipe.transform(this.dateIC.setDate(this.dateIC.getDate()), "yyyy-MM-dd HH:mm:ss");
      var dateFinal = this.datePipe.transform(this.dateFC.setDate(this.dateFC.getDate()), "yyyy-MM-dd HH:mm:ss");
    }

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
        idAplicacion: 'SIC',
        agencia: this.agenciaSelected, 
        estado: this.estadoSelected?this.estadoSelected:'N',
      }
      console.log('Datos filtro:', this.request);
      this.service.getReporteConsolidado(this.request)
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
        });

    } else {
      console.log('Invalido');
      return;
    }
  }

  // Cambio para generar reporte de contrato
  generarReportePDF() {
    if (!this.ingresoForm.valid){
      this.tools.msjAlert('error', 'Aun no se ha seleccionado todos filtros para generar el reporte');
      return;
    }

    this.request = {
      fechaIni: this.datePipe.transform(this.ingresoForm.get('startDate').value, "yyyy-MM-dd HH:mm:ss"),
      fechaFin: this.datePipe.transform(this.ingresoForm.get('endDate').value, "yyyy-MM-dd HH:mm:ss"),
      idAplicacion: 'SIC',
      agencia: this.agenciaSelected,        
      estado: this.estadoSelected?this.estadoSelected:'N',
    }

    console.log('Datos filtro:', this.request);
    this.blocked = true;
    this.loading = true;
    this.service.getReporteConsolidadoAsig(this.request).subscribe(resp => {
      //console.log(resp);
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
      
      this.blocked = false;
      this.loading = false;
    }, err => {
       console.log('Error al generar reporte: ' + err);
       this.blocked = false;
       this.loading = false;
    });
  }


  // Cambio para generar reporte de contrato
  generarReporteExcel() {
    if (!this.ingresoForm.valid){
      this.tools.msjAlert('error', 'Aun no se ha seleccionado todos filtros para generar el reporte');
      return;
    }

    this.request = {
      fechaIni: this.datePipe.transform(this.ingresoForm.get('startDate').value, "yyyy-MM-dd HH:mm:ss"),
      fechaFin: this.datePipe.transform(this.ingresoForm.get('endDate').value, "yyyy-MM-dd HH:mm:ss"),
      idAplicacion: 'SIC',
      agencia: this.agenciaSelected,        
      estado: this.estadoSelected?this.estadoSelected:'N',
    }

    console.log('Datos filtro:', this.request);
    this.blocked = true;
    this.loading = true;
    this.service.getReporteConsolidadoAsigExcel(this.request).subscribe(resp => {
      //console.log(resp);
      //window.open(resp.data);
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
      this.blocked = false;
      this.loading = false;
    }, err => {
       console.log('Error al generar reporte: ' + err);
       this.blocked = false;
       this.loading = false;
    });
  }

  onClearAgencia(event: any) {
    this.agenciaSelected = "";
    event.stopPropagation();
    this.changeConsulta(event);
  }

  onClearEstado(event: any) {
    this.estadoSelected = "";
    event.stopPropagation();
    this.changeConsulta(event);
  }

  isDataSource(): boolean {
    if (typeof this.dataSource != 'undefined' && this.dataSource) {
      return false;
    }
    return true;
  }

  

}
