import { Component, OnInit,ViewChild } from '@angular/core';
import { Validators, FormGroup, FormBuilder, FormControl } from '@angular/forms';
import { Subject } from 'rxjs';
import { RiskService } from '../../../_services/risk.service';
import { repeat } from 'lodash';
import Swal from "sweetalert2";
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { MatTableDataSource } from '@angular/material/table';
import { SelectionModel } from '@angular/cdk/collections';
import { Router } from '@angular/router';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { DataBalanceService } from 'src/app/main/apps/scrumboard/databalance/Services/dataBalance.service';
export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}
var ELEMENT_DATA: PeriodicElement[] = [];
var ELEMENT_DATA_A: PeriodicElement[] = [];
var ELEMENT_DATA_Aud: PeriodicElement[] = [];

@Component({
  selector: 'app-add-cau-acc-aud',
  templateUrl: './add-cau-acc-aud.component.html',
  styleUrls: ['./add-cau-acc-aud.component.scss']
})

export class AddCauAccAudComponent implements OnInit {

  displayedColumns: string[] = ['id', 'causa'];
  displayedColumnsA: string[] = ['id', 'fecha_ejecucion', 'actividad', 'tipo', 'responsable', 'medio_verificacion'];
  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
  dataSourceA = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA_A);
  dataSourceAud = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA_Aud);
  selection = new SelectionModel<PeriodicElement>(true, []);
  form: FormGroup;
  horizontalStepperStep1: FormGroup;
  horizontalStepperStep2: FormGroup;
  horizontalStepperStep3: FormGroup;
  horizontalStepperStep4: FormGroup;
  isLinear = true;
  private _unsubscribeAll: Subject<any>;
  tiporiesgos: any[];
  partesint: any[];
  factores: any[];
  tiporiesgoop: any[];
  tiporiesgoopdet: any[];
  listaactividades: any[];
  datafromlocal: any;
  listact: any[];
  dataEnvio: {};
  dataEnvioMail: {};

  public pageSize = 10;
  public currentPage = 0;
  public totalSize = 0;
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatPaginator) paginatorA: MatPaginator;

  imgList: any = [];
  img1: any;
  fileToUpload: File = null;
  uploading: boolean;
  nombreimg: any;
  id_culminar: string;
  atiempo: any = null;
  listproceso: any;
  agencia: boolean;
  bloquearboton: boolean = false;
  selectedproceso2: string;
  dataguardar: any;
  data: any;

  isdata: boolean = false;

  constructor(private _formBuilder: FormBuilder, public dataService: DataBalanceService, public dataservice: DataBalanceService, public router: Router) { }

  ngOnInit(): void {

    const dataLocal = localStorage.getItem('detalleCauAcc_Req');
    this.data = JSON.parse(dataLocal);

    console.log('INGRESAAAAAAAAAAAAAAAAAAAAAAAAAA', this.data);

    this.isdata = this.data.estatus;

    this.id_culminar = this.data.name;
    this.horizontalStepperStep1 = this._formBuilder.group({

    });

    this.horizontalStepperStep2 = this._formBuilder.group({

    });
    this.getlist();
  }

  getlist() {
    this.dataEnvio = {
      id_requerimiento: this.data.id
    }
    this.dataService.getCausaAccionRequerimiento(this.dataEnvio).subscribe(resp => {
      console.log('Datos:', resp.data);
      if (resp.data != null) {

        

        if (resp.data.causas != null && resp.data.causas.length > 0) {

          this.listact = resp.data.causas;
          ELEMENT_DATA = this.listact;
          this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
          this.dataSource.paginator = this.paginator;
          this.paginator._intl.itemsPerPageLabel = 'Items por página';
        } else {
          ELEMENT_DATA = [];
          this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
          this.dataSource.paginator = this.paginator;
          this.paginator._intl.itemsPerPageLabel = 'Items por página';
        }

        if (resp.data.acciones != null && resp.data.acciones.length > 0) {
          ELEMENT_DATA_A = resp.data.acciones;
          this.dataSourceA = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA_A);
          this.dataSourceA.paginator = this.paginatorA;
          this.paginatorA._intl.itemsPerPageLabel = 'Items por página';
        } else {
          ELEMENT_DATA_A = [];
          this.dataSourceA = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA_A);
          this.dataSourceA.paginator = this.paginatorA;
          this.paginatorA._intl.itemsPerPageLabel = 'Items por página';
        }

       /* if (resp.data.datosAud != null && resp.data.datosAud.length > 0) {
          ELEMENT_DATA_Aud = resp.data.datosAud;
          this.dataSourceA = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA_Aud);
          this.dataSourceA.paginator = this.paginatorA;
          this.paginatorA._intl.itemsPerPageLabel = 'Items por página';
        } else {
          ELEMENT_DATA_Aud = resp.data.datosAud;
          this.dataSourceA = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA_Aud);
          this.dataSourceA.paginator = this.paginatorA;
          this.paginatorA._intl.itemsPerPageLabel = 'Items por página';
        }*/

      } else {
        ELEMENT_DATA = [];
        this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
        this.dataSource.paginator = this.paginator;
        this.paginator._intl.itemsPerPageLabel = 'Items por página';

        ELEMENT_DATA_A = [];
        this.dataSourceA = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA_A);
        this.dataSourceA.paginator = this.paginatorA;
        this.paginatorA._intl.itemsPerPageLabel = 'Items por página';
      }
    }, err => {
      console.log('error:   ' + err);
    });
  }

  enviarMail() {
    console.log('GUARDADOOOOOOOOOOOOOOOO');
    this.dataEnvioMail = {
      id: this.data.id,
      id_tipo: this.data.id_tipo,
      descripcion: this.data.descripcion,
      id_fuente: this.data.id_fuente
    }
    console.log('entra a guardar Actividades Causas')
    this.bloquearboton = true;
    this.dataService.sendMailAuditoria(this.dataEnvioMail).subscribe(resp => {

      if (resp.error == 'Ok') {
        Swal.fire({
          icon: 'success',
          title: 'BUEN TRABAJO',
          text: resp.mensaje,
          timer: 4000,
          onOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer)
            toast.addEventListener('mouseleave', Swal.resumeTimer)
            var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
            zippi.play();
          }

          //footer: '<a href>Why do I have this issue?</a>'
        });

        //this.enviar(this.queja.identificacion);
        this.router.navigate(['boards/' + localStorage.getItem('idproceso')]);
        

      } else {
        Swal.fire({
          title: 'Error',
          text: 'Ha ocurrido un error al enviar el correo:   ',
          toast: true,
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

      this.bloquearboton = false;


    }, err => {
      Swal.fire({
        title: 'Error',
        text: 'Ha ocurrido un error al enviar el correo:   ' + err,
        toast: true,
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
      //console.log('error:   ' + err);

    })
  }

}
