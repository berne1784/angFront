import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import { RiskService } from '../../../_services/risk.service';
import Swal from "sweetalert2";
import { SelectionModel } from '@angular/cdk/collections';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { MatPaginator } from '@angular/material/paginator';
import { environment } from 'src/environments/environment';
import { first } from 'rxjs/operators';
export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}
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
  selector: 'app-listRiskTra',
  templateUrl: './listRiskTra.component.html',
  styleUrls: ['./listRiskTra.component.scss']
})
export class ListRiskTraComponent implements OnInit {
  displayedColumns: string[] = ['Id', 'Secuencia', 'Evento', 'Estado', 'Riesgo', 'edit'];
  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
  selection = new SelectionModel<PeriodicElement>(true, []);
  user: any;
  listrie: any[];
  correoprincipal: any;
  public pageSize = 10;
  public currentPage = 0;
  public totalSize = 0;

  datamail: { asunto: string; bodymail: string; from_mail: string; to_mail: any; imagen_encabezado: string; titulo: string; nombreempresa: string; paginaweb: string; emailcon: string; adjunto: string; };

  @ViewChild(MatPaginator) paginator: MatPaginator;


  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }


  constructor(private _formBuilder: FormBuilder, public riskService: RiskService, public router: Router) { }
  fields = [{ id: 'causa1', label: '', value: '' }, { id: 'causa2', label: '', value: '' }, { id: 'causa3', label: '', value: '' }];
  fieldscon = [{ id: 'consec1', label: '', value: '' }, { id: 'consec2', label: '', value: '' }, { id: 'consec3', label: '', value: '' }];
  formdynamico = new FormGroup({});

  ngOnInit(): void {
    var data = JSON.parse(localStorage.getItem('currentStoreUser'));
    this.user = data.detailUsers[0].username
    //this.user='etene'
    this.getlist(this.user);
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

  getlist(user) {

    this.riskService.getAllRiesgoEstadoUser(user).subscribe(resp => {
      console.log('Datos>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>:', resp);
      this.listrie = resp.jsonArray
      console.log('LISTAD E RIESGOS:', this.listrie);
      ELEMENT_DATA = this.listrie;
      this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
      this.dataSource.paginator = this.paginator;
      this.paginator._intl.itemsPerPageLabel = 'Items por página';
    }, err => {

      //console.log('error:   ' + err);

    })
  }

  editarRiesgo(e) {
    //console.log('ingresa aqui')
    //console.log(e)
    //console.log('MAOOOOOOO' + JSON.stringify(e))

    localStorage.setItem('trarisk', JSON.stringify(e));
    this.router.navigate(['boards/5/trarisk/']);
  }

  applyFilter(filterValue: string) {
    filterValue = filterValue.trim(); // Remove whitespace
    filterValue = filterValue.toLowerCase(); // Datasource defaults to lowercase matches
    this.dataSource.filter = filterValue;
  }

  rechazarRiesgo(e) {
    var id = e.id_riesgo;
    var estado = 'REC';


    Swal.fire({
      title: 'Finalizar',
      text: "¿Esta seguro de RECHAZAR el riesgo?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Si, estoy seguro',
      cancelButtonText: 'No, cancelar'
    }).then((result) => {
      if (result.value) {
        this.riskService.cambioestado(id, estado).subscribe(resp => {
          console.log('cambioestado:', resp);
          if (resp.responseMessage == "Ok") {
            this.msjPantalla('ok', 'Registro Grabado');
            if (environment.production) this.enviarMail(e);
            this.ngOnInit();
          }
          else {
            this.msjPantalla('error', 'Error al grabar el registro');
          }
        }, err => {

        })
      }
    })
  }


  enviarMail(riesgo) {
    var proceso = '';

    if (riesgo.es_riesgo_sdi == "1") proceso = 'RSI';
    else if (riesgo.es_riesgo_sdi == "2" || riesgo.es_riesgo_sdi == "3") proceso = 'CUM';
    else proceso = 'RIE';

    this.datamail = {
      asunto: 'NOTIFICACION DE RECHAZO DE RIESGO',
      bodymail: 'Se ha rechazado el riesgo con ID: ' + riesgo.id_riesgo +
        '<br>Evento: ' + riesgo.evento,
      from_mail: '',
      to_mail: '',//this.correoprincipal,
      imagen_encabezado: '',
      titulo: 'SIC: Riesgo',
      nombreempresa: '',
      paginaweb: '',
      emailcon: '',
      adjunto: ''
    };

    
    this.riskService.getMailProcesos(proceso, 0).pipe(first()).subscribe(resp => {
      if (resp.responseCode == 'Ok') {
        this.correoprincipal = resp.json.correos;
        this.datamail.to_mail = this.correoprincipal;

        //console.log('Correo: ', this.datamail);
        //this.datamail.to_mail = 'jsolano@crea.fin.ec';
        if (!this.datamail.to_mail) return;
        
        this.riskService.sendmail(this.datamail).pipe(first()).subscribe(resp => {
          //console.log('Correctro:', resp);
          if (resp.responseMessage == 'Ok')
            this.msjPantalla('ok', 'Se ha notificado con éxito. Notificado a: ' + this.datamail.to_mail);
          else
            this.msjPantalla('error', 'No se pudo enviar el correo de rechazo del riesgo')
        }, err => {
          //console.log('error:   ' + err);
        })
      } else {
        this.msjPantalla('error', 'No se pudo enviar el correo de rechazo del riesgo');
      }
    }, err => {
      //console.log('error:   ' + err);
    });

    
  }

  msjPantalla(tipo = 'ok', msj) {
    Swal.fire({
      icon: tipo == "ok" ? 'success' : 'error',
      title: tipo == "ok" ? 'BUEN TRABAJO' : 'Error',
      text: msj,
      timer: 3000,
      onOpen: (toast) => {
        toast.addEventListener('mouseenter', Swal.stopTimer)
        toast.addEventListener('mouseleave', Swal.resumeTimer)
        var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
        zippi.play();
      }
      //footer: '<a href>Why do I have this issue?</a>'
    });
  }
}
