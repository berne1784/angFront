import { Component, OnInit, ViewChild} from '@angular/core';
import Swal from 'sweetalert2';
import { RiskService } from '../../../../_services/risk.service';
import { Router } from '@angular/router';
import { MatPaginator } from '@angular/material/paginator';
import { FormGroup, Validators, FormBuilder, FormControl } from '@angular/forms';

const data = {};
@Component({
  selector: 'app-add-risk-seg',
  templateUrl: './add-risk-seg.component.html',
  styleUrls: ['./add-risk-seg.component.scss']
})
export class AddRiskSegComponent implements OnInit {
  
  banderaNuevoRegistro: boolean;
  descripcion :String;
  //tipo :String ="Seguridad de la información";
  datosguardar: any;//datos guardados al momento de ingresar un riesgo
  funcion :String;
  es_riesgo_sdi: any;
  esriesgosel: string;
  user: any;
  listrie: any[];
  data: any;
  idTipoRiesgoSeleccionado:String;
  tipoTipoRiesgoSeleccionado:any;
  emailResponsableSeleccionado:any;
  listTipoRiesgo : any[];


  listaSubprocesos: any;
  idSubProcesoSeleccionado: any;
  subProcesoSeleccionado: any;
  procesoSeleccionado: any;
  tipoProcesoSeleccionado: any;
  lineaProcesoSeleccionado: any;
  responsableProcesoSeleccionado: any;

  form1: FormGroup;
  fieldsActivos = [{ id: 'act1', label: '', value: ''}];
  currentfieldsActivo: number;
  banderaActivo: boolean=true;
  activoSeleccionado: any;
  listaActivos: any;
  listaGuardarActivos:any;


  

  fieldsVulnerabilidades = [{ id: 'vul1', label: '', value: ''}];
  currentfieldsVulnerabilidades: number;
  banderaVulnerabilidades: boolean=true;
  vulnerabilidadesSeleccionado: any;
  listaVulnerabilidades: any;
  listaGuardarVulnerabilidades:any;

  fieldsAmenazas = [{ id: 'ame1', label: '', value: ''}];
  currentfieldsAmenazas: number;
  banderaAmenazas: boolean=true;
  amenazasSeleccionado: any;
  listaAmenazas: any;
  listaGuardarAmenazas:any;

  /* datos para el envio del mail*/
  datamail: any;
  datafromlocal: any;

  constructor( public riskService: RiskService, public router: Router,private _formBuilder: FormBuilder) { }


  ngOnInit(): void {
    this.esriesgosel = '';
    this.data = JSON.parse(localStorage.getItem('currentStoreUser'));
    //console.log(this.data);
    this.user = this.data.detailUsers[0].username+" - "+this.data.detailUsers[0].fullName;    
  }

  initForms(){
    this.form1 = this._formBuilder.group({
      descripcion_riesgo: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(200)]],
    });
    this.fieldsActivos.forEach(x => {
      this.form1.addControl(x.id, new FormControl({value: x.value, disabled: true}))
    });
    this.fieldsVulnerabilidades.forEach(x => {
      this.form1.addControl(x.id, new FormControl({value: x.value, disabled: true}))
    });
    this.fieldsAmenazas.forEach(x => {
      this.form1.addControl(x.id, new FormControl({value: x.value, disabled: true}))
    });
  }

  nuevoRegistro(){
    this.getListaActivosInformacion();
    this.getDatosIdentificacionSubproceso();
    this.getlistVya();

    this.currentfieldsActivo=1;
    this.fieldsActivos = [{ id: 'act1', label: '', value: ''}];
    this.activoSeleccionado='';

    this.currentfieldsVulnerabilidades=1;
    this.fieldsVulnerabilidades = [{ id: 'vul1', label: '', value: ''}];
    this.vulnerabilidadesSeleccionado='';

    this.currentfieldsAmenazas=1;
    this.fieldsAmenazas = [{ id: 'ame1', label: '', value: ''}];
    this.amenazasSeleccionado='';

    this.initForms();
    this.banderaNuevoRegistro = true;
    this.descripcion='';
    this.idTipoRiesgoSeleccionado='';
    this.tipoTipoRiesgoSeleccionado='';
    this.emailResponsableSeleccionado='';

    this.idSubProcesoSeleccionado='';
    this.subProcesoSeleccionado='';
    this.procesoSeleccionado='';
    this.tipoProcesoSeleccionado='';
    this.lineaProcesoSeleccionado='';
    this.responsableProcesoSeleccionado='';

    this.getTipoRiesgos();
  }

  cancelar(){
    this.banderaNuevoRegistro = false;
  }

  guardarRiesgo(): void {

    this.listaGuardarActivos=[];

    let banderaGuardarActivos:boolean = false;

    this.fieldsActivos.forEach(x => {
      this.listaGuardarActivos.push(this.form1.get(x.id).value)
      if(this.form1.get(x.id).value==''){
        banderaGuardarActivos=true;
      }
    });

    this.listaGuardarVulnerabilidades=[];

    let banderaGuardarVulnerabilidades:boolean = false;

    this.fieldsVulnerabilidades.forEach(x => {
      this.listaGuardarVulnerabilidades.push(this.form1.get(x.id).value)
      if(this.form1.get(x.id).value==''){
        banderaGuardarVulnerabilidades=true;
      }
    });

    this.listaGuardarAmenazas=[];

    let banderaGuardarAmenazas:boolean = false;

    this.fieldsAmenazas.forEach(x => {
      this.listaGuardarAmenazas.push(this.form1.get(x.id).value)
      if(this.form1.get(x.id).value==''){
        banderaGuardarAmenazas=true;
      }
    });


    if (this.descripcion=="" || this.descripcion.length<3 || this.subProcesoSeleccionado=="" || banderaGuardarActivos || banderaGuardarVulnerabilidades || banderaGuardarAmenazas) {      
      Swal.fire({
        icon: 'warning',
        title: 'Oops...',
        text: 'Al parecer no has completado la información necesaria, por favor revisa los campos requeridos',
        timer: 4000
      });

    } else {

        this.datosguardar = {
          evento: this.descripcion,
          descTipRiesgo: this.tipoTipoRiesgoSeleccionado,
          esRiesgo:"1",
          user: this.user,
          es_riesgo_sdi: this.es_riesgo_sdi,
          estado:"ING",
          idTipoRiesgo:"SI-SIN-",
          id_riesgo_cabecera:"",
          observacion:"",
          descripcion_riesgo:"",
          id_pro:"",
          desc_subproceso:this.subProcesoSeleccionado,
          desc_proceso:this.procesoSeleccionado,
          tipo_proceso:this.tipoProcesoSeleccionado,
          resp_proceso:this.responsableProcesoSeleccionado,
          linea_negocio:this.lineaProcesoSeleccionado,
          id_clasificacion:"",
          desc_clasificacion1:"",
          desc_clasificacion2:"",
          desc_clasificacion3:"",
          factor_riesgo:"",
          deriva_riesgo:"",
          tipo_afectacion:"",
          obser_documentacion:"",
          obser_legislacion:"",
          obser_capacidad:"",
          partes_afectadas:"",
          causas:"",
          consecuencias:"",
          objetivos:"",
          tipoVA:"",
          amenaza:"",
          vulnerabilidad:"",
          activoInformacion:"",
          activos:this.listaGuardarActivos,
          amenazas:this.listaGuardarAmenazas,
          vulnerabilidades:this.listaGuardarVulnerabilidades,
          seguridadInformacion:"SI"
        };
        let correoRegistrador:String=this.data.detailUsers[0].email;
        //let correoRegistrador:String="cjarro@crea.fin.ec";
        //console.log("resgistrador"+this.data.detailUsers[0].email);
        //console.log("resgistrador"+this.emailResponsableSeleccionado);
        //this.riskService.savepartX(this.datosguardar).subscribe(resp => {
        this.riskService.almacenamientoIdentificacion(this.datosguardar).subscribe(resp => {
          
          
          //this.enviarMail(this.tipoTipoRiesgoSeleccionado+' - '+this.descripcion,correoRegistrador);
          //this.enviarMail(this.tipoTipoRiesgoSeleccionado+' - '+this.descripcion,correoRegistrador);
          //this.enviarMail(this.tipoTipoRiesgoSeleccionado+' - '+this.descripcion,this.emailResponsableSeleccionado);
          Swal.fire({
            icon: 'success',
            title: 'BUEN TRABAJO',
            text: 'Riesgo cargado con éxito',
            timer: 4000,
          });
          this.router.navigate(['boards/83/seguridadinformacion']);
        }, err => {
          Swal.fire({
            title: 'Error',
            text: 'Ha ocurrido un error al almacenar:   ' + err,
            toast: true,
            position: 'bottom-end',
            showConfirmButton: false,
            timer: 2000,
            timerProgressBar: true,
          })
        })
        
    }

  }

  getDatosIdentificacionSubproceso(){
    this.riskService.getDatosIdentificacionSubproceso().subscribe(resp => {      
      this.listaSubprocesos = resp.jsonArray;    
    }   
    , err => {
      console.log(err);
    })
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

  enviarMail(descripcionRiesgo,email) {
    //console.log('ENTRA A ENVIAR NOTIFICACIONES')
    //console.log(this.correoproceso)
    //var body = 'Se ha asignado una queja del socio:' + this.datafromlocal.identificacion + ' - ' + this.datafromlocal.nombres + ' como responsable a su proceso.';
    var body = 'Se le notifica que se ha ingresado el riesgo "'+descripcionRiesgo+'" por el usuario ( '
    +this.data.detailUsers[0].username+' - '+this.data.detailUsers[0].fullName+' ) para la correspondiente validación.';

    body = body + '<br>Correo: '+this.data.detailUsers[0].email;
    body = body + '<br>Por favor revisar en el sistema.';
    this.datamail = {
      asunto: 'NOTIFICACION DE REGISTRO DE EVENTO DE RIESGO',
      bodymail: body,
      from_mail: 'comunicacion@crea.fin.ec',
      to_mail: email,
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


  getTipoRiesgos(){
    this.riskService.getTipoRiesgos().subscribe(resp => {      
      this.listTipoRiesgo = resp.jsonArray;
      let index:number=0;
      for (let x of this.listTipoRiesgo){
        if(x.codigo=='SI'){
          this.tipoTipoRiesgoSeleccionado=x.tipo;
          this.emailResponsableSeleccionado=x.email;
        }else{
          this.listTipoRiesgo.splice(index, 1);
        }
        index++;
      }      
    }   
    , err => {
      //console.log(err);
    })
  }


  agregacampo(step) {
    if (step == 1) {
      if(this.activoSeleccionado!=''){
        if(this.currentfieldsActivo==1 && this.banderaActivo==true){
          //console.log("entro a if y true")          
          this.fieldsActivos.splice(this.currentfieldsActivo - 1);
          this.form1.removeControl('act' + this.currentfieldsActivo);
          this.fieldsActivos.push({ id: 'act' + this.currentfieldsActivo, label: 'actnueva', value: this.activoSeleccionado});
          this.form1.addControl('act' + this.currentfieldsActivo, new FormControl({value: this.activoSeleccionado, disabled: true}));
          //console.log("ffffffff"+JSON.stringify(this.fieldsObjetivos));
        }else{
          
          let banderaExistente: boolean = false;
          this.fieldsActivos.forEach(x => {
            if(this.form1.get(x.id).value==this.activoSeleccionado){
              banderaExistente=true;
            }
          });
           if (banderaExistente){
              Swal.fire({
                icon: 'warning',
                title: 'Oops...',
                text: 'El activo informatico seleccionado ya esta agregado.',
                timer: 4000
              });
           }else{
              this.currentfieldsActivo += 1;
              this.fieldsActivos.push({ id: 'act' + this.currentfieldsActivo, label: 'actnueva', value: this.activoSeleccionado});
              this.form1.addControl('act' + this.currentfieldsActivo, new FormControl({value: this.activoSeleccionado, disabled: true}));
           }
        }
        this.banderaActivo=false;
      }else{
        Swal.fire({
          icon: 'warning',
          title: 'Oops...',
          text: 'Para agregar un activo informatico primero tiene que seleccionarlo.',
          timer: 4000
        });
      }
    } else if(step==2){
      if(this.vulnerabilidadesSeleccionado!=''){
        if(this.currentfieldsVulnerabilidades==1 && this.banderaVulnerabilidades==true){
          //console.log("entro a if y true")          
          this.fieldsVulnerabilidades.splice(this.currentfieldsVulnerabilidades - 1);
          this.form1.removeControl('vul' + this.currentfieldsVulnerabilidades);
          this.fieldsVulnerabilidades.push({ id: 'vul' + this.currentfieldsVulnerabilidades, label: 'vulnueva', value: this.vulnerabilidadesSeleccionado});
          this.form1.addControl('vul' + this.currentfieldsVulnerabilidades, new FormControl({value: this.vulnerabilidadesSeleccionado, disabled: true}));
          //console.log("ffffffff"+JSON.stringify(this.fieldsObjetivos));
        }else{
          
          let banderaExistente: boolean = false;
          this.fieldsVulnerabilidades.forEach(x => {
            if(this.form1.get(x.id).value==this.vulnerabilidadesSeleccionado){
              banderaExistente=true;
            }
          });
           if (banderaExistente){
              Swal.fire({
                icon: 'warning',
                title: 'Oops...',
                text: 'La vulnerabilidad seleccionada ya esta agregada.',
                timer: 4000
              });
           }else{
              this.currentfieldsVulnerabilidades += 1;
              this.fieldsVulnerabilidades.push({ id: 'vul' + this.currentfieldsVulnerabilidades, label: 'vulnueva', value: this.vulnerabilidadesSeleccionado});
              this.form1.addControl('vul' + this.currentfieldsVulnerabilidades, new FormControl({value: this.vulnerabilidadesSeleccionado, disabled: true}));
           }
        }
        this.banderaVulnerabilidades=false;
      }else{
        Swal.fire({
          icon: 'warning',
          title: 'Oops...',
          text: 'Para agregar una vulnerabilidad primero tiene que seleccionarla.',
          timer: 4000
        });
      }
    }else if(step==3){
      if(this.amenazasSeleccionado!=''){
        if(this.currentfieldsAmenazas==1 && this.banderaAmenazas==true){
          //console.log("entro a if y true")          
          this.fieldsAmenazas.splice(this.currentfieldsAmenazas - 1);
          this.form1.removeControl('ame' + this.currentfieldsAmenazas);
          this.fieldsAmenazas.push({ id: 'ame' + this.currentfieldsAmenazas, label: 'amenueva', value: this.amenazasSeleccionado});
          this.form1.addControl('ame' + this.currentfieldsAmenazas, new FormControl({value: this.amenazasSeleccionado, disabled: true}));
          //console.log("ffffffff"+JSON.stringify(this.fieldsObjetivos));
        }else{
          
          let banderaExistente: boolean = false;
          this.fieldsAmenazas.forEach(x => {
            if(this.form1.get(x.id).value==this.amenazasSeleccionado){
              banderaExistente=true;
            }
          });
           if (banderaExistente){
              Swal.fire({
                icon: 'warning',
                title: 'Oops...',
                text: 'La amenaza seleccionada ya esta agregado.',
                timer: 4000
              });
           }else{
              this.currentfieldsAmenazas += 1;
              this.fieldsAmenazas.push({ id: 'ame' + this.currentfieldsAmenazas, label: 'amenueva', value: this.amenazasSeleccionado});
              this.form1.addControl('ame' + this.currentfieldsAmenazas, new FormControl({value: this.amenazasSeleccionado, disabled: true}));
           }
        }
        this.banderaAmenazas=false;
      }else{
        Swal.fire({
          icon: 'warning',
          title: 'Oops...',
          text: 'Para agregar una amenaza primero tiene que seleccionarla.',
          timer: 4000
        });
      }
    }
  }

  deletecampo(step) {
    if (step == 1) {
      if (this.currentfieldsActivo > 0) {
        if (step == 1) {
          this.fieldsActivos.splice(this.currentfieldsActivo - 1);
          this.form1.removeControl('act' + this.currentfieldsActivo)
          this.currentfieldsActivo -= 1;
          if (this.currentfieldsActivo==0){
            this.banderaActivo=true;
          }
        }
      }    
    }else if(step == 2){
      if (this.currentfieldsVulnerabilidades > 0) {
        if (step == 2) {
          this.fieldsVulnerabilidades.splice(this.currentfieldsVulnerabilidades - 1);
          this.form1.removeControl('vul' + this.currentfieldsVulnerabilidades)
          this.currentfieldsVulnerabilidades -= 1;
          if (this.currentfieldsVulnerabilidades==0){
            this.banderaVulnerabilidades=true;
          }
        }
      } 
    }else if(step == 3){
      if (this.currentfieldsAmenazas > 0) {
        if (step == 3) {
          this.fieldsAmenazas.splice(this.currentfieldsAmenazas - 1);
          this.form1.removeControl('ame' + this.currentfieldsAmenazas)
          this.currentfieldsAmenazas -= 1;
          if (this.currentfieldsAmenazas==0){
            this.banderaAmenazas=true;
          }
        }
      } 
    }
  }

  getListaActivosInformacion(){
    this.riskService.getInventarioSI(data).subscribe(async resp => {
      //console.log('Datos:', resp);
      if (resp.error = 'Ok') {        
        this.listaActivos =resp.data.registros;
      } else {
        console.log('error')
      }
    }, err => {
    })
  }

  getlistVya() {      
    this.riskService.getlistVulnerabilidadesAmenazas('').subscribe(resp => {      
      this.listaVulnerabilidades = resp.jsonArray;   
      //this.listaAmenazas = resp.jsonArray;
      let lista = [];
      for (let x of resp.jsonArray){
        lista.push(x.descripcion_ame);
      } 
      let listaSinDuplicados = Array.from(new Set(lista));
      this.listaAmenazas=listaSinDuplicados;
      //console.log(this.listaAmenazas);

    }   
    , err => {
      console.log(err);
    })
  }


}
