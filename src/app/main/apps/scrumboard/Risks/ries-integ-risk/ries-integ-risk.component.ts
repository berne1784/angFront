import { Component, OnInit, ViewEncapsulation, AfterViewInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { fuseAnimations } from "src/@fuse/animations";
import { RiskService } from '../../../_services/risk.service';

@Component({
  selector: "app-ries-integ-risk",
  templateUrl: "./ries-integ-risk.component.html",
  styleUrls: ["./ries-integ-risk.component.scss"],

  encapsulation: ViewEncapsulation.None,
  animations: fuseAnimations,
})
export class RiesIntegRiskComponent implements OnInit {

  boards: any[];
  padre: any;
  hijos: any[];
  hijos2: any[] = [];
  rolData: any;
  data: any;
  bandera: boolean = true;

  constructor(private activatedRoute: ActivatedRoute,
    public riskService: RiskService
  ) { }

  async ngOnInit(): Promise<void> {
    this.rolData = JSON.parse(localStorage.getItem('currentStoreUser'));
    let cargo = await this.getCargo(this.rolData.detailUsers[0].username);
    console.log(cargo);
    //console.log(this.rolData);
    //console.log('cargo'+this.rolData.detailUsers[0].cargo);

    //if (this.rolData.detailUsers[0].cargo == 'DIRECTOR DE RIESGOS INTEGRALES' || this.rolData.detailUsers[0].cargo == 'OFICIAL DE CUMPLIMIENTO') {
    if (cargo == 'DIRIG' || cargo == 'OFCUM') {
      console.log("solo directores");
      this.boards = [
        {
          id: "82",
          name: "RIESGOS INTEGRALES",
          uri: "riesgosintegrales",
          icon: "broken_image",
          settings: {
            color: "fuse-dark",
            subscribed: true,
            cardCoverImages: false,
          },
          image: "",
          orden: "1",
          idPadre: "RIE",
          bandera: true
        },
        {
          id: "87",
          name: "REGISTRO DE EVENTO DE RIESGO",
          uri: "registroRiesgoInt",
          icon: "add_circle_outline",
          settings: {
            color: "fuse-dark",
            subscribed: true,
            cardCoverImages: false,
          },
          image: "",
          orden: "1",
          idPadre: "82",
          bandera: false
        },
        {
          id: "88",
          name: "VALIDACION DE EVENTOS DE RIESGO",
          uri: "validacionRiesgoInt",
          icon: "check_circle_outline",
          settings: {
            color: "fuse-dark",
            subscribed: true,
            cardCoverImages: false,
          },
          image: "",
          orden: "2",
          idPadre: "82",
          bandera: false
        },
      ];
      //} else if (this.rolData.detailUsers[0].cargo == 'ANALISTA DE RIESGOS INTEGRALES' || this.rolData.detailUsers[0].cargo == 'ANALISTA DE CUMPLIMIENTO' || this.rolData.detailUsers[0].cargo == 'ASISTENTE DE CUMPLIMIENTO' || this.rolData.detailUsers[0].cargo == 'ANALISTA DE RIESGOS') {
    } else if (cargo == 'ANCUM' || cargo == 'ASICU' || cargo == 'ANARI' || cargo == 'ANRIG' || cargo == 'ASRIG') {
      console.log("solo analistas");
      this.boards = [
        {
          id: "82",
          name: "RIESGOS INTEGRALES",
          uri: "riesgosintegrales",
          icon: "broken_image",
          settings: {
            color: "fuse-dark",
            subscribed: true,
            cardCoverImages: false,
          },
          image: "",
          orden: "1",
          idPadre: "RIE",
          bandera: true
        },
        {
          id: "87",
          name: "REGISTRO DE EVENTO DE RIESGO",
          uri: "registroRiesgoInt",
          icon: "add_circle_outline",
          settings: {
            color: "fuse-dark",
            subscribed: true,
            cardCoverImages: false,
          },
          image: "",
          orden: "1",
          idPadre: "82",
          bandera: false
        },
        {
          id: "88",
          name: "VALIDACION DE EVENTOS DE RIESGO",
          uri: "validacionRiesgoInt",
          icon: "check_circle_outline",
          settings: {
            color: "fuse-dark",
            subscribed: true,
            cardCoverImages: false,
          },
          image: "",
          orden: "2",
          idPadre: "82",
          bandera: false
        },
        {
          id: "89",
          name: "IDENTIFICACION DE EVENTOS DE RIESGO",
          uri: "identificacionRiesgoInt",
          icon: "reorder",
          settings: {
            color: "fuse-dark",
            subscribed: true,
            cardCoverImages: false,
          },
          image: "",
          orden: "2",
          idPadre: "82",
          bandera: false
        },
        {
          id: "90",
          name: "ANALISIS Y VALORACION DE EVENTOS DE RIESGO",
          uri: "analisisRiesgoInt",
          icon: "assessment",
          settings: {
            color: "fuse-dark",
            subscribed: true,
            cardCoverImages: false,
          },
          image: "",
          orden: "3",
          idPadre: "82",
          bandera: false
        },
        {
          id: "100",
          name: "REEVALUACION DE EVENTO DE RIESGO",
          uri: "reevaluarRiesgoInt",
          icon: "autorenew",
          settings: {
            color: "fuse-dark",
            subscribed: true,
            cardCoverImages: false,
          },
          image: "",
          orden: "4",
          idPadre: "82",
          bandera: false
        },
      ];
    } else {
      console.log("todos");
      this.boards = [
        {
          id: "82",
          name: "RIESGOS INTEGRALES",
          uri: "riesgosintegrales",
          icon: "broken_image",
          settings: {
            color: "fuse-dark",
            subscribed: true,
            cardCoverImages: false,
          },
          image: "",
          orden: "1",
          idPadre: "RIE",
          bandera: true
        },
        {
          id: "87",
          name: "REGISTRO DE EVENTO DE RIESGO",
          uri: "registroRiesgoInt",
          icon: "add_circle_outline",
          settings: {
            color: "fuse-dark",
            subscribed: true,
            cardCoverImages: false,
          },
          image: "",
          orden: "1",
          idPadre: "82",
          bandera: false
        },
      ];
    }
    /*this.boards = [
      {
        id: "82",
        name: "RIESGOS INTEGRALES",
        uri: "riesgosintegrales",
        icon: "broken_image",
        settings: {
          color: "fuse-dark",
          subscribed: true,
          cardCoverImages: false,
        },
        image: "",
        orden: "1",
        idPadre: "RIE",
        bandera:true
      },
      {
        id: "87",
        name: "REGISTRO DE EVENTO DE RIESGO",
        uri: "registroRiesgoInt",
        icon: "add_circle_outline",
        settings: {
          color: "fuse-dark",
          subscribed: true,
          cardCoverImages: false,
        },
        image: "",
        orden: "1",
        idPadre: "82",
        bandera:false
      },
      {
        id: "88",
        name: "VALIDACION DE EVENTOS DE RIESGO",
        uri: "validacionRiesgoInt",
        icon: "check_circle_outline",
        settings: {
          color: "fuse-dark",
          subscribed: true,
          cardCoverImages: false,
        },
        image: "",
        orden: "2",
        idPadre: "82",
        bandera:false
      },
      {
        id: "89",
        name: "IDENTIFICACION DE EVENTOS DE RIESGO",
        uri: "identificacionRiesgoInt",
        icon: "reorder",
        settings: {
          color: "fuse-dark",
          subscribed: true,
          cardCoverImages: false,
        },
        image: "",
        orden: "3",
        idPadre: "82",
        bandera:false
      },
      {
        id: "90",
        name: "ANALISIS Y VALORACION DE EVENTOS DE RIESGO",
        uri: "analisisRiesgoInt",
        icon: "assessment",
        settings: {
          color: "fuse-dark",
          subscribed: true,
          cardCoverImages: false,
        },
        image: "",
        orden: "4",
        idPadre: "82",
        bandera:false
      },
      {
        id: "100",
        name: "REEVALUACION DE EVENTO DE RIESGO",
        uri: "reevaluarRiesgoInt",
        icon: "autorenew",
        settings: {
          color: "fuse-dark",
          subscribed: true,
          cardCoverImages: false,
        },
        image: "",
        orden: "5",
        idPadre: "82",
        bandera:false
      },
    ];*/

    this.data = this.activatedRoute.snapshot.paramMap.get("boardUri");
    //console.log("ESTOS SON LOS BOARDS");
    //console.log(this.boards);

    this.hijos = this.boards.filter((t) => t.idPadre == "82");
    //console.log("estos es el regresar hijoS:  ", this.hijos);
    this.hijos2.push({
      icon: "arrow_back",
      id: "QUE",
      idPadre: "RIE",
      image: "",
      name: "REGRESAR",
      orden: "",
      uri: "RIE",
    });
  }

  /*getCargo(usuario: string): string {
    let cargo: string = '';
    this.riskService.getCargosPorUsuario(usuario).subscribe(resp => {
      cargo = resp.jsonArray[0].cargo;
    }
      , err => {
        console.log(err);
      });
    return cargo;
  }*/
  getCargo(usuario: string): Promise<string> {
    return new Promise((resolve, reject) => {
      this.riskService.getCargosPorUsuario(usuario).subscribe(
        resp => resolve(resp.jsonArray[0].cargo),
        err => reject(err)
      );
    });
  }



}