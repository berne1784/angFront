import { Component, OnInit, ViewChild } from '@angular/core';
import Swal from 'sweetalert2';
import { RiskService } from '../../../../_services/risk.service';
import { Router } from '@angular/router';
import { MatPaginator } from '@angular/material/paginator';
import { MessageService } from 'primeng/api';;
import { FormGroup, Validators, FormBuilder, FormControl } from '@angular/forms';

const data = {};

@Component({
  selector: 'app-iden-risk-seg',
  templateUrl: './iden-risk-seg.component.html',
  styleUrls: ['./iden-risk-seg.component.scss'],
  providers: [MessageService],
})

export class IdenRiskSegComponent implements OnInit {

  blocked: boolean;

  listrie: any[];
  data: any;
  @ViewChild(MatPaginator) paginator: MatPaginator

  /* datos para el envio del mail*/
  datamail: any;
  //
  viewDialog: boolean = false;
  form1: FormGroup;
  currentUser: any;

  //////variables para formulario/////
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

  listVya: any[];
  idVulnerabilidadesAmenazasSeleccionado: any;
  tipoVulnerabilidadesAmenazasSeleccionado: any;
  amenazaVulnerabilidadesAmenazasSeleccionado: any;
  vulnerabilidadVulnerabilidadesAmenazasSeleccionado: any;

  datosGuardar: any;
  datosSeleccionadosCabecera: any;

  listaActivosInformaticos: any;
  idActivosInformaticos: any;
  descripcionActivosInformaticos: any;

  evento: any;
  descTipRiesgo: any;
  esRiesgo: any;
  estado: any;
  idTipoRiesgo: any;
  id_riesgo_cabecera: any;
  observacion: any;
  es_riesgo_sdi: any;
  user: any;



  constructor(public riskService: RiskService, public router: Router, private messageService: MessageService, private _formBuilder: FormBuilder,) { }


  ngOnInit(): void {
    this.getlist("SI");
    this.data = JSON.parse(localStorage.getItem('currentStoreUser'));
  }

  getlist(valRisk) {
    this.riskService.getlistRiesgosAnalizados(valRisk, "").subscribe(resp => {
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

  getDatosIdentificacionPartesInteresadas() {
    this.riskService.getDatosIdentificacionPartesInteresadas().subscribe(resp => {
      this.listaPartesInteresadas = resp.jsonArray;
    }
      , err => {
        console.log(err);
      })
  }

  getlistVya(user) {
    this.riskService.getlistVulnerabilidadesAmenazas(user).subscribe(resp => {
      this.listVya = resp.jsonArray;
    }
      , err => {
        console.log(err);
      })
  }

  getListaActivosInformacion() {
    this.riskService.getInventarioSI(data).subscribe(async resp => {
      //console.log('Datos:', resp);
      if (resp.error = 'Ok') {
        this.listaActivosInformaticos = resp.data.registros;
      } else {
        console.log('error')
      }
    }, err => {
    })
  }

  abrirFormulario(riesgo: any) {
    console.log('pretrariskseg:', riesgo);
    localStorage.setItem('pretrariskseg', JSON.stringify(riesgo));
    localStorage.setItem('origen', "PRETRATAMIENTO");
    this.router.navigate(['boards/98/pretraRiskSeg/']);
  }

  initForms() {
    this.form1 = this._formBuilder.group({
      descripcion_riesgo: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(200)]],
      subproceso: [null, [Validators.required]],
      proceso: [{ value: this.procesoSeleccionado, disabled: true }, [Validators.required]],
      tipoProceso: [{ value: this.tipoProcesoSeleccionado, disabled: true }, [Validators.required]],
      lineaNegocio: [{ value: this.lineaProcesoSeleccionado, disabled: true }, [Validators.required]],
      responsableProceso: [{ value: this.responsableProcesoSeleccionado, disabled: true }, [Validators.required]],
    });
  }

  public checkError = (controlName: string, errorName: string) => {
    return this.form1.controls[controlName].hasError(errorName);
  }

  guardar() {
    if (this.descripcionRiesgo == '' || this.descripcionRiesgo == undefined || this.descripcionRiesgo.length < 5 || this.subProcesoSeleccionado == ''
      || this.parteAfectadaSeleccionado == '' || this.idVulnerabilidadesAmenazasSeleccionado == '' || this.idActivosInformaticos == '') {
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
        desc_clasificacion1: "",
        desc_clasificacion2: "",
        desc_clasificacion3: "",
        factor_riesgo: "",
        deriva_riesgo: "",
        tipo_afectacion: "",
        obser_documentacion: "",
        obser_legislacion: "",
        obser_capacidad: "",
        partes_afectadas: this.parteAfectadaSeleccionado,
        causas: "",
        consecuencias: "",
        objetivos: "",
        tipoVA: this.tipoVulnerabilidadesAmenazasSeleccionado,
        amenaza: this.amenazaVulnerabilidadesAmenazasSeleccionado,
        vulnerabilidad: this.vulnerabilidadVulnerabilidadesAmenazasSeleccionado,
        activoInformacion: this.descripcionActivosInformaticos
      };

      //console.log(JSON.stringify(this.datosGuardar));

      this.riskService.almacenamientoIdentificacion(this.datosGuardar).subscribe(resp => {
        this.getlist("SI");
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

  seleccionVyA() {
    for (let x of this.listVya) {
      if (String(x.id_riesgo_vul_ame) == this.idVulnerabilidadesAmenazasSeleccionado) {
        this.tipoVulnerabilidadesAmenazasSeleccionado = x.tipo;
        this.vulnerabilidadVulnerabilidadesAmenazasSeleccionado = x.descripcion_vul;
        this.amenazaVulnerabilidadesAmenazasSeleccionado = x.descripcion_ame;
      }
    }
  }

  seleccionActivosInformativos() {
    for (let x of this.listaActivosInformaticos) {
      if (String(x.id) == this.idActivosInformaticos) {
        this.descripcionActivosInformaticos = x.nombre + " - " + x.descripcion;
      }
    }
  }


  /*enviarMail(id) {
    var body = '';
    if (id==0){
      body = 'Se notifica que el riesgo "'+this.datosguardarValidadcion.procesoPrincipal+'" correspondiente a " '
      +this.datosguardarValidadcion.descTipRiesgo+' - '+this.datosguardarValidadcion.evento+'" será evaluado.';
    }else{
      body = 'Se notifica que el riesgo "'+this.datosguardarValidadcion.procesoPrincipal+'" correspondiente a " '
      +this.datosguardarValidadcion.descTipRiesgo+' - '+this.datosguardarValidadcion.evento+'" fue rechazado debido a: "'
      +this.datosguardarValidadcion.observacion+'"';
    }


    body = body + '<br>Correo: '+this.data.detailUsers[0].email;
    body = body + '<br>Celular: '+this.data.detailUsers[0].telephone;
    body = body + '<br>Por favor revisar en el sistema.';
    this.datamail = {
      asunto: 'NOTIFICACION DE VALIDACION DE EVENTO DE RIESGO',
      bodymail: body,
      from_mail: 'comunicacion@crea.fin.ec',
      to_mail: "cjarro@crea.fin.ec",
      imagen_encabezado: '',
      titulo: 'SIC: Riesgos - Validación',
      nombreempresa: '',
      paginaweb: '',
      emailcon: '',
      adjunto: ''
    };

    this.riskService.sendmail(this.datamail).subscribe(resp => {
      if (resp.responseMessage != 'Ok') {
        Swal.fire({
          title: 'UPS!!!',
          text: 'Tuvimos un problema o:   ',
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

    }, err => {
      //console.log('error:   ' + err);
    })
  }*/

}
