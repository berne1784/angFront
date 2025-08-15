import { Component, OnInit, ViewEncapsulation } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { fuseAnimations } from "src/@fuse/animations";

@Component({
  selector: "app-gestion-risk",
  templateUrl: "./gestion-risk.component.html",
  styleUrls: ["./gestion-risk.component.scss"],
  encapsulation: ViewEncapsulation.None,
  animations: fuseAnimations,
})
export class GestionRiskComponent implements OnInit {
  boards: any[];
  padre: any;
  hijos: any[];
  hijos2: any[] = [];
  data: any;
  bandera:boolean=true;

  constructor(private activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.boards = [
      {
        id: "80",
        name: "GESTION DE RIESGOS",
        uri: "RIE",
        icon: "manage_search",
        settings: {
          color: "fuse-dark",
          subscribed: true,
          cardCoverImages: false,
        },
        image: "",
        orden: "1",
        idPadre: "gestionriesgos",
        bandera:true
      },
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
        idPadre: "80",
        bandera:false
      },
      {
        id: "83",
        name: "SEGURIDAD DE LA INFORMACION",
        uri: "seguridadinformacion",
        icon: "broken_image",
        settings: {
          color: "fuse-dark",
          subscribed: true,
          cardCoverImages: false,
        },
        image: "",
        orden: "2",
        idPadre: "80",
        bandera:false
      },
    ];

    this.data = this.activatedRoute.snapshot.paramMap.get("boardUri");
    console.log("este es el id", this.data);
    console.log("ESTOS SON LOS BOARDS");
    console.log(this.boards);

    this.hijos = this.boards.filter((t) => t.idPadre == "80");
    console.log("estos es el regresar hijoS:  ", this.hijos);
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
