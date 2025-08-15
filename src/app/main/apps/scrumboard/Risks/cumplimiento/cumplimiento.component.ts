import { Component, OnInit, ViewChild} from '@angular/core';
import Swal from 'sweetalert2';
import { RiskService } from '../../../_services/risk.service';
import { Router } from '@angular/router';
import { MatPaginator } from '@angular/material/paginator';
import { environment } from '../../../../../../environments/environment';

@Component({
  selector: 'app-cumplimiento',
  templateUrl: './cumplimiento.component.html',
  styleUrls: ['./cumplimiento.component.scss']
})
export class CumplimientoComponent implements OnInit {
  blocked: boolean;//datos guardados al momento de validar un riesgo

  listrie: any[];
  data: any;
  @ViewChild(MatPaginator) paginator: MatPaginator

  datamail: any;
  viewDialog: boolean = false;
  currentUser: any;

  datosGuardar: any;
  datosSeleccionadosCabecera: any;

  evento: any;
  descTipRiesgo: any;
  esRiesgo: any;
  estado: any;
  idTipoRiesgo: any;
  id_riesgo_cabecera: any;
  observacion: any;
  es_riesgo_sdi: any;
  user: any;
  id_riesgo_detalle:any;

  imgList: any = [];
  fileToUpload: File = null;
  img1: any;
  uploading: boolean;
  rangeDates: Date[];



  constructor( public riskService: RiskService, public router: Router,) { }
  
  ngOnInit(): void {
    
    this.data = JSON.parse(localStorage.getItem('currentStoreUser'));
    //console.log(this.data);
    this.getlistaRiesgosDetalleTratamiento(this.data.detailUsers[0].email);
    //this.getlistaRiesgosDetalleTratamiento('emosquera@crea.fin.ec');
  }

  abrirFormulario(riesgo : any) {
    //SETEO  DE VARIABLES DE CABECERA AL MOMENTO DE GUARDAR
    this.evento= riesgo.descripcion_riesgo;
    this.descTipRiesgo= riesgo.tipo_riesgo;
    this.esRiesgo="0";
    this.user= riesgo.usuario;
    this.estado=riesgo.estado;
    this.es_riesgo_sdi=this.es_riesgo_sdi;
    this.idTipoRiesgo=riesgo.cod_riesgo;
    this.id_riesgo_cabecera=riesgo.id_cabecera;
    this.id_riesgo_detalle=riesgo.id_detalle;
    this.img1="";
    this.viewDialog=true;

  }

  guardar() {
    if(this.img1==''){
      Swal.fire({
        icon: 'warning',
        title: 'Oops...',
        text: 'Al parecer no ha completado informacion necesaria',
        timer: 4000
      });
    }else{      

      this.datosGuardar = {
        evento: this.evento,
        descTipRiesgo: this.descTipRiesgo,
        esRiesgo:this.esRiesgo,
        user:this.user,
        es_riesgo_sdi:this.es_riesgo_sdi,
        estado:this.estado,
        idTipoRiesgo:this.idTipoRiesgo,
        id_cabecera:this.id_riesgo_cabecera,
        id_detalle:this.id_riesgo_detalle,
        url:this.img1,
        usuario_modificacion:this.data.detailUsers[0].username
      };

        console.log(JSON.stringify(this.datosGuardar));

        this.riskService.almacenamientoPlanAccion(this.datosGuardar).subscribe(resp => {
          //this.getlistaAnalizados("NO");
          Swal.fire({
            icon: 'success',
            title: 'BUEN TRABAJO',
            text: 'Ha realizado el Análisis y Tratamiento de evento de riesgo',
            timer: 4000
          });
          //this.getlistaRiesgosDetalleTratamiento(this.data.detailUsers[0].email);
          this.getlistaRiesgosDetalleTratamiento('emosquera@crea.fin.ec');
          //this.enviarMail();
        }, err => {
          Swal.fire({
            icon: 'warning',
            title: 'Oops...',
            text: err,
            timer: 4000
          });
        });
        this.viewDialog = false;
    }
  }

  cancelar(){
    this.viewDialog=false;
  }


  getlistaRiesgosDetalleTratamiento(email) {      
      this.riskService.getRiesgoDetalleTratamiento(email).subscribe(resp => {      
      this.listrie = resp.jsonArray;    
      console.log(JSON.stringify(this.listrie));
    }   
    , err => {
      console.log(err);
    })
  }

  clickInputFile() {
    let input = document.getElementById("imageQuest");
    input.click();
  }

  renderImage(e) {
    //console.log('entra aqui', 0)
    let reader = new FileReader();
    this.imgList[0] = e.target.files[0];
    reader.readAsDataURL(e.target.files[0]);
    this.fileToUpload = this.imgList[0];
    //this.nombreimg=this.fileToUpload[0].name;
    //this.fileToUpload
    console.log(this.fileToUpload);
    this.pushimagen(this.imgList[0], 0);
    this.img1 = this.imgList[0].name;
    setTimeout(() => {
      let img = <HTMLDivElement>document.querySelector(".img-default");
      img.style.backgroundImage = `url(${reader.result})`
    }, 300);
  }

  pushimagen(data, index = 0) {
    this.uploading = true;

    const promise = new Promise((resolve, reject) => {
      try {
        //http://127.0.0.1:8280/serviciosenlinea
        //http://10.20.117.74:8080/serviciosenlinea/risks/upload
        //`${environment.server}/risks/getReporte`
        this.riskService.postFile(data, `${environment.server}/risks/upload`);
      } catch (e) {
        reject();
      }
    });
    return promise;
  }

}
