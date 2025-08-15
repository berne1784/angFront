import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators, FormGroup } from '@angular/forms';
import Swal from "sweetalert2";
import { Router } from '@angular/router';
import { RiskService } from '../../../../_services/risk.service';
import { MatTableDataSource } from '@angular/material/table';

export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}
var ELEMENT_DATA: PeriodicElement[] = [

];

@Component({
  selector: 'app-pretra-risk-seg',
  templateUrl: './pretra-risk-seg.component.html',
  styleUrls: ['./pretra-risk-seg.component.scss']
})
export class PretraRiskSegComponent implements OnInit {

  banderaControles: boolean = false;
  banderaAcciones: boolean = true;
  banderaAnexos: boolean = false;
  panelOpenState = false;
  eventoana: any;
  horizontalStepperStep1: FormGroup;
  minimocampos: number;
  maximocampos: number;
  currentfields: number;
  currentfieldscon: number = 0;
  contador: number = 0;
  disableResponsable: boolean = false;
  esRSI: boolean;
  listaClaseAplicacionControl: any;
  idClaseAplicacionControl: any;
  claseAplicacionControlSeleccionado: any;
  descripcionClaseAplicacionControl: string = "";
  valorClaseAplicacionControl: number = 0;
  listaTipoAplicacionControl: any;
  idTipoAplicacionControl: any;
  tipoAplicacionControlSeleccionado: any;
  descripcionTipoAplicacionControl: string = "";
  valorTipoAplicacionControl: number = 0;
  listaFrecuenciaControl: any;
  idFrecuenciaControl: any;
  frecuenciaControlSeleccionado: any;
  descripcionFrecuenciaControl: string = "";
  valorFrecuenciaControl: number = 0;
  listaModalidadAplicacionControl: any;
  idModalidadAplicacionControl: any;
  modalidadAplicacionControlSeleccionado: any;
  descripcionModalidadAplicacionControl: string = "";
  valorModalidadAplicacionControl: number = 0;
  observacionControles: string = "";
  viewControles: boolean = false;
  efectivo: boolean = false;
  valorEfectivo: any;
  valorPromedioeficacia: number = 0;
  observacionMatrizObservaciones: string = "";
  listaControles: any[] = [];
  anexos: any[];
  listanexosprin: any;
  listanexosprindet: any;
  selected11: string;
  anexosdet: any;
  listAnexosSeleccionados: Array<any> = [];
  color1: string;
  resp1: string;
  resp2: string;
  resp3: string;
  respa1: string;
  respa2: string;
  respa3: string;
  fecha1: string;
  fecha2: string;
  fecha3: string;
  nivelMatrizObservacionesSeleccionado: number = 0.00;
  valorMatrizObservaciones: number = 0.00;
  colorMatrizObservaciones: string;
  banderaMitiga: boolean = true;
  mitigaSeleccionado: any;
  valorResultadoFrecuencia: number = 0.00;
  escalaFrecuenciaSeleccionado: any;
  valorResultadoSeveridad: number = 0.00;
  escalaSeveridadSeleccionado: any;
  calculoResultado: number = 0.00;
  colorResultado: string;
  resultado: any;
  listproceso: any;
  listacciones: any = [];
  listactividades: any = [];
  listcresp: any = [];
  listrespact: any = [];
  listfecha: any = [];
  listfechaini: any = [];
  listcrespapr: any = [];
  listentre: any = [];
  listobser: any = [];
  datosguardar: any;
  contadorControles: number = 0;
  origen: any;

  displayedColumns: string[] = ['idAnexo', 'anexo', 'idAnexoDet', 'anexoDet', 'eliminar'];
  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);

  matrizCalor = [
    {
      id: "1",
      min: 1,
      max: 3,
      resultado: "MUY BAJO",
      color: "#23D100",
    },
    {
      id: "2",
      min: 4,
      max: 6,
      resultado: "BAJO",
      color: "#99ff33",
    },
    {
      id: "3",
      min: 8,
      max: 10,
      resultado: "MEDIO",
      color: "#ffff00",
    },
    {
      id: "4",
      min: 12,
      max: 16,
      resultado: "ALTO",
      color: "#ff9900",
    },
    {
      id: "5",
      min: 20,
      max: 25,
      resultado: "MUY ALTO",
      color: "#ff0000",
    },
  ];

  listaMatrizObservaciones = [
    {
      id: "1",
      valor: "4",
      observacion: "Se administran con procedimientos adecuados",
      color: "#23D100",
    },
    {
      id: "2",
      valor: "3",
      observacion: "Se administran con observaciones",
      color: "#ffff00",
    },
    {
      id: "3",
      valor: "2",
      observacion: "Requiere la atencion de mandos medios",
      color: "#ff9900",
    },
    {
      id: "4",
      valor: "1",
      observacion: "Requiere atencion del Consejo de Administracion y la Gerencia General",
      color: "#ff0000",
    },
  ];

  fieldscon = [
    { id: 'accion1', label: '', value: '', id2: 'act1', id3: 'resp1', id4: 'respac1', id5: 'fecha1', id6: 'fecha_1', id7: 'resp_1', id8: 'respac_1', id9: 'entre1', id10: 'obs1' },
    { id: 'accion2', label: '', value: '', id2: 'act2', id3: 'resp2', id4: 'respac2', id5: 'fecha2', id6: 'fecha_2', id7: 'resp_2', id8: 'respac_2', id9: 'entre2', id10: 'obs2' },
    { id: 'accion3', label: '', value: '', id2: 'act3', id3: 'resp3', id4: 'respac3', id5: 'fecha3', id6: 'fecha_3', id7: 'resp_3', id8: 'respac_3', id9: 'entre3', id10: 'obs3' }];

  fields2 = [{ id: 'act1', label: 'Actividad 1', value: '' },
  { id: 'act2', label: 'Actividad 2', value: '' },
  { id: 'act3', label: 'Actividad 3', value: '' }
  ];
  fields3 = [{ id: 'resp1', label: 'Ejecución 1', value: '' },
  { id: 'resp2', label: 'Ejecución 2', value: '' },
  { id: 'resp3', label: 'Ejecución 3', value: '' }];
  fields4 = [{ id: 'respac1', label: 'Responsable Acción 1', value: '' },
  { id: 'respac2', label: 'Responsable Acción 2', value: '' },
  { id: 'respac3', label: 'Responsable Acción 3', value: '' }];
  fields5 = [{ id: 'fecha1', label: 'Fecha Cierre 1', value: '' },
  { id: 'fecha2', label: 'Fecha Cierre 2', value: '' },
  { id: 'fecha3', label: 'Fecha Cierre 3', value: '' }];
  fields6 = [{ id: 'fecha_1', label: 'Fecha Aprobacion 1', value: '' },
  { id: 'fecha_2', label: 'Fecha Aprobacion 2', value: '' },
  { id: 'fecha_3', label: 'Fecha Aprobacion 3', value: '' }];
  fields7 = [{ id: 'resp_1', label: 'Resp Aprob 1', value: '' },
  { id: 'resp_2', label: 'Resp Aprob 2', value: '' },
  { id: 'resp_3', label: 'Resp Aprob 3', value: '' }];
  fields8 = [{ id: 'respac_1', label: 'Resp Aprobacion 1', value: '' },
  { id: 'respac_2', label: 'Resp Aprobacion 2', value: '' },
  { id: 'respac_3', label: 'Resp Aprobacion 3', value: '' }];
  fields9 = [{ id: 'entre1', label: 'Entregable 1', value: '' },
  { id: 'entre2', label: 'Entregable 2', value: '' },
  { id: 'entre3', label: 'Entregable 3', value: '' }];
  fields10 = [{ id: 'obs1', label: 'Observaciones 1', value: '' },
  { id: 'obs2', label: 'Observaciones 2', value: '' },
  { id: 'obs3', label: 'Observaciones 3', value: '' }];

  constructor(private _formBuilder: FormBuilder, public riskService: RiskService, public router: Router,) { }


  ngOnInit(): void {

    this.color1 = 'white';
    const data = localStorage.getItem('pretrariskseg');
    this.origen = localStorage.getItem('origen');
    this.eventoana = JSON.parse(data);
    console.log('>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>', this.eventoana);

    this.minimocampos = 3;
    this.currentfields = 3;
    this.currentfieldscon = 3;
    this.maximocampos = 6;
    this.horizontalStepperStep1 = this._formBuilder.group({});

    this.riskService.getRiskProceso().subscribe(resp => {
      console.log('Respuesta proceso1: ', resp);
      if (resp.responseCode == 'Ok') {
        console.log('Respuesta proceso: ', resp.jsonArray);
        this.listproceso = resp.jsonArray;
      }
    }, err => {
    })

    this.fieldscon.forEach(x => {
      if (this.contador == 0) {
        this.horizontalStepperStep1.addControl(x.id2, new FormControl(x.value))
        this.horizontalStepperStep1.addControl(x.id3, new FormControl({ value: this.eventoana.id_tipo_riesgo }))
        this.horizontalStepperStep1.addControl(x.id4, new FormControl(x.value))
        this.horizontalStepperStep1.addControl(x.id5, new FormControl(x.value))
        this.horizontalStepperStep1.addControl(x.id6, new FormControl(x.value))
        this.horizontalStepperStep1.addControl(x.id7, new FormControl({ value: this.eventoana.id_tipo_riesgo }))
        this.horizontalStepperStep1.addControl(x.id8, new FormControl('SEGURIDAD INTEGRAL'))
        this.horizontalStepperStep1.addControl(x.id9, new FormControl(x.value))
        this.horizontalStepperStep1.addControl(x.id10, new FormControl(x.value))

      }
      this.horizontalStepperStep1.addControl(x.id2, new FormControl(x.value))
      this.horizontalStepperStep1.addControl(x.id3, new FormControl({ value: this.eventoana.id_tipo_riesgo }))
      this.horizontalStepperStep1.addControl(x.id5, new FormControl(x.value))
      this.horizontalStepperStep1.addControl(x.id6, new FormControl(x.value))
      this.horizontalStepperStep1.addControl(x.id7, new FormControl({ value: this.eventoana.id_tipo_riesgo }))
      this.horizontalStepperStep1.addControl(x.id8, new FormControl('SEGURIDAD INTEGRAL'))
      this.horizontalStepperStep1.addControl(x.id9, new FormControl(x.value))
      this.horizontalStepperStep1.addControl(x.id10, new FormControl(x.value))

      this.contador += 1;
    })

    this.fillfields();
  }

  siguienteValoracion() {
    /*   if(this.idfrecuenciaSeleccionado=='' || this.idseveridadSeleccionado==''){
         Swal.fire({
           icon: 'warning',
           title: 'Oops...',
           text: 'Al parecer no ha completado informacion necesaria',
           timer: 4000
         });
       }else{*/
    this.getlistaClaseAplicacionControl();
    /*          this.getlistaMitiga();
              this.calculoRiesgoResidual();*/
    this.banderaAnexos = true;
  }

  //}

  getlistaClaseAplicacionControl() {
    this.riskService.getDatosValoracionClaseAplicacionControl().subscribe(resp => {
      this.listaClaseAplicacionControl = resp.jsonArray;
    }
      , err => {
        console.log(err);
      })
  }

  siguienteControles() {
    /*    if(this.idfrecuenciaSeleccionado=='' || this.idseveridadSeleccionado==''){
          Swal.fire({
            icon: 'warning',
            title: 'Oops...',
            text: 'Al parecer no ha completado informacion necesaria',
            timer: 4000
          });
        }else{
          this.getlistaClaseAplicacionControl();
          this.getlistaMitiga();
          this.calculoRiesgoResidual();*/
    this.banderaControles = true;
    //}

  }

  agregacampo(step) {
    if (step == 3) {
      if (this.currentfields < 5) {
        this.currentfieldscon += 1;
        //console.log('entra en agregar campo', this.horizontalStepperStep3)
        this.fieldscon.push({ id: 'accion' + this.currentfieldscon, label: '', value: '', id2: 'act' + this.currentfieldscon, id3: 'resp' + this.currentfieldscon, id4: 'respac' + this.currentfieldscon, id5: 'fecha' + this.currentfieldscon, id6: 'fecha_' + this.currentfieldscon, id7: 'resp_' + this.currentfieldscon, id8: 'respac_' + this.currentfieldscon, id9: 'entre' + this.currentfieldscon, id10: 'obs' + this.currentfieldscon });
        //this.horizontalStepperStep1.addControl('accion' + this.currentfieldscon, new FormControl(''))
        this.horizontalStepperStep1.addControl('act' + this.currentfieldscon, new FormControl(''))
        this.horizontalStepperStep1.addControl('resp' + this.currentfieldscon, new FormControl({ value: this.eventoana.id_tipo_riesgo, disabled: this.disableResponsable }))
        //this.horizontalStepperStep1.addControl('respac' + this.currentfieldscon, new FormControl(''))
        this.horizontalStepperStep1.addControl('fecha' + this.currentfieldscon, new FormControl(''))
        this.horizontalStepperStep1.addControl('fecha_' + this.currentfieldscon, new FormControl(''))
        this.horizontalStepperStep1.addControl('resp_' + this.currentfieldscon, new FormControl(''))
        this.horizontalStepperStep1.addControl('respac_' + this.currentfieldscon, new FormControl('SEGURIDAD INTEGRAL'))
        this.horizontalStepperStep1.addControl('entre' + this.currentfieldscon, new FormControl(''))
        this.horizontalStepperStep1.addControl('obs' + this.currentfieldscon, new FormControl(''))
      }
    }
  }

  deletecausa(step) {
    //console.log('maoooooo'+this.currentfields)

    if (this.currentfieldscon > 1) {
      if (step == 3) {
        //console.log('ingresa a eliminar', 'consec' + this.currentfieldscon)
        this.fieldscon.splice(this.currentfieldscon - 1);

        //this.horizontalStepperStep1.removeControl('accion' + this.currentfieldscon)
        this.horizontalStepperStep1.removeControl('act' + this.currentfieldscon)
        this.horizontalStepperStep1.removeControl('resp' + this.currentfieldscon)
        //this.horizontalStepperStep1.removeControl('respac' + this.currentfieldscon)
        this.horizontalStepperStep1.removeControl('fecha' + this.currentfieldscon)
        this.horizontalStepperStep1.removeControl('fecha_' + this.currentfieldscon)
        this.horizontalStepperStep1.removeControl('resp_' + this.currentfieldscon)
        this.horizontalStepperStep1.removeControl('respac_' + this.currentfieldscon)
        this.horizontalStepperStep1.removeControl('entre' + this.currentfieldscon)
        this.horizontalStepperStep1.removeControl('obs' + this.currentfieldscon)
        this.currentfieldscon -= 1;
      }

    }
  }

  abrirControles() {
    this.idClaseAplicacionControl = '';
    this.claseAplicacionControlSeleccionado = '';
    this.descripcionClaseAplicacionControl = '';
    this.valorClaseAplicacionControl = 0;

    this.idTipoAplicacionControl = '';
    this.tipoAplicacionControlSeleccionado = '';
    this.descripcionTipoAplicacionControl = '';
    this.valorTipoAplicacionControl = 0;

    this.idFrecuenciaControl = '';
    this.frecuenciaControlSeleccionado = '';
    this.descripcionFrecuenciaControl = '';
    this.valorFrecuenciaControl = 0;

    this.idModalidadAplicacionControl = '';
    this.modalidadAplicacionControlSeleccionado = '';
    this.descripcionModalidadAplicacionControl = '';
    this.valorModalidadAplicacionControl = 0;

    this.observacionControles = '';
    this.valorPromedioeficacia = 0;
    this.observacionMatrizObservaciones = '';

    this.viewControles = true;
    this.getlistaClaseAplicacionControl();
    this.getlistaTipoAplicacionControl();
    this.getlistaFrecuenciaControl();
    this.getlistaModalidadAplicacionControl();
  }

  changeanexos(e) {
    //console.log('entra quuuuuu',e)
    this.anexos = this.listanexosprin.filter(t => t.idanexoa == e.value);
    this.riskService.getdetalleanexos(e.value).subscribe(resp => {
      this.listanexosprindet = resp.jsonArray;
      console.log('Datos:', this.listanexosprindet);
    }, err => {
      console.log('error:   ' + err);
    })
  }

  changeanexosdet(e) {
    //console.log('El resultado es:::::', this.anexos);
    this.anexosdet = this.listanexosprindet.filter(t => t.id_anexoa_detalle == e.value);
    var idx: number = this.getIndexAnexoSelec(this.anexos[0].idanexoa, this.anexosdet[0].id_anexoa_detalle);
    if (idx === -1) {
      idx = this.getIndexAnexoSelec(this.anexos[0].idanexoa, this.anexosdet[0].id_anexoa_detalle, 1);
      this.listAnexosSeleccionados.splice(idx, 0,
        {
          idAnexo: this.anexos[0].idanexoa,
          anexo: this.anexos[0].descripcion,
          idAnexoDet: this.anexosdet[0].id_anexoa_detalle,
          anexoDet: this.anexosdet[0].nombre
        }
      );
      this.dataSource = new MatTableDataSource<PeriodicElement>(this.listAnexosSeleccionados);
    }
  }

  getIndexAnexoSelec(idAnexo, idAnexoDet, order = 0) {
    var idx: number = -1;
    var numTmp: number = 0;
    if (order == 0) {
      for (let i = 0; i < this.listAnexosSeleccionados.length; ++i)
        if (this.listAnexosSeleccionados[i].idAnexo === idAnexo && this.listAnexosSeleccionados[i].idAnexoDet === idAnexoDet) idx = i;
    }
    else {
      for (let i = 0; i < this.listAnexosSeleccionados.length; ++i) {
        numTmp = +(this.listAnexosSeleccionados[i].idAnexo + this.listAnexosSeleccionados[i].idAnexoDet);
        if (numTmp <= +(idAnexo + idAnexoDet)) idx = i + 1;
      }
    }
    return idx;
  }

  fillfields() {
    //this.getRiskProceso();
    const data = localStorage.getItem('pretrariskseg');
    this.eventoana = JSON.parse(data);
    console.log('dataaaaaaaaaaaaaaaaaaaa', this.eventoana)
    this.riskService.getParamAnalisis(this.eventoana.id_riesgo_cabecera).subscribe(resp => {
      console.log('Data Ini: ', resp);
      this.listanexosprin = resp.detalleanexoa;
      this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
    }, err => {
      //console.log('error:   ' + err);
    })
  }

  deleteAnexoSel(idAnexo, idAnexoDet) {
    this.listAnexosSeleccionados.splice(this.getIndexAnexoSelec(idAnexo, idAnexoDet), 1);
    this.dataSource = new MatTableDataSource<PeriodicElement>(this.listAnexosSeleccionados);
  }

  getlistaTipoAplicacionControl() {
    this.riskService.getDatosValoracionTipoAplicacionControl().subscribe(resp => {
      this.listaTipoAplicacionControl = resp.jsonArray;
    }
      , err => {
        console.log(err);
      })
  }

  getlistaFrecuenciaControl() {
    this.riskService.getDatosValoracionFrecuenciaControl().subscribe(resp => {
      this.listaFrecuenciaControl = resp.jsonArray;
    }
      , err => {
        console.log(err);
      })
  }

  getlistaModalidadAplicacionControl() {
    this.riskService.getDatosValoracionModalidadAplicacionControl().subscribe(resp => {
      this.listaModalidadAplicacionControl = resp.jsonArray;
    }
      , err => {
        console.log(err);
      })
  }

  seleccionClaseAplicacionControl() {
    for (let x of this.listaClaseAplicacionControl) {
      if (String(x.pk_riesgo) == this.idClaseAplicacionControl) {
        this.claseAplicacionControlSeleccionado = x.clase;
        this.descripcionClaseAplicacionControl = x.condicion;
        let aux: number = parseInt(x.valoracion);
        this.valorClaseAplicacionControl = aux;
        this.valorPromedioeficacia = Math.round((this.valorClaseAplicacionControl + this.valorTipoAplicacionControl + this.valorFrecuenciaControl + this.valorModalidadAplicacionControl) / 4);
        this.seleccionMatrizObservaciones();
      }
    }
  }

  seleccionTipoAplicacionControl() {
    for (let x of this.listaTipoAplicacionControl) {
      if (String(x.pk_riesgo) == this.idTipoAplicacionControl) {
        this.tipoAplicacionControlSeleccionado = x.clase;
        this.descripcionTipoAplicacionControl = x.condicion;
        let aux: number = parseInt(x.valoracion);
        this.valorTipoAplicacionControl = aux;
        this.valorPromedioeficacia = Math.round((this.valorClaseAplicacionControl + this.valorTipoAplicacionControl + this.valorFrecuenciaControl + this.valorModalidadAplicacionControl) / 4);
        this.seleccionMatrizObservaciones();
      }
    }
  }

  seleccionFrecuenciaAplicacionControl() {
    for (let x of this.listaFrecuenciaControl) {
      if (String(x.pk_riesgo) == this.idFrecuenciaControl) {
        this.frecuenciaControlSeleccionado = x.frecuencia;
        this.descripcionFrecuenciaControl = x.condicion;
        let aux: number = parseInt(x.valoracion);
        this.valorFrecuenciaControl = aux;
        this.valorPromedioeficacia = Math.round((this.valorClaseAplicacionControl + this.valorTipoAplicacionControl + this.valorFrecuenciaControl + this.valorModalidadAplicacionControl) / 4);
        this.seleccionMatrizObservaciones();
      }
    }
  }

  seleccionMatrizObservaciones() {
    this.nivelMatrizObservacionesSeleccionado = 0;
    this.observacionMatrizObservaciones = "";
    this.valorMatrizObservaciones = 0;
    this.colorMatrizObservaciones = "";
    for (let x of this.listaMatrizObservaciones) {
      let promedio: number = parseInt(x.valor);
      this.valorMatrizObservaciones = promedio;
      if (this.valorPromedioeficacia == this.valorMatrizObservaciones) {
        let aux: number = parseFloat(x.valor);
        this.nivelMatrizObservacionesSeleccionado = aux;
        this.colorMatrizObservaciones = x.color;
        this.observacionMatrizObservaciones = x.observacion;
      }
      if (this.valorPromedioeficacia <= 2) {
        this.banderaMitiga = true;
        this.mitigaSeleccionado = "NINGUNA";
      } else {
        this.banderaMitiga = false;
      }
    }
    this.calculoRiesgoResidual();
  }

  calculoRiesgoResidual() {

    if (this.mitigaSeleccionado == 'NINGUNA') {
      this.valorResultadoFrecuencia = this.escalaFrecuenciaSeleccionado;
      this.valorResultadoSeveridad = this.escalaSeveridadSeleccionado;
      this.calculoResultado = Math.round(this.valorResultadoFrecuencia * this.valorResultadoSeveridad);
      //console.log("-------------ningun"+this.calculoResultado);

    } else if (this.mitigaSeleccionado == 'Severidad') {
      let diferencia: number = (this.valorPromedioeficacia / 5) * this.escalaSeveridadSeleccionado;
      this.valorResultadoFrecuencia = this.escalaFrecuenciaSeleccionado;
      this.valorResultadoSeveridad = this.escalaSeveridadSeleccionado - diferencia;
      this.calculoResultado = Math.round(this.valorResultadoFrecuencia * this.valorResultadoSeveridad);
      //console.log("-------------sever "+this.calculoResultado);

    } else if (this.mitigaSeleccionado == 'Frecuencia') {
      let diferencia: number = (this.valorPromedioeficacia / 5) * this.escalaFrecuenciaSeleccionado;
      this.valorResultadoFrecuencia = this.escalaFrecuenciaSeleccionado - diferencia;
      this.valorResultadoSeveridad = this.escalaSeveridadSeleccionado;
      this.calculoResultado = Math.round(this.valorResultadoFrecuencia * this.valorResultadoSeveridad);
      //console.log("-------------frec "+this.calculoResultado);
    } else {
      let diferenciaFrecuencia: number = (this.valorPromedioeficacia / 5) * this.escalaFrecuenciaSeleccionado;
      let diferenciaSeveridad: number = (this.valorPromedioeficacia / 5) * this.escalaSeveridadSeleccionado;
      this.valorResultadoSeveridad = this.escalaSeveridadSeleccionado - diferenciaSeveridad;
      this.valorResultadoFrecuencia = this.escalaFrecuenciaSeleccionado - diferenciaFrecuencia;
      this.calculoResultado = Math.round(this.valorResultadoFrecuencia * this.valorResultadoSeveridad);
      //console.log("-------------ambos"+this.calculoResultado);
    }

    if (this.calculoResultado <= 0) {
      this.calculoResultado = 1;
    }

    for (let x of this.matrizCalor) {
      if (this.calculoResultado <= x.max && this.calculoResultado >= x.min) {
        //console.log("----------------------"+x.min+" > "+this.calculoResultado+" < "+x.max);
        this.colorResultado = x.color;
        this.resultado = x.resultado;
      }
    }
  }

  seleccionModalidadAplicacionControl() {
    for (let x of this.listaModalidadAplicacionControl) {
      if (String(x.pk_riesgo) == this.idModalidadAplicacionControl) {
        this.modalidadAplicacionControlSeleccionado = x.frecuencia;
        this.descripcionModalidadAplicacionControl = x.condicion;
        let aux: number = parseInt(x.valoracion);
        this.valorModalidadAplicacionControl = aux;
        this.valorPromedioeficacia = Math.round((this.valorClaseAplicacionControl + this.valorTipoAplicacionControl + this.valorFrecuenciaControl + this.valorModalidadAplicacionControl) / 4)
        this.seleccionMatrizObservaciones();
      }
    }
  }

  cancelar() {
    this.viewControles = false;
  }

  guardar() {
    this.listacciones = []
    this.listactividades = []
    this.listcresp = []
    this.listrespact = []
    this.listfecha = []
    this.listfechaini = []
    this.listcrespapr = []
    this.listentre = []
    this.listobser = []
    var data = [];

    this.fieldscon.forEach(x => {
      this.listactividades.push(this.horizontalStepperStep1.get(x.id2).value)
      this.listcresp.push(this.horizontalStepperStep1.get(x.id3).value)
      this.listfecha.push(this.horizontalStepperStep1.get(x.id5).value)
      this.listfechaini.push(this.horizontalStepperStep1.get(x.id6).value)
      this.listcrespapr.push(this.horizontalStepperStep1.get(x.id7).value)
      this.listentre.push(this.horizontalStepperStep1.get(x.id9).value)
      this.listobser.push(this.horizontalStepperStep1.get(x.id10).value)
    });

    this.datosguardar = {
      dcabe: this.eventoana.id_riesgo_cabecera,
      estadoAnt: this.origen,
      listactividades: this.listactividades,
      listcresp: this.listcresp,
      listfecha: this.listfecha,
      listfechaini: this.listfechaini,
      listcrespapr: this.listcrespapr,
      listentre: this.listentre,
      listobser: this.listobser,
      listanexos: this.listAnexosSeleccionados,
      controles: this.listaControles,
      efectivo: this.valorEfectivo
    }
    console.log(JSON.stringify(this.datosguardar));
    if (this.horizontalStepperStep1.invalid) {
      Swal.fire({
        title: 'Error',
        text: 'Debe ingresar todos los campos:   ',
        timer: 5000,
        timerProgressBar: true,
        position: 'bottom-end',
        onOpen: (toast) => {
          toast.addEventListener('mouseenter', Swal.stopTimer)
          toast.addEventListener('mouseleave', Swal.resumeTimer)
          var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
          zippi.play();
        }
      })
    } else {
      Swal.fire({
        title: 'Finalizar',
        text: "Al guardar usted acepta el riesgo residual de este evento." + this.eventoana.valor_riesgo_residual + "¿Desea Guardar?",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Si, estoy seguro',
        cancelButtonText: 'No, cancelar'
      }).then((result) => {
        if (result.value) {
          console.log('EL FORMULARIO validooooooooooooo')
          this.riskService.almacenamientoPreTratamientoSeg(this.datosguardar).subscribe(resp => {
            if (resp.responseMessage == 'Ok') {
              localStorage.removeItem('anarisk');
              Swal.fire({
                icon: 'success',
                title: 'BUEN TRABAJO',
                text: 'Se ha guardado el tratamiento con éxito',
                timer: 5000,
                onOpen: (toast) => {
                  toast.addEventListener('mouseenter', Swal.stopTimer)
                  toast.addEventListener('mouseleave', Swal.resumeTimer)
                  var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
                  zippi.play();
                }
              });
              this.router.navigate(['boards/' + localStorage.getItem('idproceso')]);

            } else {
              Swal.fire({
                title: 'Error',
                text: 'Ha ocurrido un error al almacenar el tratamiento:   ',
                timer: 5000,
                timerProgressBar: true,
                position: 'bottom-end',
                onOpen: (toast) => {
                  toast.addEventListener('mouseenter', Swal.stopTimer)
                  toast.addEventListener('mouseleave', Swal.resumeTimer)
                  var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
                  zippi.play();
                }
              })
            }
            this.ngOnInit();

          }, err => {
            Swal.fire({
              title: 'Error',
              text: 'Ha ocurrido un error al almacenar el tratamiento:   ',
              timer: 5000,
              timerProgressBar: true,
              position: 'bottom-end',
              onOpen: (toast) => {
                toast.addEventListener('mouseenter', Swal.stopTimer)
                toast.addEventListener('mouseleave', Swal.resumeTimer)
                var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
                zippi.play();
              }
            })
          })
        }
        else {
          Swal.fire({
            title: 'OK',
            text: 'No hemos aprobado nada:   ',
            timer: 5000,
            timerProgressBar: true,
            position: 'bottom-end',
            onOpen: (toast) => {
              toast.addEventListener('mouseenter', Swal.stopTimer)
              toast.addEventListener('mouseleave', Swal.resumeTimer)
              var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
              zippi.play();
            }
          })
        }
      });
    }
  }

  guardarControles() {
    console.log("---CONTROLES-------------------" + (this.claseAplicacionControlSeleccionado == '') + (this.observacionControles == '') + (this.observacionControles.length < 5) + (this.descripcionClaseAplicacionControl == '') + (this.descripcionFrecuenciaControl == '')
      + (this.descripcionModalidadAplicacionControl == ''));
    if (this.claseAplicacionControlSeleccionado == '' || this.observacionControles == '' || this.observacionControles.length < 5 || this.descripcionClaseAplicacionControl == '' || this.descripcionFrecuenciaControl == ''
      || this.descripcionModalidadAplicacionControl == '') {
      Swal.fire({
        icon: 'warning',
        title: 'Oops...',
        text: 'Al parecer no ha completado informacion necesaria',
        timer: 4000
      });
    } else {
      this.contadorControles++;
      let control = {
        id: this.contadorControles,
        observacion_controles: this.observacionControles,
        clase_cla_apl_cont: this.claseAplicacionControlSeleccionado,
        desc_cla_apl_cont: this.descripcionClaseAplicacionControl,
        clase_tip_apl_cont: this.tipoAplicacionControlSeleccionado,
        desc_tip_apl_cont: this.descripcionTipoAplicacionControl,
        clase_fre_apl_cont: this.frecuenciaControlSeleccionado,
        desc_fre_apl_cont: this.descripcionFrecuenciaControl,
        clase_mod_apl_cont: this.modalidadAplicacionControlSeleccionado,
        desc_mod_apl_cont: this.descripcionModalidadAplicacionControl,
        cal1: this.valorClaseAplicacionControl,
        cal2: this.valorTipoAplicacionControl,
        cal3: this.valorFrecuenciaControl,
        cal4: this.valorModalidadAplicacionControl,
        eficacia_control: this.valorPromedioeficacia,
        comunicacion_observacion: this.observacionMatrizObservaciones,
      };
      this.listaControles.push(control);
      this.viewControles = false;
      this.efectivo = true;

    }
  }

  onRadioChange(event: any) {
    console.log('Opción seleccionada:', event.value);
    this.valorEfectivo = event.value;
  }
}
