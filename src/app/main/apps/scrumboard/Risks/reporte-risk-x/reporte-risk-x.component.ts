import { Component, OnInit } from '@angular/core';
import { RiskService } from '../../../_services/risk.service';
import { Router } from '@angular/router';
import * as XLSX from 'xlsx';

@Component({
  selector: 'app-reporte-risk-x',
  templateUrl: './reporte-risk-x.component.html',
  styleUrls: ['./reporte-risk-x.component.scss'],
})

export class ReporteRiskXComponent implements OnInit {

  listrie: any[];
  valoresMapaCalor: any[];
  listTipoRiesgo: any[];
  idTipoRiesgoSeleccionado: String;
  tipoTipoRiesgoSeleccionado: any;

  data: any;
  codigoListarRiesgos: any;
  viewDialog: boolean = false;

  c11: any;
  c12: any;
  c13: any;
  c14: any;
  c15: any;

  c21: any;
  c22: any;
  c23: any;
  c24: any;
  c25: any;

  c31: any;
  c32: any;
  c33: any;
  c34: any;
  c35: any;

  c41: any;
  c42: any;
  c43: any;
  c44: any;
  c45: any;

  c51: any;
  c52: any;
  c53: any;
  c54: any;
  c55: any;

  constructor(public riskService: RiskService, public router: Router) { }

  async ngOnInit(): Promise<void> {

    this.data = JSON.parse(localStorage.getItem('currentStoreUser'));
    let cargo = await this.getCargo(this.data.detailUsers[0].username);
    console.log(this.data);
    //(this.data);
    //if (this.data.detailUsers[0].cargo == 'ANALISTA DE RIESGOS INTEGRALES' || this.data.detailUsers[0].cargo == 'ANALISTA DE RIESGOS') {
    if (cargo == 'ANARI' || cargo == 'ANRIG' || cargo == 'ASRIG') {
      //if(this.data.detailUsers[0].cargo=='ANALISTA DE DESARROLLO' ){
      this.codigoListarRiesgos = 'RIE';
      //} else if (this.data.detailUsers[0].cargo == 'OFICIAL DE CUMPLIMIENTO' || this.data.detailUsers[0].cargo == 'ANALISTA DE CUMPLIMIENTO' || this.data.detailUsers[0].cargo == 'ASISTENTE DE CUMPLIMIENTO') {
    } else if (cargo == 'ANCUM' || cargo == 'ASICU' || cargo == 'OFCUM') {
      //}else if(this.data.detailUsers[0].cargo=='ANALISTA DE DESARROLLO' ){
      this.codigoListarRiesgos = 'CUM';
      //} else if (this.data.detailUsers[0].cargo == 'ANALISTA DE SEGURIDAD DE LA INFORMACION' || this.data.detailUsers[0].cargo == 'DIRECTOR DE SEGURIDAD INTEGRAL') {
    } else if (cargo == 'ANSEG' || cargo == 'OSI' || cargo == 'DISEI') {

      this.codigoListarRiesgos = 'SEG';
      //} else if (this.data.detailUsers[0].cargo == 'DIRECTOR DE RIESGOS INTEGRALES') {
    } else if (cargo == 'DIRIG') {
      this.codigoListarRiesgos = 'TODO';
    }
    //this.codigoListarRiesgos='TODO';
    this.getRiesgoReporte(this.codigoListarRiesgos);
    this.getRiesgoMapaCalor(this.codigoListarRiesgos);
  }



  getRiesgoReporte(tipo) {
    this.riskService.getRiesgoReporte(tipo).subscribe(resp => {
      this.listrie = resp.jsonArray;
    }
      , err => {
        //console.log(err);
      })
  }

  getRiesgoMapaCalor(tipo) {
    this.riskService.getRiesgoMapaCalor(tipo).subscribe(resp => {
      this.valoresMapaCalor = resp.jsonArray;
      console.log(this.valoresMapaCalor);
    }
      , err => {
        //console.log(err);
      })
  }

  export(): void {
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.listrie);
    const workbook: XLSX.WorkBook = { Sheets: { 'data': worksheet }, SheetNames: ['data'] };

    let date: Date = new Date();
    let fileName: string = 'RIESGOS-' + date.getFullYear() + '-' + date.getMonth() + '-' + date.getDate() + '|' + date.getHours() + ':' + date.getMinutes() + ':' + date.getSeconds() + '.xlsx';
    XLSX.writeFile(workbook, fileName);
  }

  abrirFormulario() {
    for (let x of this.valoresMapaCalor) {
      this.c11 = x.c11
      this.c12 = x.c12
      this.c13 = x.c13
      this.c14 = x.c14
      this.c15 = x.c15

      this.c21 = x.c21
      this.c22 = x.c22
      this.c23 = x.c23
      this.c24 = x.c24
      this.c25 = x.c25

      this.c31 = x.c31
      this.c32 = x.c32
      this.c33 = x.c33
      this.c34 = x.c34
      this.c35 = x.c35

      this.c41 = x.c41
      this.c42 = x.c42
      this.c43 = x.c43
      this.c44 = x.c44
      this.c45 = x.c45

      this.c51 = x.c51
      this.c52 = x.c52
      this.c53 = x.c53
      this.c54 = x.c54
      this.c55 = x.c55
    }

    this.viewDialog = true;
  }

  cancelar() {
    this.viewDialog = false;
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
