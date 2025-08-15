import { Component, OnInit, ViewChild} from '@angular/core';
import Swal from 'sweetalert2';
import { RiskService } from '../../../../_services/risk.service';
import { Router } from '@angular/router';
import { MatPaginator } from '@angular/material/paginator';

@Component({
  selector: 'app-add-risk-int',
  templateUrl: './add-risk-int.component.html',
  styleUrls: ['./add-risk-int.component.scss'],
})
export class AddRiskIntComponent implements OnInit {
  titlePage: string = ''
  blocked: boolean;
  banderaNuevoRegistro: boolean;
  banderaValidacionRegistro: boolean;
  idTipoRiesgoSeleccionado:String;
  descripcion :String;
  datosguardar: any;//datos guardados al momento de ingresar un riesgo
  funcion :String;
  es_riesgo_sdi: any;
  esriesgosel: string;
  user: any;
  listTipoRiesgo : any[];
  data: any;
  codigoTipoRiesgoSeleccionado:any;
  tipoTipoRiesgoSeleccionado:any;
  emailResponsableSeleccionado:any;

  /* datos para el envio del mail*/
  datamail: any;
  datafromlocal: any;

  constructor( public riskService: RiskService, public router: Router) { }


  ngOnInit(): void {
    this.esriesgosel = '';
    this.data = JSON.parse(localStorage.getItem('currentStoreUser'));
    //console.log(this.data);
    this.user = this.data.detailUsers[0].username+" - "+this.data.detailUsers[0].fullName;
    this.getTipoRiesgos();
  }

  nuevoRegistro(){
    this.banderaNuevoRegistro = true;
    this.descripcion='';
    this.idTipoRiesgoSeleccionado='';
    this.codigoTipoRiesgoSeleccionado='';
    this.tipoTipoRiesgoSeleccionado='';
    this.emailResponsableSeleccionado='';
  }

  cancelar(){
    this.banderaNuevoRegistro = false;
  }

  guardarRiesgo(): void {
    if ( this.descripcion=="" || this.idTipoRiesgoSeleccionado=="" || this.descripcion.length<5) {      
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
          esRiesgo:"0",
          user: this.user,
          es_riesgo_sdi: this.es_riesgo_sdi,
          estado:"ING",
          idTipoRiesgo:"RO-"+this.codigoTipoRiesgoSeleccionado+"-",
          id_riesgo_cabecera:""
        };
        let correoRegistrador:String=this.data.detailUsers[0].email;
        //let correoRegistrador:String="cjarro@crea.fin.ec";
        //console.log("resgistrador"+this.data.detailUsers[0].email);
        //console.log("resgistrador"+this.emailResponsableSeleccionado);
  
        this.riskService.savepartX(this.datosguardar).subscribe(resp => {
          //this.enviarMail(this.tipoTipoRiesgoSeleccionado+' - '+this.descripcion,correoRegistrador);
          
          this.enviarMail(this.tipoTipoRiesgoSeleccionado+' - '+this.descripcion,correoRegistrador);
          this.enviarMail(this.tipoTipoRiesgoSeleccionado+' - '+this.descripcion,this.emailResponsableSeleccionado);

          Swal.fire({
            icon: 'success',
            title: 'BUEN TRABAJO',
            text: 'Riesgo cargado con éxito',
            timer: 4000,
          });
          this.router.navigate(['boards/82/riesgosintegrales']);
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

  enviarMail(descripcionRiesgo, mail) {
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


  getTipoRiesgos(){
    this.riskService.getTipoRiesgos().subscribe(resp => {      
      this.listTipoRiesgo = resp.jsonArray;
      let index:number=0;
      for (let x of this.listTipoRiesgo){
        if(x.codigo=='SI'){
          this.listTipoRiesgo.splice(index, 1);          
        }
        index++;
      }
    }   
    , err => {
      //console.log(err);
    })
  }

  seleccionTipoRiesgo(){
    for (let x of this.listTipoRiesgo){
      if(String(x.id)==this.idTipoRiesgoSeleccionado){
        this.codigoTipoRiesgoSeleccionado=x.codigo_tipo;
        this.tipoTipoRiesgoSeleccionado=x.tipo;
        this.emailResponsableSeleccionado=x.email;
        
      }
    }
  }

}
