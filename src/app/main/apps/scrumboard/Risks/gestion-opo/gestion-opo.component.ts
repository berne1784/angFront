import { Component, OnInit, ViewChild} from '@angular/core';
import Swal from 'sweetalert2';
import { RiskService } from '../../../_services/risk.service';
import { Router } from '@angular/router';
import {MessageService} from 'primeng/api';
import { FormGroup, Validators, FormBuilder, FormControl } from '@angular/forms';
import * as moment from 'moment';
import { addDays } from '@fullcalendar/angular';


@Component({
  selector: 'app-gestion-opo',
  templateUrl: './gestion-opo.component.html',
  styleUrls: ['./gestion-opo.component.scss'],
  providers: [MessageService],
})
export class GestionOpoComponent implements OnInit {

  listrie: any[];
  data: any;

  datamail: any;
  form1: FormGroup;
  currentUser: any;
  //////variables para formulario/////
  listaSubprocesos: any;
  idSubProcesoSeleccionado: any;
  subProcesoSeleccionado: any;
  procesoSeleccionado: any;
  tipoProcesoSeleccionado: any;
  lineaProcesoSeleccionado: any;
  responsableProcesoSeleccionado: any;

  factorRiesgoSeleccionado: any;
  listaFactorRiesgo: any;
  
  listaAfectaciones: any;
  afectacionesSeleccionado: any;

  fieldsObjetivos = [{ id: 'obj1', label: '', value: ''}];
  currentfieldsObjetivos: number;
  banderaObjetivos: boolean=true;
  objetivoSeleccionado: any;
  listaObjetivos: any;
  listaGuardarObjetivos:any;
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

  descOportunidad:any;
  listaTipoRiesgos:any;
  idTipoRiesgoSeleccionado:any;
  codigoTipoRiesgoSeleccionado:any;
  normativaTipoRiesgoSeleccionado:any;
  tipoTipoRiesgoSeleccionado:any;
  codTipoTipoRiesgoSeleccionado:any;
  responsableTipoRiesgoSeleccionado:any;
  banderaNuevoRegistro: boolean;

  selectRadio: number = 0;
  aceptaSeleccionado: string;
  banderaAcepta: boolean;
  acepta = [
    { val: 0, des: 'Si' },
    { val: 1, des: 'No' },
  ];

  rangeDates: Date[];
  listaResponsable: any;
  idResponsableSeleccionado: any;
  accionResponsableSeleccionado: any;

  descPlanAccion:any;
  costoEstimado:any;

  minFecha:Date=new Date();
  fechaInicio:any;
  fechaInicioAux:any;
  fechaFinal:any;
  banderafecha:boolean=false;


  constructor( public riskService: RiskService, public router: Router,private messageService: MessageService,private _formBuilder: FormBuilder,) { }
  
  ngOnInit(): void {
    //this.initForms();
    this.data = JSON.parse(localStorage.getItem('currentStoreUser'));
    this.user = this.data.detailUsers[0].username;
  }

  getDatosIdentificacionSubproceso(){
    this.riskService.getDatosIdentificacionSubproceso().subscribe(resp => {      
      this.listaSubprocesos = resp.jsonArray;    
    }   
    , err => {
      console.log(err);
    })
  }
  getDatosIdentificacionFactorRiesgo(){
    this.riskService.getDatosIdentificacionFactorRiesgo().subscribe(resp => {      
      this.listaFactorRiesgo = resp.jsonArray;    
    }   
    , err => {
      console.log(err);
    })
  }
  getDatosIdentificacionObjetivosEstrategicos(){
    this.riskService.getDatosIdentificacionObjetivosEstrategicos().subscribe(resp => {      
      this.listaObjetivos = resp.jsonArray;
      //console.log("dlista objetivos"+JSON.stringify(this.listaObjetivos));
    }   
    , err => {
      console.log(err);
    })
  }

  getDatosIdentificacionPartesInteresadas(){
    this.riskService.getDatosIdentificacionPartesInteresadas().subscribe(resp => {      
      this.listaPartesInteresadas = resp.jsonArray;    
    }   
    , err => {
      console.log(err);
    })
  }

  getDatosIdentificacionTipoAfectacion(){
    this.riskService.getDatosIdentificacionTipoAfectacion().subscribe(resp => {      
      this.listaAfectaciones = resp.jsonArray;    
    }   
    , err => {
      console.log(err);
    })
  }

  getTipoRiesgos(){
    this.riskService.getTipoRiesgos().subscribe(resp => {      
      this.listaTipoRiesgos = resp.jsonArray; 
    }   
    , err => {
      console.log(err);
    })
  }
  getlistaResponsable() {      
    this.riskService.getDatosAnalisisResponsable().subscribe(resp => {      
    this.listaResponsable = resp.jsonArray;
    }   
    , err => {
      console.log(err);
    })
  }

  initForms(){
    this.form1 = this._formBuilder.group({
      descripcion_riesgo: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(200)]],
    });
    this.fieldsObjetivos.forEach(x => {
      this.form1.addControl(x.id, new FormControl({value: x.value, disabled: true}))
    });
  }

  guardar() {
    //console.log("------------entro al EVENTO");
        
    this.listaGuardarObjetivos=[];

    let banderaGuardarObjetivos:boolean = false;

    this.fieldsObjetivos.forEach(x => {
      this.listaGuardarObjetivos.push(this.form1.get(x.id).value)
      if(this.form1.get(x.id).value==''){
        banderaGuardarObjetivos=true;
      }
    });

    
    //console.log(JSON.stringify("estas son los objetivos"+this.fieldsObjetivos));

    if(this.descOportunidad=='' || this.descOportunidad==undefined || this.descOportunidad.length<5 || this.subProcesoSeleccionado=='' || this.factorRiesgoSeleccionado=='' || this.objetivoSeleccionado=='' || this.parteAfectadaSeleccionado=='' || banderaGuardarObjetivos ||
      this.selectRadio == 0 || this.descPlanAccion=='' || this.descPlanAccion==undefined || this.descPlanAccion.length<5 || this.idResponsableSeleccionado=='' || this.costoEstimado=='' || (this.banderafecha==true && this.fechaFinal == null) || this.fechaInicio == null){
      Swal.fire({
        icon: 'warning',
        title: 'Oops...',
        text: 'Al parecer no has completado informacion necesaria',
        timer: 4000
      });
    }else{

      let fechaInicio = (moment(this.fechaInicio)).format('DD-MM-YYYY');
      let fechaFin = (moment(this.fechaFinal)).format('DD-MM-YYYY');

        this.datosGuardar = {
          tipo_oportunidad:this.tipoTipoRiesgoSeleccionado,
          subproceso:this.subProcesoSeleccionado,
          proceso:this.procesoSeleccionado,
          tipo_proceso:this.tipoProcesoSeleccionado,
          linea_negocio:this.lineaProcesoSeleccionado,
          responsable_proceso:this.responsableProcesoSeleccionado,
          desc_oportunidad:this.descOportunidad,
          factor_riesgo:this.factorRiesgoSeleccionado,
          partes_int_afec:this.parteAfectadaSeleccionado,
          plan_accion:this.banderaAcepta,
          desc_plan_accion:this.descPlanAccion,
          responsable_plan_accion:this.accionResponsableSeleccionado,
          costo:this.costoEstimado,
          fecha_inicio:fechaInicio,
          fecha_fin:fechaFin,
          usuario:this.user,
          objetivos:this.listaObjetivos

        };

        //(JSON.stringify(this.datosGuardar));

        this.riskService.almacenamientoOportunidad(this.datosGuardar).subscribe(resp => {
          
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
        this.banderaNuevoRegistro=false;
    }
  }


  cancelar(){
    this.banderaNuevoRegistro = false;
  }

  seleccionSubProceso(){
    for (let x of this.listaSubprocesos){
      if(String(x.subproceso)==this.subProcesoSeleccionado){
        this.subProcesoSeleccionado=x.subproceso;
        this.procesoSeleccionado=x.proceso;
        this.tipoProcesoSeleccionado=x.tipo_proceso;
        this.lineaProcesoSeleccionado=x.linea_negocio;
        this.responsableProcesoSeleccionado=x.responsable;
      }
    }
  }
  
  seleccionTipoRiesgo(){
    for (let x of this.listaTipoRiesgos){
      if(String(x.id)==this.idTipoRiesgo){
        this.codigoTipoRiesgoSeleccionado=x.codigo;
        this.normativaTipoRiesgoSeleccionado=x.normativa;
        this.tipoTipoRiesgoSeleccionado=x.tipo;
        this.codigoTipoRiesgoSeleccionado=x.codigo_tipo;
        this.responsableTipoRiesgoSeleccionado=x.responsable;
      }
    }
  }

  seleccionResponsable(){
    for (let x of this.listaResponsable){
      if(String(x.pk_riesgo)==this.idResponsableSeleccionado){
        this.accionResponsableSeleccionado=x.descripcion;
      }
    }
  }

  agregacampo(step) {
    if (step == 4) {
      if(this.objetivoSeleccionado!=''){
        if(this.currentfieldsObjetivos==1 && this.banderaObjetivos==true){
          //console.log("entro a if y true")          
          this.fieldsObjetivos.splice(this.currentfieldsObjetivos - 1);
          this.form1.removeControl('obj' + this.currentfieldsObjetivos);
          this.fieldsObjetivos.push({ id: 'obj' + this.currentfieldsObjetivos, label: 'objnueva', value: this.objetivoSeleccionado});
          this.form1.addControl('obj' + this.currentfieldsObjetivos, new FormControl({value: this.objetivoSeleccionado, disabled: true}));
          //console.log("ffffffff"+JSON.stringify(this.fieldsObjetivos));
        }else{
          
          let banderaExistente: boolean = false;
          this.fieldsObjetivos.forEach(x => {
            if(this.form1.get(x.id).value==this.objetivoSeleccionado){
              banderaExistente=true;
            }
          });
           if (banderaExistente){
              Swal.fire({
                icon: 'warning',
                title: 'Oops...',
                text: 'El objetivo seleccionado ya esta agregado.',
                timer: 4000
              });
           }else{
              this.currentfieldsObjetivos += 1;
              this.fieldsObjetivos.push({ id: 'obj' + this.currentfieldsObjetivos, label: 'objnueva', value: this.objetivoSeleccionado});
              this.form1.addControl('obj' + this.currentfieldsObjetivos, new FormControl({value: this.objetivoSeleccionado, disabled: true}));
           }
        }
        this.banderaObjetivos=false;
      }else{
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
    if (this.currentfieldsObjetivos > 0) {
      if (step == 4) {
        this.fieldsObjetivos.splice(this.currentfieldsObjetivos - 1);
        this.form1.removeControl('obj' + this.currentfieldsObjetivos)
        this.currentfieldsObjetivos -= 1;
        if (this.currentfieldsObjetivos==0){
          this.banderaObjetivos=true;
        }
      }
    }
  }

  nuevoRegistro(){
    this.listaGuardarObjetivos=[];

    this.getDatosIdentificacionSubproceso();
    this.getDatosIdentificacionFactorRiesgo();
    this.getDatosIdentificacionObjetivosEstrategicos();
    this.getDatosIdentificacionPartesInteresadas();
    this.getTipoRiesgos();
    this.getlistaResponsable();
    this.banderaNuevoRegistro = true;
    this.banderaObjetivos=true;
    this.currentfieldsObjetivos=1;

    this.fieldsObjetivos= [{ id: 'obj1', label: '', value: ''}];
    this.initForms();
    this.objetivoSeleccionado='';
    this.idSubProcesoSeleccionado='';
    this.subProcesoSeleccionado='';
    this.procesoSeleccionado='';
    this.tipoProcesoSeleccionado='';
    this.lineaProcesoSeleccionado='';
    this.responsableProcesoSeleccionado='';
    this.parteAfectadaSeleccionado='';
    this.factorRiesgoSeleccionado='',
    this.descOportunidad='';
    this.idTipoRiesgoSeleccionado='';
    this.codigoTipoRiesgoSeleccionado='';
    this.normativaTipoRiesgoSeleccionado='';
    this.tipoTipoRiesgoSeleccionado='';
    this.codTipoTipoRiesgoSeleccionado='';
    this.responsableTipoRiesgoSeleccionado='';
    this.selectRadio = 0;
    this.idResponsableSeleccionado='';
    this.accionResponsableSeleccionado='';
    this.descPlanAccion='';
    this.costoEstimado='';
    this.banderafecha=false;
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

  seleccionFecha(){
    this.fechaFinal= null;
    this.fechaInicioAux=addDays(this.fechaInicio,1);
    this.banderafecha=true;
  }

  
}
