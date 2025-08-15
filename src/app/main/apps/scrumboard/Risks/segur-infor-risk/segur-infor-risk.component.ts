import { Component, OnInit, ViewEncapsulation } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { fuseAnimations } from "src/@fuse/animations";

@Component({
  selector: 'app-segur-infor-risk',
  templateUrl: './segur-infor-risk.component.html',
  styleUrls: ['./segur-infor-risk.component.scss'],
  encapsulation: ViewEncapsulation.None,
  animations: fuseAnimations,
})
export class SegurInforRiskComponent implements OnInit {

  boards: any[];
  padre: any;
  hijos: any[];
  hijos2: any[] = [];
  data: any;
  bandera: boolean = true;
  rolData: any;

  constructor(private activatedRoute: ActivatedRoute) { }

  ngOnInit(): void {
    this.rolData = JSON.parse(localStorage.getItem('currentStoreUser'));
    console.log('username' + this.rolData.detailUsers[0].username);
    console.log('cargo' + this.rolData.detailUsers[0].cargo);

    if (this.rolData.detailUsers[0].cargo == 'DIRECTOR DE SEGURIDAD INTEGRAL' || this.rolData.detailUsers[0].cargo == 'ANALISTA DE SEGURIDAD DE LA INFORMACION' || this.rolData.detailUsers[0].cargo == 'ANALISTA DE SEGURIDAD DE LA INFORM 2') {
      console.log("solo directores");
      this.boards = [
        {
          id: "83",
          name: "",
          uri: "seguridadinformacion",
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
          id: "91",
          name: "REGISTRO DE EVENTO DE RIESGO",
          uri: "registroRiesgoSeg",
          icon: "add_circle_outline",
          settings: {
            color: "fuse-dark",
            subscribed: true,
            cardCoverImages: false,
          },
          image: "",
          orden: "1",
          idPadre: "83",
          bandera: false
        },
        {
          id: "104",
          name: "ANALISIS Y VALORACION DE EVENTOS DE RIESGO",
          uri: "listRiesgosSegInfIng",
          icon: "assessment",
          settings: {
            color: "fuse-dark",
            subscribed: true,
            cardCoverImages: false,
          },
          image: "",
          orden: "2",
          idPadre: "83",
          bandera: false
        },
        {
          id: "93",
          name: "PRETRATAMIENTO DE EVENTOS DE RIESGO",
          uri: "pretratamientoRiesgosSegInf",
          icon: "reorder",
          settings: {
            color: "fuse-dark",
            subscribed: true,
            cardCoverImages: false,
          },
          image: "",
          orden: "3",
          idPadre: "83",
          bandera: false
        },
        {
          id: "106",
          name: "TRATAMIENTO DE EVENTOS DE RIESGO",
          uri: "tratamientoRiesgosSegInf",
          icon: "reorder",
          settings: {
            color: "fuse-dark",
            subscribed: true,
            cardCoverImages: false,
          },
          image: "",
          orden: "3",
          idPadre: "83",
          bandera: false
        },
        {
          id: "94",
          name: "LISTADO RIESGOS FINALIZADOS",
          uri: "analisisRiesgoSeg",
          icon: "assessment",
          settings: {
            color: "fuse-dark",
            subscribed: true,
            cardCoverImages: false,
          },
          image: "",
          orden: "5",
          idPadre: "83",
          bandera: false
        },
        {
          id: "101",
          name: "REEVALUACION DE EVENTO DE RIESGO",
          uri: "reevaluarRiesgoSeg",
          icon: "autorenew",
          settings: {
            color: "fuse-dark",
            subscribed: true,
            cardCoverImages: false,
          },
          image: "",
          orden: "5",
          idPadre: "83",
          bandera: false
        },
        {
          id: "107",
          name: "REPORTE RIESGO",
          uri: "reporteRiesgosSegInf",
          icon: "autorenew",
          settings: {
            color: "fuse-dark",
            subscribed: true,
            cardCoverImages: false,
          },
          image: "",
          orden: "6",
          idPadre: "83",
          bandera: false
        },
      ];
    }

    if (this.rolData.detailUsers[0].cargo == 'DIRECTOR DE SEGURIDAD INTEGRAL' || this.rolData.detailUsers[0].cargo == 'DIRECTOR ADMINISTRATIVO' ||
      this.rolData.detailUsers[0].cargo == 'DIRECTOR DE ANALITICA Y DATOS' || this.rolData.detailUsers[0].cargo == 'DIRECTOR DE ASESORIA JURIDICA' ||
      this.rolData.detailUsers[0].cargo == 'DIRECTOR DE MARKETING' || this.rolData.detailUsers[0].cargo == 'DIRECDIRECTOR DE NEGOCIOS' ||
      this.rolData.detailUsers[0].cargo == 'DIRECTOR DE OPERACIONES' || this.rolData.detailUsers[0].cargo == 'DIRECTOR DE PLANIFICACION Y CALIDAD' ||
      this.rolData.detailUsers[0].cargo == 'DIRECTOR DE RIESGOS INTEGRALES (E)' || this.rolData.detailUsers[0].cargo == 'DIRECTOR DE SERVICIOS ELECTRONICOS' ||
      this.rolData.detailUsers[0].cargo == 'DIRECTOR DE TICS' || this.rolData.detailUsers[0].cargo == 'CONTADORA GENERAL' ||
      this.rolData.detailUsers[0].cargo == 'DIRECTOR FINANCIERO' || this.rolData.detailUsers[0].cargo == 'OFICIAL DE CUMPLIMIENTO' ||
      this.rolData.detailUsers[0].username == 'lsarmiento') {
      const newBoard = {
        id: "105",
        name: "CARGA DE EVIDENCIAS",
        uri: "cargaEvideSeg",
        icon: "backup",
        settings: {
          color: "fuse-dark",
          subscribed: true,
          cardCoverImages: false,
        },
        image: "",
        orden: "6",
        idPadre: "83",
        bandera: false
      }
      this.boards.push(newBoard);
    }

    this.data = this.activatedRoute.snapshot.paramMap.get("boardUri");
    //console.log("ESTOS SON LOS BOARDS");
    //console.log(this.boards);

    this.hijos = this.boards.filter((t) => t.idPadre == "83");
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


}