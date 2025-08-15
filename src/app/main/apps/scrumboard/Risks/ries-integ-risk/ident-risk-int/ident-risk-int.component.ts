import { Component, OnInit, ViewChild } from '@angular/core';
import Swal from 'sweetalert2';
import { RiskService } from '../../../../_services/risk.service';
import { Router } from '@angular/router';
import { MatPaginator } from '@angular/material/paginator';
import { MessageService } from 'primeng/api';
import { FormGroup, Validators, FormBuilder, FormControl } from '@angular/forms';

@Component({
  selector: 'app-ident-risk-int',
  templateUrl: './ident-risk-int.component.html',
  styleUrls: ['./ident-risk-int.component.scss'],
  providers: [MessageService],
})
export class IdentRiskIntComponent implements OnInit {

  blocked: boolean;//datos guardados al momento de validar un riesgo

  listrie: any[];
  data: any;
  @ViewChild(MatPaginator) paginator: MatPaginator

  datamail: any;
  viewDialog: boolean = false;
  form1: FormGroup;
  currentUser: any;

  viewDialogCopy: boolean = false;
  form2: FormGroup;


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

  peticionClasificacion: any;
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
  fields = [{ id: 'causa1', label: '', value: '' }];
  fieldscon = [{ id: 'consec1', label: '', value: '' }];
  listaConsecuencias: any;
  listaCausas: any;

  listaAfectaciones: any;
  afectacionesSeleccionado: any;

  selectRadio: number = 0;
  derivaSeleccionado: string;
  banderaDeriva: boolean;
  deriva = [
    { val: 0, des: 'Si' },
    { val: 1, des: 'No' },
  ];
  tipoRiesgoLegalSeleccionado: any;
  listaTipoRiesgoLegal: any;
  banderaRiesgoDocumentacion: boolean;
  banderaRiesgoLegislacion: boolean;
  banderaRiesgoCapacidad: boolean;

  fieldsObjetivos = [{ id: 'obj1', label: '', value: '' }];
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
  codigoListarRiesgos: any;

  constructor(public riskService: RiskService, public router: Router, private messageService: MessageService, private _formBuilder: FormBuilder,) { }

  async ngOnInit(): Promise<void> {

    this.initForms();
    this.codigoListarRiesgos = '';
    this.data = JSON.parse(localStorage.getItem('currentStoreUser'));
    let cargo = await this.getCargo(this.data.detailUsers[0].username);

    //if (this.data.detailUsers[0].cargo == 'ANALISTA DE RIESGOS INTEGRALES' || this.data.detailUsers[0].cargo == 'ANALISTA DE RIESGOS') {
    if (cargo == 'ANARI' || cargo == 'ANRIG' || cargo == 'ASRIG') {
      //if(this.data.detailUsers[0].cargo=='ANALISTA DE DESARROLLO' ){
      this.codigoListarRiesgos = 'RIE';
      //} else if (this.data.detailUsers[0].cargo == 'ANALISTA DE CUMPLIMIENTO' || this.data.detailUsers[0].cargo == 'ASISTENTE DE CUMPLIMIENTO') {
    } else if (cargo == 'ANCUM' || cargo == 'ASICU') {
      //}else if(this.data.detailUsers[0].cargo=='ANALISTA DE DESARROLLO' ){
      this.codigoListarRiesgos = 'CUM';
    }
    //console.log("---------- "+this.codigoListarRiesgos)
    this.getlist("NO", this.codigoListarRiesgos);
    this.derivaSeleccionado = '';
    this.banderaDeriva = false;
    this.data = JSON.parse(localStorage.getItem('currentStoreUser'));
    this.user = this.data.detailUsers[0].username;
  }

  getlist(valRisk, cod) {
    this.riskService.getlistRiskAprobados(valRisk, cod).subscribe(resp => {
      this.listrie = resp.jsonArray;
    }
      , err => {
        console.log(err);
      })
  }
  getDatosIdentificacionSubproceso() {
    this.riskService.getDatosIdentificacionSubproceso().subscribe(resp => {
      this.listaSubprocesos = resp.jsonArray;
    }
      , err => {
        console.log(err);
      })
  }
  getDatosIdentificacionClasificaion(lista: any, id: any) {
    this.riskService.getDatosIdentificacionClasificaion(lista).subscribe(resp => {
      if (id == "1") {
        this.listaClasificacicon1 = resp.jsonArray;
      } else if (id == "2") {
        this.listaClasificacicon2 = resp.jsonArray;
      } else {
        this.listaClasificacicon3 = resp.jsonArray;
      }

    }
      , err => {
        console.log(err);
      })
  }
  getDatosIdentificacionFactorRiesgo() {
    this.riskService.getDatosIdentificacionFactorRiesgo().subscribe(resp => {
      this.listaFactorRiesgo = resp.jsonArray;
    }
      , err => {
        console.log(err);
      })
  }
  getDatosIdentificacionObjetivosEstrategicos() {
    this.riskService.getDatosIdentificacionObjetivosEstrategicos().subscribe(resp => {
      this.listaObjetivos = resp.jsonArray;
    }
      , err => {
        console.log(err);
      })
  }

  getDatosIdentificacionPartesInteresadas() {
    this.riskService.getDatosIdentificacionPartesInteresadas().subscribe(resp => {
      this.listaPartesInteresadas = resp.jsonArray;
    }
      , err => {
        console.log(err);
      })
  }

  getDatosIdentificacionTipoAfectacion() {
    this.riskService.getDatosIdentificacionTipoAfectacion().subscribe(resp => {
      this.listaAfectaciones = resp.jsonArray;
    }
      , err => {
        console.log(err);
      })
  }

  abrirFormulario(riesgo: any) {

    this.evento = riesgo.evento_riesgo;
    this.descTipRiesgo = riesgo.desc_tipo_riesgo;
    this.esRiesgo = "0";
    this.user = riesgo.usuario;
    this.es_riesgo_sdi = this.es_riesgo_sdi;
    this.estado = "ANALIZADO";
    this.idTipoRiesgo = riesgo.id_tipo_riesgo;
    this.id_riesgo_cabecera = riesgo.id_riesgo_cabecera;
    this.observacion = "";


    this.listaConsecuencias = [];
    this.listaCausas = [];
    this.listaGuardarObjetivos = [];

    this.observacionDocumentacion = '';
    this.observacionCapacidad = '';
    this.observacionLegislacion = '';
    this.selectRadio = 0;
    this.banderaObjetivos = true;

    this.factorRiesgoSeleccionado = '',
      this.descripcionRiesgo = '';
    this.banderaRiesgoDocumentacion = false;
    this.banderaRiesgoLegislacion = false;
    this.banderaRiesgoCapacidad = false;
    this.derivaSeleccionado = '';
    this.banderaDeriva = false;

    this.currentfields = 1;
    this.currentfieldscon = 1;
    this.currentfieldsObjetivos = 1;
    this.fieldsObjetivos = [{ id: 'obj1', label: '', value: '' }];
    this.fields = [{ id: 'causa1', label: '', value: '' }];
    this.fieldscon = [{ id: 'consec1', label: '', value: '' }];
    this.initForms();

    this.getDatosIdentificacionTipoAfectacion();
    this.afectacionesSeleccionado = '';


    this.getDatosIdentificacionObjetivosEstrategicos();
    this.getDatosIdentificacionPartesInteresadas();
    this.objetivoSeleccionado = '';
    this.parteAfectadaSeleccionado = '';

    this.banderanivel2 = true;
    this.banderanivel3 = true;
    this.getDatosIdentificacionSubproceso();
    this.getDatosIdentificacionFactorRiesgo();
    this.peticionClasificacion = {
      id: "1",
      nivel1: "",
      nivel2: ""
    };
    this.getDatosIdentificacionClasificaion(this.peticionClasificacion, "1");
    this.idSubProcesoSeleccionado = '';
    this.subProcesoSeleccionado = '';
    this.procesoSeleccionado = '';
    this.tipoProcesoSeleccionado = '';
    this.lineaProcesoSeleccionado = '';
    this.responsableProcesoSeleccionado = '';

    this.nivel1Seleccionado = '';
    this.nivel2Seleccionado = '';
    this.nivel3Seleccionado = '';

    this.viewDialog = true;

  }

  initForms() {
    this.form1 = this._formBuilder.group({
      descripcion_riesgo: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(200)]],
      subproceso: [null, [Validators.required]],
      proceso: [{ value: this.procesoSeleccionado, disabled: true }, [Validators.required]],
      tipoProceso: [{ value: this.tipoProcesoSeleccionado, disabled: true }, [Validators.required]],
      lineaNegocio: [{ value: this.lineaProcesoSeleccionado, disabled: true }, [Validators.required]],
      responsableProceso: [{ value: this.responsableProcesoSeleccionado, disabled: true }, [Validators.required]],
      clasificacionNivel1: [null, [Validators.required]],
      clasificacionNivel2: [{ value: null, disabled: this.banderanivel2 }, [Validators.required]],
      clasificacionNivel3: [{ value: null, disabled: this.banderanivel3 }, [Validators.required]],
      factorRiesgo: [null, [Validators.required]],
      deriva: [null, [Validators.required]],
      observacion_riesgo_documental: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(200)]],
      observacion_riesgo_legislacion: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(200)]],
      observacion_riesgo_capacidad: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(200)]],



    });
    this.fields.forEach(x => {
      this.form1.addControl(x.id, new FormControl(x.value, Validators.required))
    });
    this.fieldscon.forEach(x => {
      this.form1.addControl(x.id, new FormControl(x.value, Validators.required))
    });
    this.fieldsObjetivos.forEach(x => {
      this.form1.addControl(x.id, new FormControl({ value: x.value, disabled: true }))
    });
  }

  public checkError = (controlName: string, errorName: string) => {
    return this.form1.controls[controlName].hasError(errorName);
  }

  guardar() {

    this.listaConsecuencias = [];
    this.listaCausas = [];
    this.listaGuardarObjetivos = [];

    let banderaCausas: boolean = false;
    let banderaConsecuencias: boolean = false;
    let banderaGuardarObjetivos: boolean = false;

    this.fields.forEach(x => {
      this.listaCausas.push(this.form1.get(x.id).value);
      if (this.form1.get(x.id).value == '') {
        banderaCausas = true;
      }
    });
    this.fieldscon.forEach(x => {
      this.listaConsecuencias.push(this.form1.get(x.id).value)
      if (this.form1.get(x.id).value == '') {
        banderaConsecuencias = true;
      }
    });
    this.fieldsObjetivos.forEach(x => {
      this.listaGuardarObjetivos.push(this.form1.get(x.id).value)
      if (this.form1.get(x.id).value == '') {
        banderaGuardarObjetivos = true;
      }
    });

    if (this.descripcionRiesgo == '' || this.descripcionRiesgo == undefined || this.descripcionRiesgo.length < 5 || this.subProcesoSeleccionado == ''
      || this.nivel1Seleccionado == '' || this.nivel2Seleccionado == '' || this.nivel3Seleccionado == '' || this.factorRiesgoSeleccionado == '' || this.selectRadio == 0 ||
      this.objetivoSeleccionado == '' || this.parteAfectadaSeleccionado == '' || banderaGuardarObjetivos || banderaCausas || banderaConsecuencias) {
      Swal.fire({
        icon: 'warning',
        title: 'Oops...',
        text: 'Al parecer no has completado informacion necesaria',
        timer: 4000
      });
    } else {
      if ((this.afectacionesSeleccionado == '' && this.banderaDeriva == true) || (this.observacionDocumentacion == '' && this.banderaRiesgoDocumentacion == true) ||
        (this.observacionLegislacion == '' && this.banderaRiesgoLegislacion == true) || (this.observacionCapacidad == '' && this.banderaRiesgoCapacidad == true) ||
        (this.observacionDocumentacion.length < 5 && this.banderaRiesgoDocumentacion == true) || (this.observacionLegislacion.length < 5 && this.banderaRiesgoLegislacion == true) ||
        (this.observacionCapacidad.length < 5 && this.banderaRiesgoCapacidad == true) || this.banderaObjetivos == true) {

        Swal.fire({
          icon: 'warning',
          title: 'Oops...',
          text: 'Al parecer no has completado informacion necesaria',
          timer: 4000
        });
      } else {

        this.datosGuardar = {
          evento: this.evento,
          descTipRiesgo: this.descTipRiesgo,
          esRiesgo: this.esRiesgo,
          user: this.user,
          es_riesgo_sdi: this.es_riesgo_sdi,
          estado: this.estado,
          idTipoRiesgo: this.idTipoRiesgo,
          id_riesgo_cabecera: this.id_riesgo_cabecera,
          observacion: this.observacion,
          descripcion_riesgo: this.descripcionRiesgo,
          id_pro: "",
          desc_subproceso: this.subProcesoSeleccionado,
          desc_proceso: this.procesoSeleccionado,
          tipo_proceso: this.tipoProcesoSeleccionado,
          resp_proceso: this.responsableProcesoSeleccionado,
          linea_negocio: this.lineaProcesoSeleccionado,
          id_clasificacion: "",
          desc_clasificacion1: this.nivel1Seleccionado,
          desc_clasificacion2: this.nivel2Seleccionado,
          desc_clasificacion3: this.nivel3Seleccionado,
          factor_riesgo: this.factorRiesgoSeleccionado,
          deriva_riesgo: String(this.banderaDeriva),
          tipo_afectacion: this.afectacionesSeleccionado,
          obser_documentacion: this.observacionDocumentacion,
          obser_legislacion: this.observacionLegislacion,
          obser_capacidad: this.observacionCapacidad,
          partes_afectadas: this.parteAfectadaSeleccionado,
          causas: this.listaCausas,
          consecuencias: this.listaConsecuencias,
          objetivos: this.listaGuardarObjetivos,
          tipoVA: "",
          amenaza: "",
          vulnerabilidad: "",
          activoInformacion: "",
          seguridadInformacion: "NO"
        };

        //console.log(JSON.stringify(this.datosGuardar));

        this.riskService.almacenamientoIdentificacion(this.datosGuardar).subscribe(resp => {
          this.getlist("NO", this.codigoListarRiesgos);
          Swal.fire({
            icon: 'success',
            title: 'BUEN TRABAJO',
            text: 'Ha realizado una Identificación de evento de riesgo',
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
        this.viewDialog = false;
      }
    }
  }

  cancelar() {
    this.viewDialog = false;
  }

  seleccionSubProceso() {
    for (let x of this.listaSubprocesos) {
      if (String(x.subproceso) == this.idSubProcesoSeleccionado) {
        this.subProcesoSeleccionado = x.subproceso;
        this.procesoSeleccionado = x.proceso;
        this.tipoProcesoSeleccionado = x.tipo_proceso;
        this.lineaProcesoSeleccionado = x.linea_negocio;
        this.responsableProcesoSeleccionado = x.responsable;
      }
    }
  }

  seleccionNivel1() {
    this.banderanivel2 = false;
    this.peticionClasificacion = {
      id: "2",
      nivel1: this.nivel1Seleccionado,
      nivel2: ""
    };
    this.getDatosIdentificacionClasificaion(this.peticionClasificacion, "2");
    this.nivel3Seleccionado = '';
    this.banderanivel3 = true;
  }

  seleccionNivel2() {
    this.banderanivel3 = false;
    this.peticionClasificacion = {
      id: "3",
      nivel1: this.nivel1Seleccionado,
      nivel2: this.nivel2Seleccionado
    };
    this.getDatosIdentificacionClasificaion(this.peticionClasificacion, "3");
  }

  agregacampo(step) {
    if (step == 2) {
      this.currentfields += 1;
      this.fields.push({ id: 'causa' + this.currentfields, label: 'causanueva', value: '' });
      this.form1.addControl('causa' + this.currentfields, new FormControl('', Validators.required))
    }
    if (step == 3) {
      this.currentfieldscon += 1;
      this.fieldscon.push({ id: 'consec' + this.currentfieldscon, label: 'consecnueva', value: '' });
      this.form1.addControl('consec' + this.currentfieldscon, new FormControl('', Validators.required))
    }

    if (step == 4) {
      if (this.objetivoSeleccionado != '') {
        if (this.currentfieldsObjetivos == 1 && this.banderaObjetivos == true) {
          this.fieldsObjetivos.splice(this.currentfieldsObjetivos - 1);
          this.form1.removeControl('obj' + this.currentfieldsObjetivos);
          this.fieldsObjetivos.push({ id: 'obj' + this.currentfieldsObjetivos, label: 'objnueva', value: this.objetivoSeleccionado });
          this.form1.addControl('obj' + this.currentfieldsObjetivos, new FormControl({ value: this.objetivoSeleccionado, disabled: true }))
        } else {

          let banderaExistente: boolean = false;
          this.fieldsObjetivos.forEach(x => {
            if (this.form1.get(x.id).value == this.objetivoSeleccionado) {
              banderaExistente = true;
            }
          });
          if (banderaExistente) {
            Swal.fire({
              icon: 'warning',
              title: 'Oops...',
              text: 'El objetivo seleccionado ya esta agregado.',
              timer: 4000
            });
          } else {
            this.currentfieldsObjetivos += 1;
            this.fieldsObjetivos.push({ id: 'obj' + this.currentfieldsObjetivos, label: 'objnueva', value: this.objetivoSeleccionado });
            this.form1.addControl('obj' + this.currentfieldsObjetivos, new FormControl({ value: this.objetivoSeleccionado, disabled: true }));
          }
        }
        this.banderaObjetivos = false;
      } else {
        Swal.fire({
          icon: 'warning',
          title: 'Oops...',
          text: 'Para agregar un objetivo primero tiene que seleccionarlo.',
          timer: 4000
        });
      }
    }
  }

  deletecampo(step) {
    if (this.currentfields > 1) {
      if (step == 2) {
        this.fields.splice(this.currentfields - 1);
        this.form1.removeControl('causa' + this.currentfields)
        this.currentfields -= 1;
      }
    }
    if (this.currentfieldscon > 1) {
      if (step == 3) {
        this.fieldscon.splice(this.currentfieldscon - 1);
        this.form1.removeControl('consec' + this.currentfieldscon)
        this.currentfieldscon -= 1;
      }
    }

    if (this.currentfieldsObjetivos > 0) {
      if (step == 4) {
        this.fieldsObjetivos.splice(this.currentfieldsObjetivos - 1);
        this.form1.removeControl('obj' + this.currentfieldsObjetivos)
        this.currentfieldsObjetivos -= 1;
        if (this.currentfieldsObjetivos == 0) {
          this.banderaObjetivos = true;
        }
      }
    }
  }

  radioChange(e) {
    this.afectacionesSeleccionado = '';
    this.selectRadio = 1;
    this.derivaSeleccionado = e.value;
    if (this.derivaSeleccionado == '1') {
      this.banderaDeriva = false;
    } else {
      this.banderaDeriva = true;
    }
  }

  onChangeDocumentacion() {
    this.observacionDocumentacion = '';
    this.banderaRiesgoDocumentacion = !this.banderaRiesgoDocumentacion;
  }

  onChangeLegislacion() {
    this.observacionLegislacion = '';
    this.banderaRiesgoLegislacion = !this.banderaRiesgoLegislacion;
  }

  onChangeCapacidad() {
    this.observacionCapacidad = '';
    this.banderaRiesgoCapacidad = !this.banderaRiesgoCapacidad;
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
