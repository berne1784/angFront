import { Component, OnInit, ViewChild } from '@angular/core';
import Swal from 'sweetalert2';
import { RiskService } from '../../../../_services/risk.service';
import { Router } from '@angular/router';
import { MatPaginator } from '@angular/material/paginator';
import { MessageService } from 'primeng/api';
import { FormGroup, Validators, FormBuilder, FormControl } from '@angular/forms';
import { environment } from '../../../../../../../environments/environment';
import * as moment from 'moment';
import { addDays } from '@fullcalendar/angular';

@Component({
  selector: 'app-ana-val-risk-int',
  templateUrl: './ana-val-risk-int.component.html',
  styleUrls: ['./ana-val-risk-int.component.scss']
})
export class AnaValRiskIntComponent implements OnInit {
  blocked: boolean;//datos guardados al momento de validar un riesgo

  listrie: any[];
  data: any;
  @ViewChild(MatPaginator) paginator: MatPaginator

  datamail: any;
  viewDialog: boolean = false;
  viewAnalisis: boolean = false;
  viewValoracion: boolean = false;
  viewControles: boolean = false;
  viewTratamiento: boolean = false;
  form1: FormGroup;
  currentUser: any;

  viewDialogCopy: boolean = false;
  form2: FormGroup;


  listaDetalleRiesgoAnalizado: any;

  //////variables para formulario/////
  descripcionRiesgo: any;
  observacionDocumentacion: any;
  observacionLegislacion: any;
  observacionCapacidad: any;

  listaSubprocesos: any;
  idSubProcesoSeleccionado: any;
  subProcesoSeleccionado: any;
  procesoSeleccionado: any;
  tipoProcesoSeleccionado: any;
  lineaProcesoSeleccionado: any;
  responsableProcesoSeleccionado: any;

  //peticionClasificacion: any;
  listaClasificacicon1: any;
  nivel1Seleccionado: any;
  listaClasificacicon2: any;
  nivel2Seleccionado: any;
  banderanivel2: boolean = true;
  listaClasificacicon3: any;
  nivel3Seleccionado: any;
  banderanivel3: boolean = true;

  factorRiesgoSeleccionado: any;
  listaFactorRiesgo: any;

  currentfields: number;
  currentfieldscon: number;

  listaConsecuencias: any;
  listaCausas: any;

  listaAfectaciones: any;
  afectacionesSeleccionado: any;

  banderaDeriva: boolean;

  tipoRiesgoLegalSeleccionado: any;
  listaTipoRiesgoLegal: any;
  banderaRiesgoDocumentacion: boolean;
  banderaRiesgoLegislacion: boolean;
  banderaRiesgoCapacidad: boolean;

  /*fieldsCau = [{ id: 'causa1', label: '', value: '' }];
  fieldsCons = [{ id: 'consec1', label: '', value: '' }];
  fieldsObjetivos = [{ id: 'obj1', label: '', value: ''}];*/

  fieldsCau = [];
  fieldsCons = [];
  fieldsObjetivos = [];

  currentfieldsObjetivos: number;
  banderaObjetivos: boolean;
  objetivoSeleccionado: any;
  listaObjetivos: any;
  listaGuardarObjetivos: any;
  //banderaObjetivos:any;
  listaPartesInteresadas: any;
  parteAfectadaSeleccionado: any;

  datosGuardar: any;
  datosSeleccionadosCabecera: any;

  evento: any;
  descTipRiesgo: any;
  esRiesgo: any;
  estado: any;
  idTipoRiesgo: any;
  id_riesgo_cabecera: any;
  observacion: any;
  es_riesgo_sdi: any;
  user: any;

  //////analisis
  listaFrecuencia: any;
  colorFrecuencia: string;
  idfrecuenciaSeleccionado: any;
  escalaFrecuenciaSeleccionado: any;
  nivelFrecuenciaSeleccionado: any;
  listaSeveridad: any;
  idseveridadSeleccionado: any;
  colorSeveridad: string;
  escalaSeveridadSeleccionado: any;
  nivelSeveridadSeleccionado: any;
  observacionAnalisis: any;
  maxFrecuenciaSeleccionado: number = 0.00;
  maxSeveridadSeleccionado: number = 0.00;


  ///valoracion
  //calculoValorInherente:any;
  calculoValorInherente: number = 0.00;
  minimo: any;
  maximo: any;
  listaMatriz: any;
  idMatrizSeleccionado: any;
  colorMatriz: string;
  escalaMatrizSeleccionado: any;
  nivelMatrizSeleccionado: any;
  //valorPatrimonioTecnico:number=0.00;
  valorPatrimonioTecnico: any;

  //controles
  selectRadio: number = 0;
  aceptaSeleccionado: string;
  banderaAcepta: boolean;
  acepta = [
    { val: 0, des: 'Si' },
    { val: 1, des: 'No' },
  ];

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

  banderaClaseAplicacionControl: boolean = false;
  valorPromedioeficacia: number = 0;
  observacionControles: string = "";

  listaMatrizObservaciones: any;
  idMatrizObservacionesControl: any;
  nivelMatrizObservacionesSeleccionado: number = 0.00;
  observacionMatrizObservaciones: string = "";
  valorMatrizObservaciones: number = 0.00;
  colorMatrizObservaciones: string;

  listaMitiga: any;
  idMitiga: any;
  mitigaSeleccionado: any;
  banderaMitiga: boolean = true;


  imgList: any = [];
  fileToUpload: File = null;
  img1: any;
  uploading: boolean;
  rangeDates: Date[];

  listaResponsable: any;
  idResponsableSeleccionado: any;
  accionResponsableSeleccionado: any;

  listaTratamiento: any;
  idTratamientoSeleccionado: any;
  descripcionTratamientoSeleccionado: any;
  observacionTratemiento: any;

  valorResultadoFrecuencia: number = 0.00;
  valorResultadoSeveridad: number = 0.00;
  colorResultado: string;
  calculoResultado: number = 0.00;
  resultado: any;

  banderaRequierePlan: boolean;
  idDetalleIdentificacion: any;

  minFecha: Date = new Date();
  fechaInicio: any;
  fechaInicioAux: any;
  fechaFinal: any;

  banderafecha: boolean = false;

  valorFrecuencia: number = 0;
  valorFrecuenciaAux: number = 0;
  valorSeveridad: number = 0;

  emailResponsableSeleccionado: any;
  codigoListarRiesgos: any;

  constructor(public riskService: RiskService, public router: Router, private messageService: MessageService, private _formBuilder: FormBuilder,) { }

  async ngOnInit(): Promise<void> {
    //this.initForms();
    this.codigoListarRiesgos = '';
    this.data = JSON.parse(localStorage.getItem('currentStoreUser'));
    let cargo = await this.getCargo(this.data.detailUsers[0].username);
    //console.log(this.data);
    //if (this.data.detailUsers[0].cargo == 'ANALISTA DE RIESGOS INTEGRALES' || this.data.detailUsers[0].cargo == 'ANALISTA DE RIESGOS') {
    if (cargo == 'ANARI' || cargo == 'ANRIG' || cargo == 'ASRIG') {
      //if(this.data.detailUsers[0].cargo=='ANALISTA DE DESARROLLO' ){
      this.codigoListarRiesgos = 'RIE';
      //    } else if (this.data.detailUsers[0].cargo == 'ANALISTA DE CUMPLIMIENTO' || this.data.detailUsers[0].cargo == 'ASISTENTE DE CUMPLIMIENTO') {
    } else if (cargo == 'ANCUM' || cargo == 'ASICU') {
      //}else if(this.data.detailUsers[0].cargo=='ANALISTA DE DESARROLLO' ){
      this.codigoListarRiesgos = 'CUM';
    }
    this.getlistaAnalizados("NO", this.codigoListarRiesgos);
    //this.banderaDeriva = false;
    this.data = JSON.parse(localStorage.getItem('currentStoreUser'));
  }

  abrirFormulario(riesgo: any) {
    //SETEO  DE VARIABLES DE CABECERA AL MOMENTO DE GUARDAR
    this.evento = riesgo.evento_riesgo;
    this.descTipRiesgo = riesgo.desc_tipo_riesgo;
    this.esRiesgo = "0";
    this.user = riesgo.usuario;
    this.es_riesgo_sdi = this.es_riesgo_sdi;
    this.idTipoRiesgo = riesgo.id_tipo_riesgo;
    this.id_riesgo_cabecera = riesgo.id_riesgo_cabecera;
    this.observacion = "";

    //this.banderaDeriva=false;
    this.listaCausas = [];
    this.listaConsecuencias = [];
    this.listaObjetivos = [];
    this.fieldsCau = [];
    this.fieldsCons = [];
    this.fieldsObjetivos = [];
    this.colorFrecuencia = 'white';
    this.colorSeveridad = 'white';
    this.idfrecuenciaSeleccionado = '';
    this.escalaFrecuenciaSeleccionado = '';
    this.nivelFrecuenciaSeleccionado = '';
    this.idseveridadSeleccionado = '';
    this.escalaSeveridadSeleccionado = '';
    this.nivelSeveridadSeleccionado = '';
    this.observacionAnalisis = '';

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

    this.idResponsableSeleccionado = "";
    this.accionResponsableSeleccionado = "";

    this.idTratamientoSeleccionado = "";
    this.descripcionTratamientoSeleccionado = "";

    this.img1 = "";
    this.observacionControles = '';
    this.observacionTratemiento = '';
    this.getDetalleAnalizado(riesgo.id_riesgo_cabecera, "NO");
    this.viewDialog = true;

    //// REINICIO DE VALORES PARA RESUMEN
    this.observacionDocumentacion = '';
    this.observacionCapacidad = '';
    this.observacionLegislacion = '';
    this.selectRadio = 0;

    this.factorRiesgoSeleccionado = '',
      this.descripcionRiesgo = '';

    this.afectacionesSeleccionado = '';
    this.objetivoSeleccionado = '';
    this.parteAfectadaSeleccionado = '';

    this.idSubProcesoSeleccionado = '';
    this.subProcesoSeleccionado = '';
    this.procesoSeleccionado = '';
    this.tipoProcesoSeleccionado = '';
    this.lineaProcesoSeleccionado = '';
    this.responsableProcesoSeleccionado = '';
    this.nivel1Seleccionado = '';
    this.nivel2Seleccionado = '';
    this.nivel3Seleccionado = '';

    this.fechaFinal = null;
    this.fechaInicioAux = null;
    this.fechaInicio = null;
    this.banderafecha = false;
    this.valorFrecuencia = 0;
    this.valorSeveridad = 0;
    this.idMitiga = '';

    this.emailResponsableSeleccionado = '';
  }


  iniciar() {
    let acumuladorCausas: number = 0;
    for (let x of this.listaCausas) {
      acumuladorCausas += 1;
      this.fieldsCau.push({ id: 'causa' + acumuladorCausas, label: 'objnueva', value: x.causa });
    }
    let acumuladorConsecuencias: number = 0;
    for (let x of this.listaConsecuencias) {
      acumuladorConsecuencias += 1;
      this.fieldsCons.push({ id: 'consec' + acumuladorConsecuencias, label: 'consecnueva', value: x.consecuencia });
    }
    let acumuladorObjetivos: number = 0;
    for (let x of this.listaObjetivos) {
      acumuladorObjetivos += 1;
      this.fieldsObjetivos.push({ id: 'obj' + acumuladorObjetivos, label: 'obj', value: x.objetivo });
    }
  }

  public checkError = (controlName: string, errorName: string) => {
    return this.form1.controls[controlName].hasError(errorName);
  }

  onSearchChange(searchValue: string): void {
    //console.log(searchValue);
  }

  guardar() {
    if ((this.banderaRequierePlan == true && this.descripcionTratamientoSeleccionado == '') || (this.banderaRequierePlan == true && this.observacionTratemiento == '') || (this.banderaRequierePlan == true && this.observacionTratemiento.length < 5)
      || (this.banderaRequierePlan == true && this.img1 == '') || (this.banderaRequierePlan == true && this.accionResponsableSeleccionado == '') || (this.banderaRequierePlan == true && this.fechaInicio == null) || (this.banderaRequierePlan == true && this.fechaFinal == null)) {
      Swal.fire({
        icon: 'warning',
        title: 'Oops...',
        text: 'Al parecer no ha completado informacion necesaria',
        timer: 4000
      });
    } else {

      let fInicio: any;
      let fFin: any;
      if (this.banderaRequierePlan == true) {
        this.estado = "TRATAMIENTO";
        fInicio = (moment(this.fechaInicio)).format('DD-MM-YYYY');
        fFin = (moment(this.fechaFinal)).format('DD-MM-YYYY');
      } else {
        this.estado = "FINALIZADO";
        fInicio = (moment(new Date())).format('DD-MM-YYYY');
        fFin = (moment(new Date())).format('DD-MM-YYYY');
        this.descripcionTratamientoSeleccionado = '';
        this.observacionTratemiento = '';
        this.img1 = '';
        this.accionResponsableSeleccionado = '';
        this.idDetalleIdentificacion = '';
      }

      let acepta: string = this.banderaAcepta ? "SI" : "NO";
      let requiere: string = this.banderaRequierePlan ? "SI" : "NO";

      this.datosGuardar = {
        evento: this.evento,
        descTipRiesgo: this.descTipRiesgo,
        esRiesgo: this.esRiesgo,
        user: this.user,
        es_riesgo_sdi: this.es_riesgo_sdi,
        estado: this.estado,
        idTipoRiesgo: this.idTipoRiesgo,
        id_riesgo_cabecera: this.id_riesgo_cabecera,
        valor_frecuencia: this.valorResultadoFrecuencia,
        nivel_frecuencia: this.nivelFrecuenciaSeleccionado,
        escala_frecuencia: this.escalaFrecuenciaSeleccionado,
        color_frecuencia: this.colorFrecuencia,
        valor_severidad: this.valorResultadoSeveridad,
        nivel_severidad: this.nivelSeveridadSeleccionado,
        escala_severidad: this.escalaSeveridadSeleccionado,
        color_severidad: this.colorSeveridad,
        observacion_analisis: this.observacionAnalisis,
        perdida_estimada_cal: this.calculoValorInherente,
        nivel_riesgo_inherente: this.nivelMatrizSeleccionado,
        escala_riesgo_inherente: this.escalaMatrizSeleccionado,
        color_riesgo_inherente: this.colorMatriz,
        impacto_patrimonio: this.valorPatrimonioTecnico,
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
        observacion_controles: this.observacionControles,
        mitiga: this.mitigaSeleccionado,
        perdida_estimada_fin: this.calculoResultado,
        riesgo_residual: this.resultado,
        color_riesgo_residual: this.colorResultado,
        acepta_riesgo: acepta,
        requiere_plan: requiere,
        detalle_tratamiento: this.descripcionTratamientoSeleccionado,
        observacion_tratamiento: this.observacionTratemiento,
        url_archivo: this.img1,
        responsable_ejecucion: this.accionResponsableSeleccionado,
        correo_responsable: this.emailResponsableSeleccionado,
        fecha_inicio: fInicio,
        fecha_fin: fFin,
        id_detalle_identificacion: this.idDetalleIdentificacion,
        seguridad_informacion: "NO",
      };

      //console.log(JSON.stringify(this.datosGuardar));

      this.riskService.almacenamientoDetalleTratamiento(this.datosGuardar).subscribe(resp => {
        this.getlistaAnalizados("NO", this.codigoListarRiesgos);
        if (this.banderaRequierePlan == true) {
          //let email:string="cjarro@crea.fin.ec";
          //this.enviarMail(this.idTipoRiesgo,email);
          this.enviarMail(this.idTipoRiesgo, this.emailResponsableSeleccionado);
        }
        Swal.fire({
          icon: 'success',
          title: 'BUEN TRABAJO',
          text: 'Ha realizado el Análisis y Tratamiento de evento de riesgo',
          timer: 4000
        });
        //this.enviarMail();
      }, err => {
        Swal.fire({
          icon: 'warning',
          title: 'Oops...',
          text: err,
          timer: 4000
        });
      });
      this.viewTratamiento = false;
    }
  }

  cancelar() {
    this.viewDialog = false;
    this.viewAnalisis = false;
    this.viewValoracion = false;
    this.viewControles = false;
    this.viewTratamiento = false;
  }

  siguienteAnalisis() {
    this.getlistaFrecuencia();
    this.getlistaSeveridad();
    this.viewDialog = false;
    this.viewAnalisis = true;
    this.viewValoracion = false;
    this.viewControles = false;
    this.viewTratamiento = false;
  }
  anteriorAnalisis() {
    this.viewDialog = true;
    this.viewValoracion = false;
    this.viewAnalisis = false;
    this.viewControles = false;
    this.viewTratamiento = false;
  }

  siguienteValoracion() {
    if (this.colorFrecuencia == '' || this.colorSeveridad == '' || this.observacionAnalisis == '' || this.observacionAnalisis.length < 5) {
      Swal.fire({
        icon: 'warning',
        title: 'Oops...',
        text: 'Al parecer no ha completado informacion necesaria',
        timer: 4000
      });
    } else {

      this.getlistaMatriz();
      this.viewDialog = false;
      this.viewAnalisis = false;
      this.viewValoracion = true;
      this.viewControles = false;
      this.viewTratamiento = false;
    }

  }

  anteriorValoracion() {
    this.viewDialog = false;
    this.viewAnalisis = true;
    this.viewValoracion = false;
    this.viewControles = false;
    this.viewTratamiento = false;
  }

  siguienteControles() {
    this.selectRadio = 0;
    this.viewDialog = false;
    this.viewAnalisis = false;
    this.viewValoracion = false;
    this.viewControles = true;
    this.viewTratamiento = false;
    this.getlistaClaseAplicacionControl();
    this.getlistaMatrizObservaciones();
    this.getlistaMitiga();
    this.calculoRiesgoResidual();
  }

  anteriorControles() {
    this.viewDialog = false;
    this.viewAnalisis = false;
    this.viewValoracion = true;
    this.viewControles = false;
    this.viewTratamiento = false;
  }

  calculoRiesgoResidual() {

    this.valorResultadoFrecuencia = 0.00;
    this.valorResultadoSeveridad = 0.00;
    this.calculoResultado = 0.00;

    if (this.mitigaSeleccionado == 'NINGUNA') {
      this.valorResultadoFrecuencia = this.maxFrecuenciaSeleccionado;
      this.valorResultadoSeveridad = this.maxSeveridadSeleccionado;
      var calculo = this.valorResultadoFrecuencia * this.valorResultadoSeveridad;
      this.calculoResultado = parseFloat(calculo.toFixed(2));

    } else if (this.mitigaSeleccionado == 'Severidad') {
      let diferencia: number = (this.valorPromedioeficacia / 5) * this.maxSeveridadSeleccionado;
      this.valorResultadoFrecuencia = this.maxFrecuenciaSeleccionado;
      this.valorResultadoSeveridad = this.maxSeveridadSeleccionado - diferencia;
      var calculo = this.valorResultadoFrecuencia * this.valorResultadoSeveridad;
      this.calculoResultado = parseFloat(calculo.toFixed(2));

    } else if (this.mitigaSeleccionado == 'Frecuencia') {
      let diferencia: number = (this.valorPromedioeficacia / 5) * this.maxFrecuenciaSeleccionado;
      this.valorResultadoFrecuencia = this.maxFrecuenciaSeleccionado - diferencia;
      this.valorResultadoSeveridad = this.maxSeveridadSeleccionado;
      var calculo = this.valorResultadoFrecuencia * this.valorResultadoSeveridad;
      this.calculoResultado = parseFloat(calculo.toFixed(2));

    } else {
      let diferenciaFrecuencia: number = ((this.valorPromedioeficacia / 5) * this.maxFrecuenciaSeleccionado);
      let diferenciaSeveridad: number = (this.valorPromedioeficacia / 5) * this.maxSeveridadSeleccionado;
      this.valorResultadoSeveridad = this.maxSeveridadSeleccionado - diferenciaSeveridad;
      this.valorResultadoFrecuencia = this.maxFrecuenciaSeleccionado - diferenciaFrecuencia;
      var calculo = this.valorResultadoFrecuencia * this.valorResultadoSeveridad;
      this.calculoResultado = parseFloat(calculo.toFixed(2));
    }

    for (let x of this.listaMatriz) {
      let min: number = parseFloat(x.minimo);
      this.minimo = (min).toFixed(2);
      let max: number = parseFloat(x.maximo);
      this.maximo = (max).toFixed(2);
      //console.log("----------------------"+x.minimo+" > "+this.calculoResultado+" < "+x.maximo);
      //if(this.calculoResultado <= x.maximo && this.calculoResultado >= x.minimo){      
      if (this.calculoResultado <= this.maximo && this.calculoResultado >= this.minimo) {
        //console.log("----------------------"+x.minimo+" > "+this.calculoResultado+" < "+x.maximo);
        this.colorResultado = x.color;
        this.resultado = x.nivel;
      }
    }
  }

  siguienteTratamiento() {
    if (this.claseAplicacionControlSeleccionado == '' || this.observacionControles == '' || this.observacionControles.length < 5 || this.selectRadio == 0) {
      Swal.fire({
        icon: 'warning',
        title: 'Oops...',
        text: 'Al parecer no ha completado informacion necesaria',
        timer: 4000
      });
    } else {
      if ((this.banderaClaseAplicacionControl == true && this.descripcionClaseAplicacionControl == '') || (this.banderaClaseAplicacionControl == true && this.descripcionFrecuenciaControl == '')
        || (this.banderaClaseAplicacionControl == true && this.descripcionModalidadAplicacionControl == '') || (this.banderaClaseAplicacionControl == true && this.mitigaSeleccionado == '') || (this.banderaClaseAplicacionControl == true && this.mitigaSeleccionado == 'NINGUNA')) {
        Swal.fire({
          icon: 'warning',
          title: 'Oops...',
          text: 'Al parecer no ha completado informacion necesaria',
          timer: 4000
        });
      } else {
        this.viewDialog = false;
        this.viewAnalisis = false;
        this.viewValoracion = false;
        this.viewControles = false;
        this.viewTratamiento = true;
        this.getlistaTratamiento();
        this.getlistaResponsable();
        this.requierePlan();
      }
    }


  }

  anteriorTratamiento() {
    this.selectRadio = 0;
    this.viewDialog = false;
    this.viewAnalisis = false;
    this.viewValoracion = false;;
    this.viewControles = true;
    this.viewTratamiento = false;
  }

  radioChange(e) {
    this.selectRadio = 1;
    this.aceptaSeleccionado = e.value;
    if (this.aceptaSeleccionado == '1') {
      this.banderaAcepta = false;
    } else {
      this.banderaAcepta = true;
    }
  }

  requierePlan() {
    if (this.resultado == 'ALTO' || this.resultado == 'MUY ALTO') {
      this.banderaRequierePlan = true;
    } else {
      this.banderaRequierePlan = false;
    }
  }

  getlistaAnalizados(valRisk, cod) {
    this.riskService.getlistRiesgosAnalizados(valRisk, cod).subscribe(resp => {
      this.listrie = resp.jsonArray;
    }
      , err => {
        console.log(err);
      })
  }

  getDetalleAnalizado(idCabecera, condicion) {
    this.riskService.getDetalleAnalizado(idCabecera, condicion).subscribe(resp => {
      this.listaDetalleRiesgoAnalizado = resp.jsonArray;

      for (let value of this.listaDetalleRiesgoAnalizado) {
        this.idDetalleIdentificacion = value.pk_rie_det_ide;
        this.descripcionRiesgo = value.descripcion_riesgo;
        this.subProcesoSeleccionado = value.desc_subproceso;
        this.procesoSeleccionado = value.desc_proceso;
        this.tipoProcesoSeleccionado = value.tipo_proceso;
        this.lineaProcesoSeleccionado = value.linea_negocio;
        this.responsableProcesoSeleccionado = value.responsable_proceso;
        this.nivel1Seleccionado = value.desc_clasificacion1;
        this.nivel2Seleccionado = value.desc_clasificacion2;
        this.nivel3Seleccionado = value.desc_clasificacion3;
        this.factorRiesgoSeleccionado = value.factor_riesgo;
        this.banderaDeriva = JSON.parse(value.deriva_riesgo);
        this.afectacionesSeleccionado = value.tipo_afectacion;
        this.observacionDocumentacion = value.obser_domentacion;
        this.observacionLegislacion = value.obser_legislacion;
        this.observacionCapacidad = value.obser_capacidad;
        this.parteAfectadaSeleccionado = value.partes_afectadas;
        this.listaCausas = value.causas;
        this.listaConsecuencias = value.consecuencias;
        this.listaObjetivos = value.objetivos;
      }
      this.iniciar();
      //this.initForms();
    }
      , err => {
        console.log(err);
      });
  }

  getlistaFrecuencia() {
    this.riskService.getDatosAnalisisFrecuencia().subscribe(resp => {
      this.listaFrecuencia = resp.jsonArray;
    }
      , err => {
        console.log(err);
      })
  }

  getlistaSeveridad() {
    this.riskService.getDatosAnalisisSeveridad().subscribe(resp => {
      this.listaSeveridad = resp.jsonArray;
    }
      , err => {
        console.log(err);
      })
  }

  getlistaClaseAplicacionControl() {
    this.riskService.getDatosValoracionClaseAplicacionControl().subscribe(resp => {
      this.listaClaseAplicacionControl = resp.jsonArray;
    }
      , err => {
        console.log(err);
      })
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

  getlistaMitiga() {
    this.riskService.getDatosValoracionMitiga().subscribe(resp => {
      this.listaMitiga = resp.jsonArray;
    }
      , err => {
        console.log(err);
      })
  }

  getlistaMatriz() {
    this.riskService.getDatosAnalisisMatrizRiesgo().subscribe(resp => {
      this.listaMatriz = resp.jsonArray;
      let aux: number = parseFloat((this.maxFrecuenciaSeleccionado * this.maxSeveridadSeleccionado).toFixed(2));
      this.calculoValorInherente = aux;
      this.seleccionMatriz();
    }
      , err => {
        console.log(err);
      })
  }

  getlistaResponsable() {
    this.riskService.getDatosAnalisisResponsable().subscribe(resp => {
      this.listaResponsable = resp.jsonArray;
      //console.log(JSON.stringify(this.listaResponsable));
    }
      , err => {
        console.log(err);
      })
  }

  getlistaTratamiento() {
    this.riskService.getDatosAnalisisTratamientoRiesgos().subscribe(resp => {
      this.listaTratamiento = resp.jsonArray;
    }
      , err => {
        console.log(err);
      })
  }

  getlistaMatrizObservaciones() {
    this.riskService.getDatosAnalisisMatrizControlesObservaciones().subscribe(resp => {
      this.listaMatrizObservaciones = resp.jsonArray;
    }
      , err => {
        console.log(err);
      })
  }

  seleccionFrecuencia() {
    let porcentaje: number = this.valorFrecuencia / 100;
    this.valorFrecuenciaAux = porcentaje;
    //console.log("entra al cambiar el dato"+this.valorFrecuencia);
    for (let x of this.listaFrecuencia) {
      let min: number = parseFloat(x.minimo);
      this.minimo = (min).toFixed(2);
      let max: number = parseFloat(x.maximo);
      this.maximo = (max).toFixed(2);
      if (this.valorFrecuenciaAux <= this.maximo && this.valorFrecuenciaAux >= this.minimo) {
        //console.log("----------------------"+this.minimo+" > "+this.valorFrecuenciaAux+" < "+this.maximo);
        this.colorFrecuencia = x.color;
        this.escalaFrecuenciaSeleccionado = x.escala;
        this.nivelFrecuenciaSeleccionado = x.nivel;
        this.maxFrecuenciaSeleccionado = this.valorFrecuenciaAux;
      }
    }
  }

  seleccionSeveridad() {
    //console.log("entra al cambiar el dato"+this.valorSeveridad);
    for (let x of this.listaSeveridad) {
      let min: number = parseFloat(x.minimo);
      this.minimo = (min).toFixed(2);
      let max: number = parseFloat(x.maximo);
      this.maximo = (max).toFixed(2);
      console.log("----------------------" + this.minimo + " > " + this.valorSeveridad + " < " + this.maximo);
      if (this.valorSeveridad <= this.maximo && this.valorSeveridad >= this.minimo) {
        console.log("----------------------" + this.minimo + " > " + this.valorSeveridad + " < " + this.maximo);
        this.colorSeveridad = x.color;
        this.escalaSeveridadSeleccionado = x.escala;
        this.nivelSeveridadSeleccionado = x.nivel;
        this.maxSeveridadSeleccionado = this.valorSeveridad;
      }
    }
  }

  seleccionMatriz() {
    this.colorMatriz = "";
    this.escalaMatrizSeleccionado = "";
    this.nivelMatrizSeleccionado = "";
    //this.valorPatrimonioTecnico=0.00;
    this.valorPatrimonioTecnico = "";
    for (let x of this.listaMatriz) {

      let min: number = parseFloat(x.minimo);
      this.minimo = (min).toFixed(2);
      let max: number = parseFloat(x.maximo);
      this.maximo = (max).toFixed(2);
      //console.log("----------------------"+this.minimo+" > "+this.calculoValorInherente+" < "+this.maximo);
      //
      if (this.calculoValorInherente <= this.maximo && this.calculoValorInherente >= this.minimo) {
        //console.log("----------------------"+this.minimo+" > "+this.calculoValorInherente+" < "+this.maximo);
        this.colorMatriz = x.color;
        this.escalaMatrizSeleccionado = x.escala;
        this.nivelMatrizSeleccionado = x.nivel;
        var calculo = this.calculoValorInherente / x.valor_patrimonio;
        var calculo4Decimales = parseFloat(calculo.toFixed(4));
        var calculoPorcentaje = calculo4Decimales * 100;
        this.valorPatrimonioTecnico = calculoPorcentaje + "%";
        //console.log("----------------------"+this.escalaMatrizSeleccionado);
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
        let aux: number = parseFloat(x.nivel);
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

  seleccionClaseAplicacionControl() {
    for (let x of this.listaClaseAplicacionControl) {
      if (String(x.pk_riesgo) == this.idClaseAplicacionControl) {
        this.claseAplicacionControlSeleccionado = x.clase;
        this.descripcionClaseAplicacionControl = x.condicion;
        let aux: number = parseInt(x.valoracion);
        this.valorClaseAplicacionControl = aux;
        if (x.clase == 'INEXISTENTE') {
          this.banderaClaseAplicacionControl = false;
          this.valorTipoAplicacionControl = 0;
          this.valorFrecuenciaControl = 0;
          this.valorModalidadAplicacionControl = 0;
          this.idTipoAplicacionControl = '';
          this.descripcionTipoAplicacionControl = '';
          this.idFrecuenciaControl = '';
          this.descripcionFrecuenciaControl = '';
          this.idModalidadAplicacionControl = '';
          this.descripcionModalidadAplicacionControl = '';
          this.idMitiga = '';
        } else {
          this.getlistaTipoAplicacionControl();
          this.getlistaFrecuenciaControl();
          this.getlistaModalidadAplicacionControl();
          this.banderaClaseAplicacionControl = true;
        }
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

  seleccionMitiga() {
    for (let x of this.listaMitiga) {
      if (String(x.pk_riesgo) == this.idMitiga) {
        this.mitigaSeleccionado = x.descripcion;
      }
    }
    this.calculoRiesgoResidual();
  }

  seleccionResponsable() {
    for (let x of this.listaResponsable) {
      if (String(x.pk_riesgo) == this.idResponsableSeleccionado) {
        this.accionResponsableSeleccionado = x.descripcion;
        //console.log(this.accionResponsableSeleccionado);
        this.emailResponsableSeleccionado = x.email;
        //console.log(this.emailResponsableSeleccionado);
      }
    }
  }

  seleccionTratamiento() {
    for (let x of this.listaTratamiento) {
      if (String(x.pk_riesgo) == this.idTratamientoSeleccionado) {
        this.descripcionTratamientoSeleccionado = x.accion;
      }
    }
  }

  seleccionFecha() {
    this.fechaFinal = null;
    this.fechaInicioAux = addDays(this.fechaInicio, 1);
    this.banderafecha = true;
  }

  clickInputFile() {
    let input = document.getElementById("imageQuest");
    input.click();
  }

  renderImage(e) {
    //console.log('entra aqui', 0)
    let reader = new FileReader();
    this.imgList[0] = e.target.files[0];
    reader.readAsDataURL(e.target.files[0]);
    this.fileToUpload = this.imgList[0];
    //this.nombreimg=this.fileToUpload[0].name;
    //this.fileToUpload
    //console.log(this.fileToUpload);
    this.pushimagen(this.imgList[0], 0);
    this.img1 = this.imgList[0].name;
    setTimeout(() => {
      let img = <HTMLDivElement>document.querySelector(".img-default");
      img.style.backgroundImage = `url(${reader.result})`
    }, 300);
  }

  pushimagen(data, index = 0) {
    this.uploading = true;

    const promise = new Promise((resolve, reject) => {
      try {
        //http://127.0.0.1:8280/serviciosenlinea
        //http://10.20.117.74:8080/serviciosenlinea/risks/upload
        //`${environment.server}/risks/getReporte`
        this.riskService.postFile(data, `${environment.server}/risks/upload`);
      } catch (e) {
        reject();
      }
    });
    return promise;
  }

  enviarMail(codigo, mail) {
    //console.log('ENTRA A ENVIAR NOTIFICACIONES')
    //console.log(this.correoproceso)
    //var body = 'Se ha asignado una queja del socio:' + this.datafromlocal.identificacion + ' - ' + this.datafromlocal.nombres + ' como responsable a su proceso.';
    /*var body = 'Se le notifica que se ha ingresado el riesgo "'+descripcionRiesgo+'" por el usuario ( '
    +this.data.detailUsers[0].username+' - '+this.data.detailUsers[0].fullName+' ) para la correspondiente validación.';*/
    var body = 'Se le notifica que se ha procedido al registro del tratamiento al evento de riesgo "' + codigo + '".';

    body = body + '<br>Por favor revisar en el módulo Cumplimiento de Planes de Acción.';
    this.datamail = {
      asunto: 'NOTIFICACION DE REGISTRO DE TRATAMIENTO DE EVENTO DE RIESGO',
      bodymail: body,
      from_mail: 'comunicacion@crea.fin.ec',
      to_mail: mail,
      imagen_encabezado: '',
      titulo: 'SIC: Gestion de Riesgos y Oportunidades',
      nombreempresa: '',
      paginaweb: '',
      emailcon: '',
      adjunto: ''
    };

    //console.log(this.datamail);
    this.riskService.sendmail(this.datamail).subscribe(resp => {
      //console.log('Correctro:', resp);
      if (resp.responseMessage != 'Ok') {
        Swal.fire({
          title: 'UPS!!!',
          text: 'Tuvimos un problema o:   ',
          timer: 5000,
          timerProgressBar: true,
          position: 'bottom-end',
        })
      }

    }, err => {
      //console.log('error:   ' + err);
    })
  }

  getCargo(usuario: string): Promise<string> {
    return new Promise((resolve, reject) => {
      this.riskService.getCargosPorUsuario(usuario).subscribe(
        resp => resolve(resp.jsonArray[0].cargo),
        err => reject(err)
      );
    });
  }

}
