import { Component, Inject, OnInit, ViewChild, ɵConsole } from '@angular/core';
import { Validators, FormGroup, FormBuilder, FormControl } from '@angular/forms';
import { Subject } from 'rxjs';
import { MatTableDataSource } from '@angular/material/table';
import { SelectionModel } from '@angular/cdk/collections';
import { Router } from '@angular/router';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { DataBalanceService } from '../Services/dataBalance.service';
import { DiaAgrEntComponent } from '../dia-agr-ent/dia-agr-ent.component';
import { DiaAprRepAceComponent } from '../dia-apr-rep-ace/dia-apr-rep-ace.component';
import { DiaAprRecReqComponent } from '../dia-apr-rec-req/dia-apr-rec-req.component';
import { DiaAprCausasComponent } from '../dia-apr-causas/dia-apr-causas.component';
export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}
var ELEMENT_DATA: PeriodicElement[] = [];
@Component({
  selector: 'app-dia-apr-req-ear',
  templateUrl: './dia-apr-req-ear.component.html',
  styleUrls: ['./dia-apr-req-ear.component.scss']
})
export class DiaAprReqEarComponent implements OnInit {

  displayedColumns: string[] = ['id', 'fentrega', 'tipo', 'descripcion','acciones', 'estado'];
  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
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
  result: any;

  public pageSize = 10;
  public currentPage = 0;
  public totalSize = 0;
  @ViewChild(MatPaginator) paginator: MatPaginator;

  imgList: any = [];
  img1: any;
  fileToUpload: File = null;
  uploading: boolean;
  nombreimg: any;
  id_culminar: string;
  atiempo: any = null;
  listproceso: any;
  agencia: boolean;
  selectedproceso2: string;
  dataguardar: any;
  respUpload: any;
  img2: any;
  constructor(private _formBuilder: FormBuilder, public dataService: DataBalanceService, public dialog: MatDialog, public dataservice: DataBalanceService, public router: Router,
    public dialogRef: MatDialogRef<DiaAprRepAceComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  ngOnInit(): void {

    this.id_culminar = this.data.name;

    console.log("Data>>>>>> ",this.data);

    this.horizontalStepperStep1 = this._formBuilder.group({
    });

    this.getlist();
  }

  getlist() {
    console.log(this.data);
    this.dataService.getCargarReqAprobacion(this.data).subscribe(resp => {
      console.log('Datos:', resp.data);
      this.listact = resp.data;
      ELEMENT_DATA = this.listact;
      this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
      this.dataSource.paginator = this.paginator;
      this.paginator._intl.itemsPerPageLabel = 'Items por página';

    }, err => {
      console.log('error:   ' + err);
    });
  }

  entregar(element){


    var data = {
      codigo: this.data.codigo,
      id_actividad_cabecera: this.data.id_actividad_cabecera,
      id_actividad_detalle: this.data.id_actividad_detalle,
      id_linea: this.data.id_linea,
      id_objetivo: this.data.id_objetivo,
      id_periodo: this.data.id_periodo,
      id_perspectiva: this.data.id_perspectiva,
      id_plan: this.data.id_plan,
      element: element
    }

    const dialogRef = this.dialog.open(DiaAprRecReqComponent, {
      width: '500px',
      data: data
    });

    dialogRef.afterClosed().subscribe(result => {
      //console.log('The dialog was closed');
      this.getlist();
      this.result = result;
    });
  }

  abrirDialog(e): void {
    
    console.log(this.data);
    //var data = e.codigo.split('.');

    const dialogRef = this.dialog.open(DiaAprCausasComponent, {
      width: '1000px',
      data: {
        id_actividad_cabecera: this.data.id_actividad_cabecera,
        id_actividad_detalle: this.data.id_actividad_detalle,
        id_perspectiva: this.data.id_perspectiva,
        id_objetivo: this.data.id_objetivo,
        id_linea: this.data.id_linea,
        id_periodo: this.data.id_periodo,
        id_plan: this.data.id_plan,
        codigo: this.data.id_perspectiva+'.'+this.data.id_objetivo+'.'+this.data.id_linea+'.'+this.data.id_actividad_cabecera,
        mostrar_rechazo : false
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
      this.result = result;
      this.getlist();
    });
  }

}
