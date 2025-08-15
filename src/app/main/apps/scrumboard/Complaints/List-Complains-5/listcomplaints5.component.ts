import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { RiskService } from '../../../_services/risk.service';
import Swal from "sweetalert2";
import { SelectionModel } from '@angular/cdk/collections';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { MatPaginator } from '@angular/material/paginator';
import { DatePipe } from '@angular/common';
import { MatDatepickerInputEvent } from '@angular/material/datepicker';
import { ToolsComponent } from '../../../tools/tools.component';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { SicService } from 'src/app/_services/sic.service';
import { first } from 'rxjs/operators';


//dd/MM/yyyy 
import { DateAdapter } from '@angular/material/core';


export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}

var ELEMENT_DATA: PeriodicElement[];


@Component({
  selector: 'app-listcomplaints5',
  templateUrl: './listcomplaints5.component.html',
  styleUrls: ['./listcomplaints5.component.scss'],
})

export class Listcomplaints5Component implements OnInit {

  displayedColumns: string[] = ['Id', 'Secuencia', 'id_estado', 'Evento', 'Estado', 'fechas', 't_solucion', 'edit'];
  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
  selection = new SelectionModel<PeriodicElement>(true, []);
  
  user: any;
  agenciaSelected: any;
  procesoSelected: any;
  usuarioSelected: any;
  estadoSelected: any;
  request: any;
  
  listrie: any[];
  listAgencias: any [];
  listProcesos: any [];
  listUsuarios: any [];
  listEstados: any [] = [{id:1, value: 'PENDIENTE'}, {id:2, value: 'FINALIZADO'}, /*{id:3, value: 'DEVUELTO'},*/ {id:4, value: 'TODO'}];

  public array: any;

  public pageSize = 10;
  public currentPage = 0;
  public totalSize = 0;
  ingresoForm: FormGroup;

  @ViewChild(MatPaginator) paginator: MatPaginator;
  dateIC: Date;
  dateFC: Date;


  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  constructor(private _formBuilder: FormBuilder, public riskService: RiskService, 
              private authenticationService: AuthenticationService,
              public SicService: SicService,
              public router: Router, private datePipe: DatePipe,
              public tools: ToolsComponent, private dateAdapter: DateAdapter<Date>) { 
                this.dateAdapter.setLocale('es-ES'); //dd/MM/yyyy 
            }

  //fields = [{ id: 'causa1', label: '', value: '' }, { id: 'causa2', label: '', value: '' }, { id: 'causa3', label: '', value: '' }];
  //fieldscon = [{ id: 'consec1', label: '', value: '' }, { id: 'consec2', label: '', value: '' }, { id: 'consec3', label: '', value: '' }];
  //formdynamico = new FormGroup({});

  ngOnInit(): void {
    this.ingresoForm = this._formBuilder.group({
      startDate: new FormControl({ value: new Date(), disabled: true }, Validators.required),
      endDate: new FormControl({ value: new Date(), disabled: true }, Validators.required),
      agenciaForm: ['', Validators.required],
      procesoForm: ['', Validators.required],
      estadoForm: ['', Validators.required],
    });

    var data = JSON.parse(localStorage.getItem('currentStoreUser'));
    //this.user = 'pvintimilla'
    this.user = data.detailUsers[0].username
 
    // llama al listado de las agencias/sucursales
    this.riskService.getComplainSucursales().subscribe(resp => { 
      if (resp.responseCode == 'Ok') this.listAgencias = resp.jsonArray;
    }, err => {
      console.log('error al obtener datos sucursales:   ' + err);
    });

    //llama al listado de servicios
    this.riskService.getComplainServices().subscribe(resp => {  
      if (resp.responseCode == 'Ok') {
        this.listProcesos = resp.jsonArray;     
        this.procesoSelected = 1;
        this.ingresoForm.get('procesoForm').setValue(1);    
      }
    }, err => {
      console.log('error:   ' + err);
    });

    this.ingresoForm.get('estadoForm').setValue(4);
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

  getlist(finicial, ffinal) {
    this.riskService.getlistComplainsConsultar(finicial, ffinal).subscribe(resp => {
      //console.log('Datos:', resp);
      if (resp.responseCode = 'Ok') {
        this.listrie = resp.jsonArray;
        ELEMENT_DATA = this.listrie;
        this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
        this.dataSource.paginator = this.paginator;
        this.paginator._intl.itemsPerPageLabel = 'Items por página';
      }
    }, err => {
      console.log('error:   ' + err);
    })
  }

  visualizarPDF(e) {
    //console.log('ingresa aqui')
    //console.log(e)

    this.riskService.getreportScore(e.id_queja_cabecera).pipe(first()).subscribe(resp => {
      //console.log('Datos:', resp.response);
      //window.open(resp.response, '_blank');
      var curUser = this.authenticationService.currentUserValue;
      this.SicService.getResponsePDFFile(resp.response,curUser.token).pipe(first()).subscribe(respFile => {
        console.log("Response File",resp.response);
        var filename = resp.response.substring(resp.response.lastIndexOf('/')+1);
        let file = new File([respFile], filename, {type: "application/pdf"});
        //console.log("File",file);
        let fileurl = URL.createObjectURL(file);
        //console.log("File URL",fileurl);
        window.open(fileurl,"_blank");
      });
    }, err => {

      //console.log('error:   ' + err);

    })

    //localStorage.setItem('complain5',JSON.stringify(e));
    //this.router.navigate(['boards/9/aprcomplain/']);
  }

  addEventI(type: string, event: MatDatepickerInputEvent<Date>) {
    //console.log(`${type}: ${event.value}`);
    this.dateIC = new Date(this.datePipe.transform(`${event.value}`, "MM/dd/yyyy"));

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
      var dateInicial = this.datePipe.transform(this.dateIC.setDate(this.dateIC.getDate()), "dd-MM-yyyy");
      var dateFinal = this.datePipe.transform(this.dateFC.setDate(this.dateFC.getDate()), "dd-MM-yyyy");
      this.getlist(dateInicial, dateFinal);
    }
  }

  addEventF(type: string, event: MatDatepickerInputEvent<Date>) {
    //console.log(`${type}: ${event.value}`);
    this.dateFC =  new Date(this.datePipe.transform(`${event.value}`, "MM/dd/yyyy")); //new Date(`${event.value}`);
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
      var dateInicial = this.datePipe.transform(this.dateIC.setDate(this.dateIC.getDate()), "dd-MM-yyyy");
      var dateFinal = this.datePipe.transform(this.dateFC.setDate(this.dateFC.getDate()), "dd-MM-yyyy");
      this.getlist(dateInicial, dateFinal);
    }

  }

  changeConsulta(e) {

    console.log('Cambio consulta:, ', e);
    if (this.procesoSelected && this.procesoSelected.visualiza_agencia == "1") {
      this.ingresoForm.addControl('agenciaForm', new FormControl("", Validators.required));
      this.ingresoForm.controls['agenciaForm'].enable();
    } else {
      if (this.ingresoForm.get('agenciaForm')) this.ingresoForm.controls['agenciaForm'].disable();
      this.ingresoForm.removeControl('agenciaForm'); 
      this.agenciaSelected = "";       
    }

    if (this.ingresoForm.valid ) {
      console.log('Valido');
      this.request = {
        fechaIni: this.datePipe.transform(this.ingresoForm.get('startDate').value, "dd/MM/yyyy"),
        fechaFin: this.datePipe.transform(this.ingresoForm.get('endDate').value, "dd/MM/yyyy"),
        proceso: this.ingresoForm.get('procesoForm').value.id_servicio,
        agencia: this.agenciaSelected,        
        estado: this.ingresoForm.get('estadoForm').value,
      }
      console.log('Datos filtro:', this.request);
      this.riskService.getQuejasReporteFiltro(this.request).pipe(first()).subscribe(resp => {
        console.log('Datos:', resp);
        if (resp.responseCode = 'Ok') {
          this.listrie = resp.jsonArray;
          ELEMENT_DATA = this.listrie;
          this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
          this.dataSource.paginator = this.paginator;
          this.paginator._intl.itemsPerPageLabel = 'Items por página';
        }
      }, err => {
        console.log('error:   ' + err);
      })

    } else {
      console.log('Invalido');
      return;
    }
  }

  // Cambio para generar reporte de contrato
  generarReporte() {
    if (!this.ingresoForm.valid){
      this.tools.msjAlert('error', 'Aun no se ha seleccionado todos filtros para generar el reporte');
      return;
    }

    this.request = {
      fechaIni: this.datePipe.transform(this.ingresoForm.get('startDate').value, "dd/MM/yyyy"),
      fechaFin: this.datePipe.transform(this.ingresoForm.get('endDate').value, "dd/MM/yyyy"),
      proceso: this.ingresoForm.get('procesoForm').value.id_servicio,
      agencia: this.agenciaSelected,        
      estado: this.ingresoForm.get('estadoForm').value,
    }

    console.log('Datos filtro:', this.request);
    this.riskService.getRepQuejasExcel(this.request).pipe(first()).subscribe(resp => {
      console.log(resp);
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
    });
  }
}
