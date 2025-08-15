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
import { throwToolbarMixedModesError } from '@angular/material/toolbar';

@Component({
  selector: 'app-val-risk-seg',
  templateUrl: './val-risk-seg.component.html',
  styleUrls: ['./val-risk-seg.component.scss'],
})
export class ValRiskSegComponent implements OnInit {
  blocked: boolean;//datos guardados al momento de validar un riesgo

  listrie: any[];
  data: any;
  dataRiesgo: any;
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
  idDetalleIdentificacion: any;
  descripcionRiesgo: any;

  listaSubprocesos: any;
  idSubProcesoSeleccionado: any;
  subProcesoSeleccionado: any;
  procesoSeleccionado: any;
  tipoProcesoSeleccionado: any;
  lineaProcesoSeleccionado: any;
  responsableProcesoSeleccionado: any;
  listaPartesInteresadas: any;
  parteAfectadaSeleccionado: any;
  tipoVulnerabilidadesAmenazasSeleccionado: any;
  amenazaVulnerabilidadesAmenazasSeleccionado: any;
  vulnerabilidadVulnerabilidadesAmenazasSeleccionado: any;
  descripcionActivosInformaticos: any;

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
  //listaFrecuencia: any;
  colorFrecuencia: string;
  idfrecuenciaSeleccionado: any;
  escalaFrecuenciaSeleccionado: any;
  nivelFrecuenciaSeleccionado: any;
  //listaSeveridad: any;
  idseveridadSeleccionado: any;
  colorSeveridad: string;
  escalaSeveridadSeleccionado: any;
  nivelSeveridadSeleccionado: any;
  observacionAnalisis: any;
  maxFrecuenciaSeleccionadoIni: number = 0.00;
  maxSeveridadSeleccionadoIni: number = 0.00;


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
  valorPatrimonioTecnico: number = 0.00;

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

  //listaMatrizObservaciones: any;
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

  listaResponsable: any;
  idResponsableSeleccionado: any;
  accionResponsableSeleccionado: any;

  listaTratamiento: any;
  idTratamientoSeleccionado: any;
  descripcionTratamientoSeleccionado: any;
  observacionTratemiento: any;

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

  listaFrecuencia = [
    {
      id: "1",
      valor: 1,
      max: 3,
      resultado: "MUY BAJO",
      color: "#23D100",
      texto: "El evento de riesgo tiene una posibilidad extremadamente baja de ocurrir, solo en circunstancias excepcionales",
    },
    {
      id: "2",
      valor: 2,
      max: 6,
      resultado: "BAJO",
      color: "#99ff33",
      texto: "El evento de riesgo tiene una baja probabilidad de ocurrir, aunque podría suceder en algún momento",
    },
    {
      id: "3",
      valor: 3,
      resultado: "MEDIO",
      color: "#ffff00",
      texto: "Existe una posibilidad moderada de que el evento de riesgo ocurra.",
    },
    {
      id: "4",
      valor: 4,
      resultado: "ALTO",
      color: "#ff9900",
      texto: "El evento de riesgo probablemente ocurra en la mayoría de las circunstancias.",
    },
    {
      id: "5",
      valor: 5,
      resultado: "MUY ALTO",
      color: "#ff0000",
      texto: "Se espera que el evento de riesgo ocurra en la mayoría de las circunstancias.",
    },
  ];
  listaSeveridad = [
    {
      id: "1",
      valor: 1,
      max: 3,
      resultado: "MUY BAJO",
      color: "#23D100",
      texto: "No tiene impacto significativo en las operaciones; pérdidas financieras menores; daño mínimo o nulo a la reputación de la Cooperativa.",
    },
    {
      id: "2",
      valor: 2,
      max: 6,
      resultado: "BAJO",
      color: "#99ff33",
      texto: "Causa cierta perturbación en las operaciones; pérdidas financieras moderadas; daño menor a la reputación de la Cooperativa.",
    },
    {
      id: "3",
      valor: 3,
      resultado: "MEDIO",
      color: "#ffff00",
      texto: "Genera perturbación en las operaciones que pueden recuperarse a medio plazo; pérdidas financieras significativas; daño moderado a la reputación de la Cooperativa.",
    },
    {
      id: "4",
      valor: 4,
      resultado: "ALTO",
      color: "#ff9900",
      texto: "Provoca perturbación a largo plazo en las operaciones; pérdidas financieras importantes; daño significativo a la reputación de la Cooperativa.",
    },
    {
      id: "5",
      valor: 5,
      resultado: "MUY ALTO",
      color: "#ff0000",
      texto: "Resulta en la interrupción permanente de las operaciones; pérdida financiera masiva; daño irreparable a la reputación de la Cooperativa.",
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


  valorResultadoFrecuencia: number = 0.00;
  valorResultadoSeveridad: number = 0.00;
  colorResultado: string;
  calculoResultado: number = 0.00;
  resultado: any;

  banderaRequierePlan: boolean;
  minFecha: Date = new Date();
  fechaInicio: any;
  fechaInicioAux: any;
  fechaFinal: any;

  banderafecha: boolean = false;

  emailResponsableSeleccionado: any;

  fieldsActivos = [];
  fieldsAmenazas = [];
  fieldsVulnerabilidades = [];
  listaActivos: any;
  listaAmenazas: any;
  listaVulnerabilidades: any;

  //Controles
  contadorControles: number = 0;
  listaControles: any[] = [];

  colorFrecuenciaFin: string;
  idfrecuenciaSeleccionadoFin: any;
  escalaFrecuenciaSeleccionadoFin: any;
  nivelFrecuenciaSeleccionadoFin: any;
  //listaSeveridad: any;
  idseveridadSeleccionadoFin: any;
  colorSeveridadFin: string;
  escalaSeveridadSeleccionadoFin: any;
  nivelSeveridadSeleccionadoFin: any;
  maxFrecuenciaSeleccionadoFin: number = 0.00;
  maxSeveridadSeleccionadoFin: number = 0.00;

  banderaControles: boolean = false;
  banderaValoracionIni: boolean = false;
  banderaValoracionFin: boolean = false;
  calculoValorInherenteFin: number = 0.00;


  constructor(public riskService: RiskService, public router: Router, private messageService: MessageService, private _formBuilder: FormBuilder,) { }

  ngOnInit(): void {
    //this.initForms();
    this.getlistaAnalizados("SI");
    //this.banderaDeriva = false;
    this.data = JSON.parse(localStorage.getItem('currentStoreUser'));
    this.abrirFormulario();
  }

  abrirFormulario() {

    this.dataRiesgo = JSON.parse(localStorage.getItem('riesgo'));
    console.log(JSON.parse(localStorage.getItem('riesgo')));
    this.fieldsActivos = [];
    this.fieldsAmenazas = [];
    this.fieldsVulnerabilidades = [];
    //SETEO  DE VARIABLES DE CABECERA AL MOMENTO DE GUARDAR
    this.evento = this.dataRiesgo.evento_riesgo;
    this.descTipRiesgo = this.dataRiesgo.desc_tipo_riesgo;
    this.esRiesgo = "1";
    this.user = this.dataRiesgo.usuario;
    this.es_riesgo_sdi = this.es_riesgo_sdi;
    this.idTipoRiesgo = this.dataRiesgo.id_tipo_riesgo;
    this.id_riesgo_cabecera = this.dataRiesgo.id_riesgo_cabecera;
    this.observacion = "";

    //console.log("------------------ este id de cabecera "+this.id_riesgo_cabecera);

    //this.banderaDeriva=false;
    this.colorFrecuencia = 'white';
    this.colorSeveridad = 'white';
    //this.listaFrecuencia=[];
    this.idfrecuenciaSeleccionado = '';
    this.escalaFrecuenciaSeleccionado = '';
    this.nivelFrecuenciaSeleccionado = '';
    //this.listaSeveridad=[];
    this.idseveridadSeleccionado = '';
    this.escalaSeveridadSeleccionado = '';
    this.nivelSeveridadSeleccionado = '';
    this.observacionAnalisis = '';

    this.selectRadio = 0;

    this.idResponsableSeleccionado = "";
    this.accionResponsableSeleccionado = "";

    this.idTratamientoSeleccionado = "";
    this.descripcionTratamientoSeleccionado = "";

    this.img1 = "";
    this.observacionTratemiento = '';
    this.getDetalleAnalizado(this.dataRiesgo.id_riesgo_cabecera);
    this.viewDialog = true;

    this.selectRadio = 0;
    this.descripcionRiesgo = '';

    this.parteAfectadaSeleccionado = '';
    this.idSubProcesoSeleccionado = '';
    this.subProcesoSeleccionado = '';
    this.procesoSeleccionado = '';
    this.tipoProcesoSeleccionado = '';
    this.lineaProcesoSeleccionado = '';
    this.responsableProcesoSeleccionado = '';

    this.fechaFinal = null;
    this.fechaInicioAux = null;
    this.fechaInicio = null;
    this.banderafecha = false;

    this.emailResponsableSeleccionado = '';
  }

  iniciar() {
    let acumuladorActivos: number = 0;
    for (let x of this.listaActivos) {
      acumuladorActivos += 1;
      this.fieldsActivos.push({ id: 'act' + acumuladorActivos, label: 'actnueva', value: x.activo });
    }
    let acumuladorVulnerabilidades: number = 0;
    for (let x of this.listaVulnerabilidades) {
      acumuladorVulnerabilidades += 1;
      this.fieldsVulnerabilidades.push({ id: 'vul' + acumuladorVulnerabilidades, label: 'vulnueva', value: x.vulnerabilidad });
    }
    let acumuladorAmenazas: number = 0;
    for (let x of this.listaAmenazas) {
      acumuladorAmenazas += 1;
      this.fieldsAmenazas.push({ id: 'ame' + acumuladorAmenazas, label: 'amenueva', value: x.amenaza });
    }
  }

  public checkError = (controlName: string, errorName: string) => {
    return this.form1.controls[controlName].hasError(errorName);
  }

  guardar() {
    let fInicio: any;
    let fFin: any;
    this.estado = "TRATAMIENTO";
    fInicio = (moment(new Date())).format('DD-MM-YYYY');
    fFin = (moment(new Date())).format('DD-MM-YYYY');
    this.descripcionTratamientoSeleccionado = '';
    this.observacionTratemiento = '';
    this.img1 = '';
    this.accionResponsableSeleccionado = '';

    let acepta: string = this.banderaAcepta ? "SI" : "SI";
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
      valor_frecuencia: this.maxFrecuenciaSeleccionadoIni,
      nivel_frecuencia: this.nivelFrecuenciaSeleccionado,
      escala_frecuencia: this.escalaFrecuenciaSeleccionado,
      color_frecuencia: this.colorFrecuencia,
      valor_severidad: this.maxSeveridadSeleccionadoIni,
      nivel_severidad: this.nivelSeveridadSeleccionado,
      escala_severidad: this.escalaSeveridadSeleccionado,
      color_severidad: this.colorSeveridad,
      observacion_analisis: "",
      perdida_estimada_cal: "",
      nivel_riesgo_inherente: this.nivelMatrizSeleccionado,
      valor_riesgo_inherente: this.calculoValorInherente,
      escala_riesgo_inherente: "",
      color_riesgo_inherente: this.colorMatriz,
      impacto_patrimonio: "",
      clase_cla_apl_cont: "",
      desc_cla_apl_cont: "",
      clase_tip_apl_cont: "",
      desc_tip_apl_cont: "",
      clase_fre_apl_cont: "",
      desc_fre_apl_cont: "",
      clase_mod_apl_cont: "",
      desc_mod_apl_cont: "",
      cal1: "",
      cal2: "",
      cal3: "",
      cal4: "",
      eficacia_control: "",
      comunicacion_observacion: "",
      observacion_controles: "",
      mitiga: "",
      perdida_estimada_fin: "",
      valor_residual: this.calculoValorInherenteFin,//
      riesgo_residual: this.nivelSeveridadSeleccionadoFin,
      color_riesgo_residual: this.colorResultado,
      acepta_riesgo: acepta,
      requiere_plan: requiere,
      detalle_tratamiento: "",
      observacion_tratamiento: "",
      url_archivo: "",
      responsable_ejecucion: "",
      correo_responsable: "",
      fecha_inicio: fInicio,
      fecha_fin: fFin,
      id_detalle_identificacion: this.idDetalleIdentificacion,
      controles: this.listaControles,
      valor_frecuenciaFin: this.maxFrecuenciaSeleccionadoFin,//
      nivel_frecuenciaFin: this.nivelFrecuenciaSeleccionadoFin,//
      valor_severidadFin: this.maxSeveridadSeleccionadoFin,//
      nivel_severidadFin: this.nivelSeveridadSeleccionadoFin,//
      seguridad_informacion: "SI",
    };

    //console.log(this.datosGuardar);

    this.riskService.almacenamientoDetalleTratamiento(this.datosGuardar).subscribe(resp => {
      Swal.fire({
        icon: 'success',
        title: 'BUEN TRABAJO',
        text: 'Riesgo cargado con éxito',
        timer: 4000,
      });
      this.router.navigate(['boards/83/seguridadinformacion']);
      //this.enviarMail();
    }, err => {
      Swal.fire({
        icon: 'warning',
        title: 'Oops...',
        text: err,
        timer: 4000
      });
    });
  }

  cancelar() {
    this.viewControles = false;
  }

  siguienteValoracion() {
    if (this.idfrecuenciaSeleccionado == '' || this.idseveridadSeleccionado == '') {
      Swal.fire({
        icon: 'warning',
        title: 'Oops...',
        text: 'Al parecer no ha completado informacion necesaria',
        timer: 4000
      });
    } else {
      this.getlistaClaseAplicacionControl();
      this.getlistaMitiga();
      this.calculoRiesgoResidual();
      this.banderaValoracionIni = true;
    }
  }

  siguienteResumen() {
    if (this.idfrecuenciaSeleccionadoFin == '' || this.idseveridadSeleccionadoFin == '') {
      Swal.fire({
        icon: 'warning',
        title: 'Oops...',
        text: 'Al parecer no ha completado informacion necesaria',
        timer: 4000
      });
    } else {
      this.banderaValoracionFin = true;
      this.requierePlan();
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
    //this.getlistaMatrizObservaciones();
    this.getlistaMitiga();
    this.calculoRiesgoResidual();
  }

  guardarControles() {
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

    }
  }

  borrarControl(id) {
    this.contadorControles--;
    this.listaControles = this.listaControles.filter((elemento) => elemento.id !== id);
    if (this.contadorControles == 0) {
      this.banderaControles = false;
    }
  }

  siguienteTratamiento() {
    if (this.contadorControles == 0) {
      Swal.fire({
        icon: 'warning',
        title: 'Oops...',
        text: 'Debe ingresar por lo menos un control',
        timer: 4000
      });
    } else {
      this.banderaControles = true;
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
    if (this.nivelSeveridadSeleccionadoFin == 'ALTO' || this.nivelSeveridadSeleccionadoFin == 'MUY ALTO') {
      this.banderaRequierePlan = true;
    } else {
      this.banderaRequierePlan = false;
    }
  }

  getlistaAnalizados(valRisk) {
    this.riskService.getlistRiesgosAnalizados(valRisk, "").subscribe(resp => {
      this.listrie = resp.jsonArray;
    }
      , err => {
        console.log(err);
      })
  }

  getDetalleAnalizado(idCabecera) {
    this.riskService.getDetalleAnalizado(idCabecera, "SI").subscribe(resp => {
      this.listaDetalleRiesgoAnalizado = resp.jsonArray;

      for (let value of this.listaDetalleRiesgoAnalizado) {
        this.idDetalleIdentificacion = value.pk_rie_det_ide;
        this.descripcionRiesgo = value.descripcion_riesgo;
        this.subProcesoSeleccionado = value.desc_subproceso;
        this.procesoSeleccionado = value.desc_proceso;
        this.tipoProcesoSeleccionado = value.tipo_proceso;
        this.lineaProcesoSeleccionado = value.linea_negocio;
        this.responsableProcesoSeleccionado = value.responsable_proceso;
        this.parteAfectadaSeleccionado = value.partes_afectadas;
        this.tipoVulnerabilidadesAmenazasSeleccionado = value.tipo_va;
        this.amenazaVulnerabilidadesAmenazasSeleccionado = value.vulnerabilidad;
        this.vulnerabilidadVulnerabilidadesAmenazasSeleccionado = value.amenaza;
        this.descripcionActivosInformaticos = value.activo_informatico;
        this.listaActivos = value.activos;
        this.listaVulnerabilidades = value.vulnerabilidades;
        this.listaAmenazas = value.amenazas;
      }
      this.iniciar();
    }
      , err => {
        console.log(err);
      });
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

  getlistaMatriz(x) {
    if (x == 1) {
      this.riskService.getDatosAnalisisMatrizRiesgo().subscribe(resp => {
        this.listaMatriz = resp.jsonArray;
        let aux: number = parseFloat((this.maxFrecuenciaSeleccionadoIni * this.maxSeveridadSeleccionadoIni).toFixed(2));
        this.calculoValorInherente = aux;
        console.log('calculoValorInherente:' + this.calculoValorInherente);
        this.seleccionMatriz();
      }
        , err => {
          console.log(err);
        })
    } else if (x == 2) {
      this.riskService.getDatosAnalisisMatrizRiesgo().subscribe(resp => {
        this.listaMatriz = resp.jsonArray;
        let aux: number = parseFloat((this.maxFrecuenciaSeleccionadoFin * this.maxSeveridadSeleccionadoFin).toFixed(2));
        this.calculoValorInherenteFin = aux;
        console.log('calculoValorInherenteFin:' + this.calculoValorInherenteFin);
        this.seleccionMatrizFin();
      }
        , err => {
          console.log(err);
        })
    }

  }

  getlistaResponsable() {
    this.riskService.getDatosAnalisisResponsable().subscribe(resp => {
      this.listaResponsable = resp.jsonArray;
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

  seleccionFrecuencia(x) {
    if (x == 1) {
      for (let x of this.listaFrecuencia) {
        if (String(x.id) == this.idfrecuenciaSeleccionado) {
          this.colorFrecuencia = x.color;
          this.escalaFrecuenciaSeleccionado = x.valor;
          this.nivelFrecuenciaSeleccionado = x.resultado;
          let aux: number = x.valor;
          this.maxFrecuenciaSeleccionadoIni = aux;
        }
      }
      this.getlistaMatriz(1);
      if (this.idfrecuenciaSeleccionado != '' || this.idseveridadSeleccionado != '') {
        this.banderaValoracionIni = true;
      }
    } else if (x == 2) {
      for (let x of this.listaFrecuencia) {
        if (String(x.id) == this.idfrecuenciaSeleccionadoFin) {
          this.colorFrecuenciaFin = x.color;
          this.escalaFrecuenciaSeleccionadoFin = x.valor;
          this.nivelFrecuenciaSeleccionadoFin = x.resultado;
          let aux: number = x.valor;
          this.maxFrecuenciaSeleccionadoFin = aux;
        }
      }
      this.getlistaMatriz(2);
      if (this.idfrecuenciaSeleccionado != '' || this.idseveridadSeleccionado != '') {
        this.banderaValoracionFin = true;
      }
    }



  }

  seleccionSeveridad(x) {
    if (x == 1) {
      for (let x of this.listaSeveridad) {
        if (String(x.id) == this.idseveridadSeleccionado) {
          this.colorSeveridad = x.color;
          this.escalaSeveridadSeleccionado = x.valor;
          this.nivelSeveridadSeleccionado = x.resultado;
          let aux: number = x.valor;
          this.maxSeveridadSeleccionadoIni = aux;
          //console.log("-------valor maxseveridada "+this.maxSeveridadSeleccionado);
        }
      }
      this.getlistaMatriz(1);
    } else if (x == 2) {
      for (let x of this.listaSeveridad) {
        if (String(x.id) == this.idseveridadSeleccionadoFin) {
          this.colorSeveridadFin = x.color;
          this.escalaSeveridadSeleccionadoFin = x.valor;
          //this.nivelSeveridadSeleccionadoFin = x.resultado;
          let aux: number = x.valor;
          this.maxSeveridadSeleccionadoFin = aux;
          //console.log("-------valor maxseveridada "+this.maxSeveridadSeleccionado);
        }
      }
      this.getlistaMatriz(2);
    }

  }

  seleccionMatriz() {
    this.colorMatriz = "";
    this.escalaMatrizSeleccionado = "";
    this.nivelMatrizSeleccionado = "";
    this.valorPatrimonioTecnico = 0.00;
    for (let x of this.matrizCalor) {

      let min: number = x.min;
      this.minimo = min
      let max: number = x.max;
      this.maximo = max
      //console.log("----------------------"+this.minimo+" > "+this.calculoValorInherente+" < "+this.maximo);
      //
      if (this.calculoValorInherente <= this.maximo) {
        if (this.calculoValorInherente >= this.minimo) {
          //console.log("----------------------"+this.minimo+" > "+this.calculoValorInherente+" < "+this.maximo);
          this.colorMatriz = x.color;
          this.escalaMatrizSeleccionado = x.id;
          this.nivelMatrizSeleccionado = x.resultado;
          this.valorPatrimonioTecnico = this.calculoValorInherente;
          //console.log("----------------------"+this.escalaMatrizSeleccionado);
        }
      }
    }
  }

  seleccionMatrizFin() {
    this.nivelSeveridadSeleccionadoFin = "";
    for (let x of this.matrizCalor) {
      let min: number = x.min;
      this.minimo = min
      let max: number = x.max;
      this.maximo = max
      //console.log("----------------------"+this.minimo+" > "+this.calculoValorInherente+" < "+this.maximo);
      //
      if (this.calculoValorInherenteFin <= this.maximo) {
        if (this.calculoValorInherenteFin >= this.minimo) {
          //console.log("----------------------"+this.minimo+" > "+this.calculoValorInherente+" < "+this.maximo);
          this.colorSeveridadFin = x.color;
          //this.escalaMatrizSeleccionado = x.id;
          this.nivelSeveridadSeleccionadoFin = x.resultado;
          console.log("----------------------colorSeveridadFin" + this.colorSeveridadFin);
          console.log("----------------------nivelSeveridadSeleccionadoFin" + this.nivelSeveridadSeleccionadoFin);

          //console.log("----------------------"+this.escalaMatrizSeleccionado);
        }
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

  seleccionClaseAplicacionControl() {
    for (let x of this.listaClaseAplicacionControl) {
      if (String(x.pk_riesgo) == this.idClaseAplicacionControl) {
        this.claseAplicacionControlSeleccionado = x.clase;
        this.descripcionClaseAplicacionControl = x.condicion;
        let aux: number = parseInt(x.valoracion);
        this.valorClaseAplicacionControl = aux;
        this.valorPromedioeficacia = Math.floor((this.valorClaseAplicacionControl + this.valorTipoAplicacionControl + this.valorFrecuenciaControl + this.valorModalidadAplicacionControl) / 4);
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
        this.valorPromedioeficacia = Math.floor((this.valorClaseAplicacionControl + this.valorTipoAplicacionControl + this.valorFrecuenciaControl + this.valorModalidadAplicacionControl) / 4);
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
        this.valorPromedioeficacia = Math.floor((this.valorClaseAplicacionControl + this.valorTipoAplicacionControl + this.valorFrecuenciaControl + this.valorModalidadAplicacionControl) / 4);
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
        this.valorPromedioeficacia = Math.floor((this.valorClaseAplicacionControl + this.valorTipoAplicacionControl + this.valorFrecuenciaControl + this.valorModalidadAplicacionControl) / 4)
        this.seleccionMatrizObservaciones();
      }
    }
  }

  seleccionMitiga() {
    for (let x of this.listaMitiga) {
      if (String(x.pk_riesgo) == this.idMitiga) {
        this.mitigaSeleccionado = x.descripcion;
        //console.log(this.mitigaSeleccionado);
      }
    }
    this.calculoRiesgoResidual();
  }

  seleccionResponsable() {
    for (let x of this.listaResponsable) {
      if (String(x.pk_riesgo) == this.idResponsableSeleccionado) {
        this.accionResponsableSeleccionado = x.descripcion;
        this.emailResponsableSeleccionado = x.email;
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



}
