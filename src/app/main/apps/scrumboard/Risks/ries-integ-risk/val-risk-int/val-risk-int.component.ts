import { Component, OnInit, ViewChild } from '@angular/core';
import Swal from 'sweetalert2';
import { RiskService } from '../../../../_services/risk.service';
import { Router } from '@angular/router';
import { MatPaginator } from '@angular/material/paginator';
import { MessageService } from 'primeng/api';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-val-risk-int',
  templateUrl: './val-risk-int.component.html',
  styleUrls: ['./val-risk-int.component.scss'],
  providers: [MessageService],
})
export class ValRiskIntComponent implements OnInit {

  datosguardarValidadcion: any;//datos guardados al momento de validar un riesgo
  es_riesgo_sdi: any;
  esriesgosel: string;
  user: any;
  listrie: any[];
  data: any;

  /* datos para el envio del mail*/
  datamail: any;
  datafromlocal: any;
  listTipoRiesgo: any[];
  emailUsuarioSeleccionado: any;
  listCorreos: any[];

  codigoListarRiesgos: any;

  constructor(public riskService: RiskService, public router: Router, private messageService: MessageService) { }


  async ngOnInit(): Promise<void> {


    this.esriesgosel = '';
    this.emailUsuarioSeleccionado = '';
    this.codigoListarRiesgos = '';
    this.data = JSON.parse(localStorage.getItem('currentStoreUser'));
    let cargo = await this.getCargo(this.data.detailUsers[0].username);
    //console.log(this.data);
    //if (this.data.detailUsers[0].cargo == 'DIRECTOR DE RIESGOS INTEGRALES') {
    if (cargo == 'DIRIG' || cargo == 'ANARI' || cargo == 'ANRIG' || cargo == 'ASRIG') {

      //if(this.data.detailUsers[0].cargo=='ANALISTA DE DESARROLLO' ){
      this.codigoListarRiesgos = 'RIE';
    } else if (cargo == 'ANCUM' || cargo == 'ASICU' || cargo == 'OFCUM') {
      //}else if(this.data.detailUsers[0].cargo=='ANALISTA DE DESARROLLO' ){
      this.codigoListarRiesgos = 'CUM';
    }

    this.getlist("NO", this.codigoListarRiesgos);

    //this.user = this.data.detailUsers[0].username;
  }

  getlist(valRisk, cod) {
    this.riskService.getlistRiskIngreados(valRisk, cod).subscribe(resp => {
      this.listrie = resp.jsonArray;
    }
      , err => {
        console.log(err);
      })
  }

  onChangeAprobar(riesgo: any) {
    riesgo.aprobar = !riesgo.aprobar;
    riesgo.rechazar = false;
  }

  onChangeRechazar(riesgo: any) {
    riesgo.aprobar = false;
    riesgo.rechazar = !riesgo.rechazar;
  }

  guardarRiesgoValidacion(riesgo: any) {

    this.datosguardarValidadcion = {};
    this.emailUsuarioSeleccionado = '';

    let comentarioAux: String = riesgo.comentario;

    if (riesgo.aprobar == true || riesgo.rechazar == true) {
      let valor;
      let usuario: string = '';
      usuario = riesgo.usuario;
      //console.log(usuario);
      let hasta: number = 0;
      hasta = (usuario.indexOf('-') - 2);
      //console.log(hasta);
      let usuarioAux: string = '';
      if (hasta <= 0) {
        usuarioAux = usuario;
      } else {
        for (let i = 0; i <= hasta; i++) {
          usuarioAux = usuarioAux + usuario.charAt(i);
        }
      }

      this.seleccionCorreo(usuarioAux);
      let correoAprobador: String = this.data.detailUsers[0].email;
      //let correoAprobador:String="cjarro@crea.fin.ec";
      //console.log("aprobador"+this.data.detailUsers[0].email);

      if (riesgo.aprobar == true) {
        this.datosguardarValidadcion = {
          evento: riesgo.evento_riesgo,
          descTipRiesgo: riesgo.desc_tipo_riesgo,
          esRiesgo: "0",
          user: riesgo.usuario,
          es_riesgo_sdi: this.es_riesgo_sdi,
          estado: "APROBADO",
          idTipoRiesgo: riesgo.id_tipo_riesgo,
          id_riesgo_cabecera: riesgo.id_riesgo_cabecera,
          observacion: ""
        };
        valor = 0;

        this.riskService.savepartX(this.datosguardarValidadcion).subscribe(resp => {
          this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Se ha realizado el registro' });
          this.getlist("NO", this.codigoListarRiesgos);
          this.enviarMail(valor, correoAprobador);
          this.enviarMail(valor, this.emailUsuarioSeleccionado);
          //console.log("----------"+this.emailUsuarioSeleccionado);
        }, err => {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Ha ocurrido un error al almacenar: ' + err });
        });
      } else {
        if (comentarioAux != "" && comentarioAux.length >= 5) {
          this.datosguardarValidadcion = {
            evento: riesgo.evento_riesgo,
            descTipRiesgo: riesgo.desc_tipo_riesgo,
            esRiesgo: "0",
            user: riesgo.usuario,
            es_riesgo_sdi: this.es_riesgo_sdi,
            estado: "RECHAZADO",
            idTipoRiesgo: riesgo.id_tipo_riesgo,
            id_riesgo_cabecera: riesgo.id_riesgo_cabecera,
            observacion: riesgo.comentario
          };
          valor = 1;

          this.riskService.savepartX(this.datosguardarValidadcion).subscribe(resp => {
            this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Se ha realizado el registro' });
            this.getlist("NO", this.codigoListarRiesgos);
            this.enviarMail(valor, correoAprobador);
            this.enviarMail(valor, this.emailUsuarioSeleccionado);
             //console.log("----------"+this.emailUsuarioSeleccionado);*/
          }, err => {
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Ha ocurrido un error al almacenar: ' + err });
          })

        } else {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'El campo Observaciones es requerido y debe tener un minumo de 20 caracteres' });
        }
      }

    } else {
      this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Error: Tiene que aprobar o rechazar el Riesgo' });
    }


  }

  enviarMail(id, email) {
    var body = '';
    if (id == 0) {
      body = 'Se notifica que el riesgo "' + this.datosguardarValidadcion.idTipoRiesgo + '" correspondiente a " '
        + this.datosguardarValidadcion.descTipRiesgo + ' - ' + this.datosguardarValidadcion.evento + '" será evaluado.';
    } else {
      body = 'Se notifica que el riesgo "' + this.datosguardarValidadcion.idTipoRiesgo + '" correspondiente a " '
        + this.datosguardarValidadcion.descTipRiesgo + ' - ' + this.datosguardarValidadcion.evento + '" fue rechazado debido a: "'
        + this.datosguardarValidadcion.observacion + '"';
    }

    this.datamail = {
      asunto: 'NOTIFICACION DE VALIDACION DE EVENTO DE RIESGO',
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

    this.riskService.sendmail(this.datamail).subscribe(resp => {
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

  seleccionCorreo(email) {
    this.riskService.getCorreoRegistrador(email).subscribe(resp => {
      this.listCorreos = resp.jsonArray;
      console.log(JSON.stringify(this.listCorreos));
      this.emailUsuarioSeleccionado = this.listCorreos[0].email;

    }
      , err => {
        //console.log(err);
      });
    console.log(this.emailUsuarioSeleccionado);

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
