import { Component, OnInit, ViewChild } from '@angular/core';
import Swal from 'sweetalert2';
import { RiskService } from '../../../../_services/risk.service';
import { Router } from '@angular/router';
import { MatPaginator } from '@angular/material/paginator';
import { MessageService } from 'primeng/api';
import { environment } from '../../../../../../../environments/environment';
import * as moment from 'moment';
import { addDays } from '@fullcalendar/angular';

@Component({
  selector: 'app-list-ing-seg-inf',
  templateUrl: './list-ing-seg-inf.component.html',
  styleUrls: ['./list-ing-seg-inf.component.scss']
})
export class ListIngSegInfComponent implements OnInit {

  listrie: any[];
  data: any;
  @ViewChild(MatPaginator) paginator: MatPaginator

  listaDetalleRiesgoAnalizado: any;

  evento: any;
  descTipRiesgo: any;
  esRiesgo: any;
  estado: any;
  idTipoRiesgo: any;
  id_riesgo_cabecera: any;
  observacion: any;
  es_riesgo_sdi: any;
  user: any;

  constructor(public riskService: RiskService, public router: Router, private messageService: MessageService) { }

  ngOnInit(): void {
    this.getlistaIngresados("SI");
  }

  abrirFormulario(riesgo: any) {

    /*this.evento= riesgo.evento_riesgo;
    this.descTipRiesgo= riesgo.desc_tipo_riesgo;
    this.esRiesgo="1";
    this.user= riesgo.usuario;
    this.es_riesgo_sdi=this.es_riesgo_sdi;    
    this.idTipoRiesgo=riesgo.id_tipo_riesgo;
    this.id_riesgo_cabecera=riesgo.id_riesgo_cabecera;
    this.observacion="";*/
    localStorage.setItem('riesgo', JSON.stringify(riesgo));
    this.router.navigate(['boards/92/validacionRiesgoSeg/']);
  }

  getlistaIngresados(valRisk) {
    this.riskService.getlistRiesgosIngresados(valRisk, "").subscribe(resp => {
      this.listrie = resp.jsonArray;
    }
      , err => {
        console.log(err);
      })
  }

}
