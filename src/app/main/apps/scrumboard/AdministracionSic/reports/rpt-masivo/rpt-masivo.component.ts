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
  selector: 'app-rpt-masivo',
  templateUrl: './rpt-masivo.component.html',
  styleUrls: ['./rpt-masivo.component.scss'],
  providers: [
    { provide: MAT_DATE_FORMATS, useValue: MY_DATE_FORMATS }
  ]
})

export class RptMasivoComponent implements OnInit {


  columnsToDisplayS: string[];

  displayedColumns: string[] = ['idUsuario', 'nombre', 'atrsUser', 'cargos'];
  dataSource: MatTableDataSource<any>;
  
  currentUser: any;
  listSelectedUsuarios: any;
  listSelectedCargos: any;
  request: any;
  existsData: Boolean = false;
  
  listUsuarios: any[];
  listUsuariosResp: any[];
  listCargos: any [];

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
    private dateAdapter: DateAdapter<Date>) { 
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
     /* startDate: new FormControl({ value: new Date(), disabled: true }, Validators.required),
      endDate: new FormControl({ value: new Date(), disabled: true }, Validators.required),*/
      cargoForm: ['',],
      usuarioForm: ['',],
    });
  }

  initList(){
    this.getUsuarios();
    this.getCargos();
  }

  getUsuarios() {
    this.loading = true;
    this.listUsuarios = [];
    this.listSelectedUsuarios = [];
    this.blocked = true;
    this.service.listUsuariosCargo()
      .pipe(first())
      .subscribe(
        data => {
          //console.log("USUARIOS: ", data.data);
          this.listUsuarios = data.data;
          for(let item of this.listUsuarios){
            item["filtro"]=item.id_usuario + ' ' + item.nombre;
          }
          console.log("USUARIOS: ", this.listUsuarios);
          this.loading = false;
          this.blocked = false;
        },
        error => {
          this.listUsuarios = [];
          this.blocked = false;
          this.loading = false;
          console.log("ERROOOOOOORRRRRRR: " + error);
        });
  }

  getCargos() {
    this.blocked = true;
    this.listCargos = [];
    this.listSelectedCargos = [];
    this.service.listCargos()
      .pipe(first())
      .subscribe(data => {
          this.listCargos = data.data;
          this.blocked = false;
      },
      error => {
        this.listCargos = [];
        this.blocked = false;
        console.log("ERROOOOOOORRRRRRR: " + error);
      });
  }

  getlist(finicial, ffinal) {
    this.riskService.getlistComplainsConsultar(finicial, ffinal)
      .pipe(first())
      .subscribe(resp => {
        //console.log('Datos:', resp);
        if (resp.responseCode = 'Ok') {
          this.dataSource = resp.jsonArray;
          this.paginator._intl.itemsPerPageLabel = 'Items por página';
        }
      }, err => {
        console.log('error:   ' + err);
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
      //this.getlist(dateInicial, dateFinal);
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
      //this.getlist(dateInicial, dateFinal);
    }

  }

  applyFilter(filterValue: string) {
    filterValue = filterValue.trim(); // Remove whitespace
    filterValue = filterValue.toLowerCase(); // Datasource defaults to lowercase matches
    this.dataSource.filter = filterValue;
  }

  myfilter(itemLabel, filterValue) {
    //Filter for firstname or name
    //return true or false
    var haveId = itemLabel.id_usuario.contains(filterValue);
    var haveName = itemLabel.nombre.contains(filterValue);
    return (haveId || haveName);
  }

  MyFilter(item) {
    //Filter for firstname or name
    //return true or false
    console.log(item);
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
   
    if (this.ingresoForm.valid ) {
      console.log('Valido');
      
      var lista_usuarios = "";
      for (let user of this.listSelectedUsuarios){
        lista_usuarios = lista_usuarios + user.id_usuario + ","
      }
      
      this.request = {
        fechaIni: this.datePipe.transform("1900-01-01 00:00:00", "yyyy-MM-dd HH:mm:ss"),
        fechaFin: this.datePipe.transform(new Date(), "yyyy-MM-dd HH:mm:ss"),
        usuario: lista_usuarios,
        idAplicacion: 'GDC',
      }

      console.log('Datos filtro:', this.request);
      this.service.getReporteIndividual(this.request)
        .pipe(first())
        .subscribe(resp => {
          console.log('Datos:', resp);
          if (resp.responseCode = 'Ok') {
            this.listUsuariosResp = resp.data
            this.dataSource = new MatTableDataSource(this.listUsuariosResp);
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

    var lista_usuarios = "";
    for (let user of this.listSelectedUsuarios){
      lista_usuarios = lista_usuarios + "'" + user.id_usuario + "',";
    }
    lista_usuarios = lista_usuarios.substring(0,lista_usuarios.length-1);

    this.request = {
      fechaIni: this.datePipe.transform("1900-01-01 00:00:00", "yyyy-MM-dd HH:mm:ss"),
      fechaFin: this.datePipe.transform(new Date(), "yyyy-MM-dd HH:mm:ss"),
      usuario: lista_usuarios,
      idAplicacion: 'GDC',
    }

    console.log('Datos filtro:', this.request);
    this.blocked = true;
    this.loading = true;
    this.service.getReporteIndividualAsig(this.request).subscribe(resp => {
      //console.log(resp);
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

    var lista_usuarios = "";
    for (let user of this.listSelectedUsuarios){
      lista_usuarios = lista_usuarios + "'" + user.id_usuario + "',";
    }
    lista_usuarios = lista_usuarios.substring(0,lista_usuarios.length-1);

    this.request = {
      fechaIni: this.datePipe.transform("1900-01-01 00:00:00", "yyyy-MM-dd HH:mm:ss"),
      fechaFin: this.datePipe.transform(new Date(), "yyyy-MM-dd HH:mm:ss"),
      usuario: lista_usuarios,
      idAplicacion: 'GDC',
    }

    console.log('Datos filtro:', this.request);
    this.blocked = true;
    this.loading = true;
    this.service.getReporteIndividualAsigExcel(this.request).subscribe(resp => {
      //console.log(resp);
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
      this.blocked = false;
      this.loading = false;
    }, err => {
       console.log('Error al generar reporte: ' + err);
       this.blocked = false;
       this.loading = false;
    });
  }



  isDataSource(): boolean {
    if (typeof this.dataSource != 'undefined' && this.dataSource) {
      return false;
    }
    return true;
  }

  

}


