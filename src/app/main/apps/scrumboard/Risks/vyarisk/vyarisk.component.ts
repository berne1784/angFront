import { Component, OnInit, ViewEncapsulation } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { fuseAnimations } from "src/@fuse/animations";

@Component({
  selector: 'app-vyarisk',
  templateUrl: './vyarisk.component.html',
  styleUrls: ['./vyarisk.component.scss'],
  encapsulation: ViewEncapsulation.None,
  animations: fuseAnimations,
})
export class VyariskComponent implements OnInit {

  boards: any[];
  padre: any;
  hijos: any[];
  hijos2: any[] = [];
  data: any;


  constructor(private activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.boards = [
      {
        id: "84",
        name: "VULNERABILIDADES Y AMENAZAS",
        uri: "RIE",
        icon: "broken_image",
        settings: {
          color: "fuse-dark",
          subscribed: true,
          cardCoverImages: false,
        },
        image: "",
        orden: "1",
        idPadre: "vya",
      },
      {
        id: "85",
        name: "CONSULTA",
        uri: "consultavya",
        icon: "search",
        settings: {
          color: "fuse-dark",
          subscribed: true,
          cardCoverImages: false,
        },
        image: "",
        orden: "1",
        idPadre: "84",
      },
      {
        id: "86",
        name: "MANTENIMIENTO",
        uri: "mantenimientovya",
        icon: "save",
        settings: {
          color: "fuse-dark",
          subscribed: true,
          cardCoverImages: false,
        },
        image: "",
        orden: "2",
        idPadre: "84",
      },
    ];

    this.data = this.activatedRoute.snapshot.paramMap.get("boardUri");
    //console.log("este es el id", this.data);
    //console.log("ESTOS SON LOS BOARDS");
    //console.log(this.boards);

    this.hijos = this.boards.filter((t) => t.idPadre == "84");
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
