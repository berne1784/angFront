import { Component, OnInit, ViewChild, ElementRef } from "@angular/core";
import { Table } from "primeng/table";
import Swal from "sweetalert2";
import { RiskService } from "../../../_services/risk.service";
import { Router } from "@angular/router";
import { MessageService } from "primeng/api";
import { finalize, first } from 'rxjs/operators';
import { MatPaginator } from '@angular/material/paginator';

@Component({
  selector: "app-mantenimientovya",
  templateUrl: "./mantenimientovya.component.html",
  styleUrls: ["./mantenimientovya.component.scss"],
  providers: [ MessageService]
})
export class MantenimientovyaComponent implements OnInit {
  titlePage: string = "MANTENIMIENTO VULNERABILIDADES Y AMENAZAS";
  //listEmpleados: Empleado[] = [];
  
  banderaNuevoRegistro: boolean;
  banderaEditarRegistro: boolean;
  listaVulneAme: any[];

  totalRecords: number = 0;
  codigo: string;
  tipo: string;
  vulnerabilidad: string;
  amenaza: string;
  user: any;

  funcion: String;
  datosguardar: any;
  listVya: any[];

  documents: any[];
  documentsAux: any[];
  selectedDocuments: any[];

  selectedObj: any;
  datosEditar: any;
  @ViewChild(MatPaginator) paginator: MatPaginator

  constructor(
    public riskService: RiskService,
    public router: Router,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    var data = JSON.parse(localStorage.getItem("currentStoreUser"));
    this.user = data.detailUsers[0].username;
  }

  nuevo() {
    //console.log("activa nuevo y validacion falso");
    this.banderaNuevoRegistro = true;
    this.banderaEditarRegistro = false;
    this.tipo = "";
    this.vulnerabilidad = "";
    this.amenaza = "";
  }

  editar() {
    //console.log("false nuevo y validacion true");
    this.getlistVya(this.user);
    this.banderaEditarRegistro = true;
    this.banderaNuevoRegistro = false;
  }

  cancelar() {
    this.banderaNuevoRegistro = false;
    this.banderaEditarRegistro = false;
  }

  guardar(): void {
    if (
      this.tipo === undefined ||
      this.tipo === undefined ||
      this.vulnerabilidad == "" ||
      this.vulnerabilidad == "" ||
      this.amenaza == "" ||
      this.amenaza == ""
    ) {
      Swal.fire({
        icon: "warning",
        title: "Oops...",
        text: "Al parecer no has completado la información necesaria, por favor revisa los campos requeridos",
        timer: 4000,
      });
    } else {
      this.datosguardar = {
        user: this.user,
        tipo: this.tipo,
        vulnerabilidad: this.vulnerabilidad,
        amenaza: this.amenaza,
      };

      //console.log("datos guardados" + this.datosguardar);

      this.riskService
        .almacenamientoVulnerabilidadesAmenazas(this.datosguardar)
        .subscribe(
          (resp) => {
            Swal.fire({
              icon: "success",
              title: "BUEN TRABAJO",
              text: "El registro se ha realizado con éxito",
              timer: 4000,
              onOpen: (toast) => {
                toast.addEventListener("mouseenter", Swal.stopTimer);
                toast.addEventListener("mouseleave", Swal.resumeTimer);
                var zippi = new Audio(
                  "http://static.woopra.com/sounds/notification.mp3"
                );
                zippi.play();
              },
            });
            this.router.navigate(["boards/86/mantenimientovya"]);
            this.cancelar();
          },
          (err) => {
            Swal.fire({
              title: "Error",
              text: "Ha ocurrido un error al almacenar:   " + err,
              toast: true,
              position: "bottom-end",
              showConfirmButton: false,
              timer: 2000,
              timerProgressBar: true,
              onOpen: (toast) => {
                toast.addEventListener("mouseenter", Swal.stopTimer);
                toast.addEventListener("mouseleave", Swal.resumeTimer);
                var zippi = new Audio(
                  "http://static.woopra.com/sounds/notification.mp3"
                );
                zippi.play();
              },
            });
          }
        );
    }
  }

  getlistVya(user) {      
    this.riskService.getlistVulnerabilidadesAmenazas(user).subscribe(resp => {      
      this.listVya = resp.jsonArray;
      //console.log(this.listVya);      
    }   
    , err => {
      console.log(err);
    })
  }

  editarVulnerabilidadAmenaza(vulnerabilidad : any) {
    if(vulnerabilidad.tipo!="" && vulnerabilidad.descripcion_vul!="" && vulnerabilidad.descripcion_ame!=""
    && vulnerabilidad.tipo.length>=5 && vulnerabilidad.descripcion_vul.length>=20 && vulnerabilidad.descripcion_ame.length>=20){
      this.datosEditar={};

      this.datosEditar = {
        id_riesgo_vul_ame:vulnerabilidad.id_riesgo_vul_ame,
        vulnerabilidad:vulnerabilidad.descripcion_vul,
        amenaza:vulnerabilidad.descripcion_ame,
        tipo:vulnerabilidad.tipo,
        user: this.user,
        estado:"EDITAR"
      };
      this.riskService.updateVulnerabilidadAmenaza(this.datosEditar).subscribe(resp => {
          this.messageService.add({severity:'success', summary: 'Success', detail:'Se ha editado el registro con exito'});
          this.getlistVya(this.user); 
        }, err => {
          this.messageService.add({severity:'error', summary: 'Error', detail:'Ha ocurrido un error al almacenar: '+err});
      });  
    }else{        
      this.messageService.add({severity:'error', summary: 'Error', detail:'Los campos son requeridos, el campo tipo requiere un minimo de 5 caracteres, los campos vulnerabilidad y amenaza requieren un minimo de 20 caracteres'});
    }   
  }

  eliminarVulnerabilidadAmenaza(vulnerabilidad: any) {
    //console.log("cancelar editar"+vulnerabilidad.id_riesgo_vul_ame);

      this.datosEditar={};

      this.datosEditar = {
        id_riesgo_vul_ame:vulnerabilidad.id_riesgo_vul_ame,
        vulnerabilidad:"",
        amenaza:"",
        tipo:"",
        user: this.user,
        estado:"DELETE"
      };           
      
      this.riskService.updateVulnerabilidadAmenaza(this.datosEditar).subscribe(resp => {
          this.messageService.add({severity:'success', summary: 'Success', detail:'Se ha eliminado el registro con exito'});
          this.getlistVya(this.user); 
        }, err => {
          this.messageService.add({severity:'error', summary: 'Error', detail:'Ha ocurrido un error al almacenar: '+err});
      });
  }

  clear(table: Table) {
    table.clear();
  }
  
}
