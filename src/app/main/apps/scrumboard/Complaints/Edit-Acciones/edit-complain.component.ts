import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormControl } from '@angular/forms';

import { RiskService } from '../../../_services/risk.service';
import Swal from "sweetalert2";
import { SelectionModel } from '@angular/cdk/collections';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { DiaComplainComponent } from '../dia-complain/dia-complain.component';
import { ToolsComponent } from '../../../tools/tools.component';
import { Console } from 'console';

export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}

export interface DialogData {
  animal: string;
  name: string;
}

var ELEMENT_DATA: PeriodicElement[] = [

];
var ELEMENT_DATA2: PeriodicElement[] = [

];
var ELEMENT_DATA3: PeriodicElement[] = [

];
var ELEMENT_DATA4: PeriodicElement[] = [

];
var ELEMENT_DATA5: PeriodicElement[] = [

];
var ELEMENT_DATA6: PeriodicElement[] = [

];

@Component({
  selector: 'app-edit-complain',
  templateUrl: './edit-complain.component.html',
  styleUrls: ['./edit-complain.component.scss']
})
export class EditComplainComponent implements OnInit {
  elements: any = [];
  elements2: any = [];

  panelOpenState = false;
  headElements = ['Actividad', 'Responsable', 'Método Verificación', 'Fecha'];
  headElements2 = ['Id', 'Causa'];
  public pageSize = 10;
  public currentPage = 0;
  public totalSize = 0;
  /*   @ViewChild(MatPaginator) paginator: MatPaginator;
    @ViewChild(MatPaginator) paginator2: MatPaginator;
  
    @ViewChild(MatPaginator) paginator3: MatPaginator;
  
    @ViewChild(MatPaginator) paginator4: MatPaginator;
  
    @ViewChild(MatPaginator) paginator6: MatPaginator; */
  @ViewChild(MatPaginator) paginator: MatPaginator;

  animal: string;
  name: string;

  displayedColumns: string[] = [/*'Id', */'Responsable', 'Tipo', 'Riesgo', 'Evento', 'edit', 'check'];
  dataSource6 = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA6);

  selection = new SelectionModel<PeriodicElement>(true, []);

  maxImages: any = [1];
  imgList: any = [];
  fileToUpload: File = null;
  uploading: boolean = false;
  user: any;
  listrie: any[];
  listRespuestasQuejaStr: any;
  isLinear = true;

  horizontalStepperStep6: FormGroup;
  stepControl2: FormGroup;

  listrie6: any;
  img1: any;
  indice: any;
  data: any;
  dataUsuarioSession: any;
  queja: any = {};

  tipoTrxQuejaSelected: String;
  listtipoqueja: any;

  tipoConceptoSelected: string;
  DescConceptoSelected: string;
  listConceptos: any;
  listconceptodet: any;

  muestraValoresDev: boolean = false;
  muestraDescConcepto: boolean = true;
  //user_tiene_firma_electronica: boolean = false;
  es_responsable_principal: boolean = false;
  dev_valores: string;

  listSiNO: any[] = [
    { val: 'S', des: 'Si' },
    { val: 'N', des: 'No' },
  ];

  constructor(private _formBuilder: FormBuilder,
    public riskService: RiskService,
    public router: Router,
    public dialog: MatDialog,
    public MatDialog: MatDialog,
    public tools: ToolsComponent) { }

  ngOnInit(): void {
    this.data = JSON.parse(localStorage.getItem('complain3'));
    this.dataUsuarioSession = JSON.parse(localStorage.getItem('currentStoreUser'));
    console.log("Data Inicial", this.dataUsuarioSession);

    this.fillselects();

    this.horizontalStepperStep6 = this._formBuilder.group({
      basicfile: [''],
    });

    this.stepControl2 = this._formBuilder.group({
      fcTipoTrx: ['', Validators.required],
      concepto: ['', Validators.required],
      EstDetConcepto: ['', Validators.required],
      montoRestituido: [0],
      interesRestituido: [0],
      totalRestituido: { disabled: true, value: 0 },
      dev_valores: ['', Validators.required],
    });

    this.riskService.getQuejasRespuestas().subscribe(resp => {
      //console.log('Datos Respuesta Queja:', resp);
      if (resp.responseCode == 'Ok') this.listRespuestasQuejaStr = JSON.stringify(resp.json.data);
    }, err => {
    })

    this.riskService.getTipoTransaccionQueja().subscribe(resp => {
      console.log('Datos TipoTransaccionQueja:',resp);
      if (resp.responseCode == 'Ok') this.listtipoqueja = resp.jsonArray;
    }, err => {
      console.log('error:   ' + err);
    });

    this.riskService.getConceptoQueja().subscribe(resp => {
      console.log('Datos ConceptoQueja:',resp);
      if (resp.responseCode == 'Ok') this.listConceptos = resp.jsonArray;
    }, err => {
      console.log('error:   ' + err);
    });
  }

  getDescConceptoQueja(element) {
    this.riskService.getDescConceptoQueja(element.value).subscribe(resp => {
      console.log('Datos DescConceptoQueja:' + resp);
      if (resp.responseCode == 'Ok') {
        this.listconceptodet = resp.jsonArray;
        this.stepControl2.addControl('EstDetConcepto', new FormControl('', Validators.required));
        this.muestraDescConcepto = true;
      }
      else {
        this.listconceptodet = [];
        this.stepControl2.removeControl('EstDetConcepto');
        this.muestraDescConcepto = false;
      }
    }, err => {
      console.log('error:   ' + err);
    });
  }

  changeDevolucionValores(element) {
    console.log("Entra dev", this.dev_valores);
    if (this.dev_valores=="S") {
      this.stepControl2.addControl('montoRestituido', new FormControl(0, Validators.required));
      this.stepControl2.addControl('interesRestituido', new FormControl(0, Validators.required));
      this.muestraValoresDev = true;
    }
    else {
      this.stepControl2.removeControl('identificacion');
      this.stepControl2.removeControl('interesRestituido');
      this.muestraValoresDev = false;
    }
  }

  getTotaldev() {
    var monto = this.stepControl2.get('montoRestituido').value;
    var interes = this.stepControl2.get('interesRestituido').value;
    var result = (monto * 1) + (interes * 1);
    this.stepControl2.get('totalRestituido').setValue(result);
  }

  fillselects() {
    this.riskService.getQuejasCodigo(this.data.id_queja_cabecera).subscribe(resp => {
      if (resp.responseCode == "Ok") {
        this.queja = resp.json.data[0];
        this.elements = resp.json.accion;
        this.elements2 = resp.json.causa;

        this.elements.forEach(e => {
          if (e.tipo == "Principal" && e.puede_editar == "S") {
            this.es_responsable_principal = true;
            return;
          }
        });

        if (this.es_responsable_principal) {
          this.tools.msjAlert("warning", "Usted puede cargar los entregables de las actividades secundarias en caso de que los responsables de estas no llegaran a cargar los entregables");
          /*this.riskService.getFirmaElectUsuario(this.dataUsuarioSession.detailUsers[0].username).subscribe(resp => {
            if (resp.responseCode == 'Ok') {
              if (resp.json.tiene_firma == "SI")
                this.user_tiene_firma_electronica = true;
            }
            else this.tools.msjAlert("warning", "Para grabar el cumplimiento de acciones debe tener una firma electronica registrada en el sistema");
          }, err => {
            console.log('error:   ' + err);
          });*/
        };

        if (!this.es_responsable_principal) {
          this.stepControl2.removeControl('dev_valores');
        }

        this.getlistestado6(this.data.id_queja_cabecera);
      }
      else {
        this.tools.msjAlert('error', resp.responseMessage);
      }
    }, err => {

      //console.log('error:   ' + err);

    })
  }

  refrescar() {
    //console.log('ENTRA A REFRESCAR Y STE ES EL ID');
    //this.ngOnInit();
  }

  abrirDialog(e): void {
    var id = this.data.id_queja_cabecera;
    //console.log('este es el id................................', e.id_accion);
    localStorage.setItem('id_queja_cabecera', id);
    localStorage.setItem('id_accion', e.id_accion);
    localStorage.setItem('respQuejas', this.listRespuestasQuejaStr);
    localStorage.setItem('nombre', this.queja.nombres);
    localStorage.setItem('celular', this.data.celular);
    localStorage.setItem('correo', this.data.email);
    localStorage.setItem('accion', JSON.stringify(e));

    //Valida si es la ultima acción
    /*var numAcc = this.dataSource6.data.length;
    var contAcc = 0;
    for (let item of this.dataSource6.data){
      if(item["solucion"]){
        contAcc++;
      }
    }
    var ultima_accion = false;
    if(contAcc===numAcc-1){
      ultima_accion = true;
    }

    if(e.solucion){
      ultima_accion = false;
    }*/
    /* Validación eliminada para cumplir el requerimiento formal de xmolina 01/2023 */
    var ultima_accion = false;

    const dialogRef = this.dialog.open(DiaComplainComponent, {
      width: '500px',
      data: { id_queja_cabecera: this.data.id_queja_cabecera, id_Accion: e.id_accion, identificacion: this.queja.identificacion, id_proceso: this.queja.id_proceso, codigo_sucursal_asg: this.queja.codigo_sucursal_asg, ultima: ultima_accion }
    });

    dialogRef.afterClosed().subscribe(result => {
      //console.log('The dialog was closed>>>>>>>>>>>>>>>>>>');
      this.getlistestado6(this.data.id_queja_cabecera);
      this.animal = result;
    });
  }

  getlistestado6(id) {
    this.riskService.getQuejasCodigo(id).subscribe(resp => {
      if (resp.responseCode = "Ok") {
        var list_tmp = [];
        resp.json.accion.forEach(element => {
          if (element.puede_editar === "S" || this.es_responsable_principal) {
            list_tmp.push(element);
          }
        });
        ELEMENT_DATA6 = list_tmp;

        this.dataSource6 = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA6);
        this.dataSource6.paginator = this.paginator;
        this.paginator._intl.itemsPerPageLabel = 'Items por página';
      }
    }, err => {
    })
  }

  guardar() {
    try {
      /*if (!this.user_tiene_firma_electronica) {
        this.tools.msjAlert('warning', "Usted no posee una firma electronica registrada en el SIC");
        return;
      }*/

      /** Valida que se hayan terminado todas las acciones ingresadas a excepcion del responsable principal*/
      var numAcc = this.dataSource6.data.length;
      var contAcc = 0;
      for (let item of this.dataSource6.data) {
        if (item["solucion"]) contAcc++;
      }
      var ultima_accion = (contAcc == numAcc) ? true : false;

      if (ultima_accion) {
        if (this.stepControl2.invalid) {
          console.log('FORM2 INCORRECTO, falta ingresar información');
          for (const key in this.stepControl2.controls) this.stepControl2.controls[key].markAsTouched();
          this.tools.msjAlert("error", "Falta ingresar datos");
          return;
        }

        if (this.muestraValoresDev) {
          var valRestituir = this.stepControl2.get('totalRestituido').value;
          if (valRestituir * 1 == 0) {
            this.tools.msjAlert("error", "No se ha ingresado el valor a restituir");
            return;
          }

          var val_trx_tmp = this.stepControl2.get('montoRestituido').value * 1;
          var val_interes_tmp = this.stepControl2.get('interesRestituido').value * 1;

          if (val_interes_tmp > 0 && val_trx_tmp == 0) {
            this.tools.msjAlert("error", "El valor de monto debe ser mayor a cero");
            return;
          }
        }

        /* Datos para guardar */
        var dataSend = {
          id_queja_cabecera: this.data.id_queja_cabecera,
          tipo_trx: this.tipoTrxQuejaSelected,
          id_concepto: this.tipoConceptoSelected != '0' ? this.tipoConceptoSelected : '',
          id_concepto_detalle: this.tipoConceptoSelected != '0' ? this.DescConceptoSelected : '',
          val_trx: this.muestraValoresDev ? this.stepControl2.get('montoRestituido').value : 0,
          val_interes: this.muestraValoresDev ? this.stepControl2.get('interesRestituido').value : 0,
          nom_usuario: this.dataUsuarioSession.detailUsers[0]["fullName"]
        }

        console.log('Datos a guardar: ', dataSend);
        this.riskService.guardarCumplimiento(dataSend).subscribe(resp => {
          if (resp.responseCode == 'Ok') {
            this.tools.msjAlert('ok', 'Cumplimiento de acciones grabado con éxito');
            this.router.navigate(['boards/8/cumplimiento']);
          }
          else {
            this.tools.msjAlert('error', resp.responseMessage);
          }
        });
      }
      else {
        this.tools.msjAlert('error', 'No se ha grabado todas las acciones de cumplimiento.');
      }
    }
    catch {
      this.tools.msjAlert('error', 'No se ha grabado el registro');
    }
  }

  applyFilter6(filterValue: string) {
    filterValue = filterValue.trim(); // Remove whitespace
    filterValue = filterValue.toLowerCase(); // Datasource defaults to lowercase matches
    this.dataSource6.filter = filterValue;
  }

  cerrar() {
    this.router.navigate(['boards/8/cumplimiento']);
  }
}


