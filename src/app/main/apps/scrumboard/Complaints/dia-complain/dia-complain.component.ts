import { Component, Inject, OnInit } from '@angular/core';
import { Validators, FormGroup, FormBuilder } from '@angular/forms';
import { Subject } from 'rxjs';
import { RiskService } from '../../../_services/risk.service';
import Swal from "sweetalert2";
import { MatTableDataSource } from '@angular/material/table';
import { SelectionModel } from '@angular/cdk/collections';
import { Router } from '@angular/router';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { EditComplainComponent } from '../Edit-Acciones/edit-complain.component';
import { ToolsComponent } from '../../../tools/tools.component';
import { environment } from 'src/environments/environment';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { DatePipe } from '@angular/common';

export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}

var ELEMENT_DATA: PeriodicElement[] = [];

@Component({
  selector: 'app-dia-complain',
  templateUrl: './dia-complain.component.html',
  styleUrls: ['./dia-complain.component.scss']
})

export class DiaComplainComponent implements OnInit {
  displayedColumns: string[] = ['Descripcion', 'select'];
  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
  selection = new SelectionModel<PeriodicElement>(true, []);
  form: FormGroup;
  horizontalStepperStep1: FormGroup;
  horizontalStepperStep2: FormGroup;
  horizontalStepperStep3: FormGroup;
  horizontalStepperStep4: FormGroup;
  isLinear = true;
  private _unsubscribeAll: Subject<any>;
  tiporiesgos: any[];
  partesint: any[];
  factores: any[];
  tiporiesgoop: any[];
  tiporiesgoopdet: any[];
  listaactividades: any[];
  listQuejasResp: any[];
  dataAccionRealizada: any[];
  datafromlocal: any;

  imgList: any = [];
  img1: any;
  fileToUpload: File = null;
  uploading: boolean;
  nombreimg: any;
  id_culminar: string;
  atiempo: any = null;
  solucion: string = null;
  file_adjunto:string = null;
  data: { id_queja_cabecera: string; id_accion: string; solucion: string; url: string; id_resp_usuario:string, otros_desc:string};
  id_accion: string;
  id_queja_cabecera: string;
  datamail: any;
  correoprincipal: any;
  correoproceso: any;
  bloquearboton: boolean = false;
  mostrarOtros: boolean = false;

  fechaActual: Date = new Date();
  currentUser: any;


  nombreCli: string;
  cedula: string;
  celular: string;
  desc_resp: string;
  correoCli: string;
  correoResp: String;
  correosNotif: String;

  constructor(private _formBuilder: FormBuilder, public riskService: RiskService,
    public router: Router,
    public dialogRef: MatDialogRef<DiaComplainComponent>,
    public parent: EditComplainComponent,
    public tools: ToolsComponent,
    @Inject(MAT_DIALOG_DATA) public dato: any,
    private authenticationService: AuthenticationService,
    private datePipe: DatePipe
  ) {
    this.bloquearboton = false;
  }

  ngOnInit(): void {
    this.getMails();
    const data = localStorage.getItem('id_queja_cabecera');
    this.id_queja_cabecera = data;
    const data2 = localStorage.getItem('id_accion');
    this.id_accion = data2;
    this.listQuejasResp = JSON.parse(localStorage.getItem('respQuejas'));
    this.dataAccionRealizada = JSON.parse(localStorage.getItem("accion"));

    this.listQuejasResp = this.listQuejasResp.filter(x => x.id!='2'); //filtrar para quitar la opción 2
    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
    this.getMailResp();

    //console.log(this.currentUser);

    //console.log('llega data resp;', this.listQuejasResp);

    this.nombreCli = localStorage.getItem('nombre');
    this.celular = localStorage.getItem('celular');
    this.correoCli = localStorage.getItem('correo');

    this.horizontalStepperStep1 = this._formBuilder.group({
      mao: ['', Validators.required],
      solucion: ['', Validators.required],
      btRespQueja: ['', Validators.required],
      obs_cliente:[''],
    });
    
    this.horizontalStepperStep1.get('solucion').setValue(this.dataAccionRealizada["solucion"]);
    this.file_adjunto = this.dataAccionRealizada["url"];
  }

  clickInputFile() {
    let input = document.getElementById("imageQuest");
    input.click();
  }

  renderImage(e) {
    let reader = new FileReader();
    var specialChars = "#%&*:<>?/{|}áéíóúñÁÉÍÓÚÑ";
    const archivo = e.target.files[0];
    this.imgList[0] = archivo;
    console.log("Arhivo Sel:",this.imgList[0]);
    for (var i = 0; i < e.target.files.length; i++) {
      var file = e.target.files[i];
      var name = file.name;
      for (var j = 0; j < specialChars.length; j++) {
          if (name.indexOf(specialChars[j]) > -1) {
              alert("Special Characters [ # % & * : < > ? / { | } ] are not allowed in the file name \n\n\n" + name);
              e.preventDefault();
              break;
              return;
          }
  
      }
    }

    //reader.readAsDataURL(e.target.result);
    file.arrayBuffer().then((arrayBuffer) => {
      const blob = new Blob([new Uint8Array(arrayBuffer)], {type: file.type });
      //console.log(blob);
      reader.readAsDataURL(blob);
    });

    this.fileToUpload = this.imgList[0];
    this.pushimagen(this.imgList[0], 0);
    this.img1 = this.imgList[0].name;
    this.file_adjunto = this.img1;
    setTimeout(() => {
      let img = <HTMLDivElement>document.querySelector(".img-default");
      img.style.backgroundImage = `url(${reader.result})`
    }, 300);
  }

  pushimagen(data, index = 0) {
    this.uploading = true;
    const promise = new Promise((resolve, reject) => {
      try {
        this.riskService.postFile(data, environment.server + "/score/upload");
      } 
      catch (e) {
      }
    });
    return promise;
  }

  guardar() {
    this.bloquearboton = true;
    this.solucion = this.horizontalStepperStep1.get('solucion').value;
    var id_resp = "";

    this.cedula = this.dato.identificacion;

    /*if (this.horizontalStepperStep1.get('btRespQueja').value){
      id_resp = this.horizontalStepperStep1.get('btRespQueja').value; 
      console.log(id_resp);
      this.desc_resp = this.listQuejasResp.filter(t => t.id == id_resp)[0].descripcion;
      this.desc_resp = id_resp == '3'? this.horizontalStepperStep1.get('obs_cliente').value : this.desc_resp;
    }
    else {
      this.tools.msjAlert('error', 'No ha seleccionado una respuesta al cliente');
      this.bloquearboton = false;
      return;
    }*/
    
    if (!this.img1) {
      this.tools.msjAlert('error', 'No se ha cargado una imagen');
      this.bloquearboton = false;
      return;
    }

    if (this.solucion.trim() != '') {
      //console.log('YUA NO ES NULL')
      this.data = {
        id_queja_cabecera: this.id_queja_cabecera,
        id_accion: this.id_accion,
        solucion: this.solucion.trim(),
        url: this.img1,
        id_resp_usuario: id_resp,
        otros_desc: this.desc_resp
      }
      console.log('Datos a guardar: ', this.data);
      this.riskService.savepart4Complain(this.data).subscribe(resp => {
        if (resp.responseCode == 'Ok') {
          this.tools.msjAlert('ok', 'Solución cargada con éxito');
          if (resp.responseMessage == "Queja actualizada correctamente") {
            this.router.navigate(['boards/' + localStorage.getItem('idproceso')]);
          }
          this.dialogRef.close();
        }
        else {
          this.tools.msjAlert('error', 'Algo salio mal:   ');
        }
      }, err => {
      });
      this.bloquearboton = false;
    }
    else {
      this.tools.msjAlert('error',  'Al parecer no has ingresado respaldo:   ');
      this.bloquearboton = false;
    }
  }

  getMails() {
    this.riskService.getMails().subscribe(resp => {
      if (resp.responseCode == 'Ok') {
        //console.log('Datos:', resp.json.correos);
        this.correoprincipal = resp.json.correos;
        /*    */
      } else {
        /*  */
      }
    }, err => {
      //console.log('error:   ' + err);
    })
  }

  getMailProcesos(id,suc) {

    this.riskService.getMailProcesos(id,suc).subscribe(resp => {
      if (resp.responseCode == 'Ok') {
        this.correoproceso = resp.json.correos
        //console.log('ESTA ES LA LISTA DE SERVICIOS', this.correoproceso)
      } else {

      }
    }, err => {
      //console.log('error:   ' + err);

    })
  }

  getMailsNotificacion(id,suc) {

    this.riskService.getMailsNotificacion(id,suc).subscribe(resp => {
      if (resp.responseCode == 'Ok') {
        this.correosNotif = resp.json.correos
        //console.log('ESTA ES LA LISTA DE SERVICIOS', this.correoproceso)
      } else {

      }
    }, err => {
      //console.log('error:   ' + err);

    })
  }

  getMailResp() {
    this.correoResp = this.currentUser.email;
    if(!environment.production) this.correoResp="rvelastegui@crea.fin.ec";
  }

  enviar(id) {
    //console.log('ENTRA A ENVIAR NOTIFICACIONES')
    var body = 'Se han actualizado las acciones de la queja del socio: '+this.cedula +' - ' + this.nombreCli + '.';
    body = body + '<br>Correo: '+ this.correoCli; 
    body = body + '<br>Celular: '+ this.celular; 
    body = body + '<br>POR FAVOR REVISAR EN EL SISTEMA.';

    var to = this.correoprincipal;
    if(!environment.production) to="rvelastegui@crea.fin.ec";

    this.datamail = {
      asunto: 'NOTIFICACION DE CUMPLIMIENTO DE ACCIONES DE QUEJAS',
      bodymail: body,
      from_mail: '',
      to_mail: to,
      imagen_encabezado: '',
      titulo: 'SIC: Quejas',
      nombreempresa: '',
      paginaweb: '',
      emailcon: '',
      adjunto: ''
    };
    this.tools.sendMail(this.datamail);
  }


  enviarFinal(id, texto) {
    console.log('ENTRA A ENVIAR NOTIFICACIONES',this.correoproceso)

    var body = 'Se ha solucionado la queja del socio: '+this.cedula +' - ' + this.nombreCli + '.';
    body = body + '<br>Correo: '+ this.correoCli; 
    body = body + '<br>Celular: '+ this.celular; 
    body = body + '<br>Respuesta: "'+ texto + '"'; 
    body = body + '<br>POR FAVOR REVISAR EN EL SISTEMA.';

    this.datamail = {
      asunto: 'NOTIFICACION SOLUCION DE QUEJA',
      bodymail: body,
      from_mail: '',
      to_mail: this.correoproceso,
      imagen_encabezado: '',
      titulo: 'SIC: Quejas',
      nombreempresa: '',
      paginaweb: '',
      emailcon: '',
      adjunto: ''


    };


    this.riskService.sendmail(this.datamail).subscribe(resp => {
      //console.log('Correctro:', resp);
      if (resp.responseMessage == 'Ok') {


       /*  Swal.fire({
          icon: 'success',
          title: 'BUEN TRABAJO',
          text: 'Se ha enviado un correo a: ' + this.datamail.to_mail,
          timer: 4000,
          onOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer)
            toast.addEventListener('mouseleave', Swal.resumeTimer)
            var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
            zippi.play();
          }

          //footer: '<a href>Why do I have this issue?</a>'
        }); */




      } else {
        Swal.fire({
          title: 'UPS!!!',
          text: 'Tuvimos un problema para enviar el correo:   ',
          timer: 5000,
          timerProgressBar: true,
          position: 'bottom-end',
          onOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer)
            toast.addEventListener('mouseleave', Swal.resumeTimer)
            var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
            zippi.play();
          }
        })


      }

    }, err => {
      //console.log('error:   ' + err);
    })



  }

  
  changeRespQueja(e){
    if (e.value == "3") this.mostrarOtros = true;
    else this.mostrarOtros =  false;
    //this.sendWhatsapp();
  }

  /*sendWhatsapp(){
    var data = {"template":"reclamos_usuarios",
                "datos": this.nombreCli + "; " + this.desc_resp,
                "tipomsj":"1",
                "cel": this.celular
    };

    /*var data = {"template":"reclamos_usuarios",
    "datos":"Juan Solano; prueba",
    "tipomsj":"1",
    "cel": "0983709153"
    };
    console.log('Datos a enviar: ', data);
    this.tools.sendWhatsapp(data);
  }*/

  sendWhatsapp(){
    var data = {};

    /*data = {"template":"reclamos_usuarios",
                "datos": this.nombreCli + "; Su queja ha sido solucionada con éxito",
                "tipomsj":"1",
                "cel": this.celular
    };*/

    //Nuevo formato para whatsapp --- 06/07/2022 ---
    data = {
      "canal": "3",
      "origen": "SIC-QUEJAS",
      "template": "reclamos_usuarios",
      "tipoBusqueda": "CEDULA",
      "filtro": this.dato.identificacion,
      "celular" : this.celular,
      "listVariables": [
          {
              "text": this.removeAccents(this.nombreCli.toLowerCase()).toUpperCase()
          },
          {
              "text": "Su queja ha sido solucionada con exito"
          }
      ]
    };

    /*var data = {"template":"reclamos_usuarios",
    "datos":"Juan Solano; prueba",
    "tipomsj":"1",
    "cel": "0983709153"
    };*/
    console.log('Datos a enviar: ', data);
    this.tools.sendWhatsapp(data);
  }

  /*sendCorreoCli() {
    //console.log('ENTRA A ENVIAR NOTIFICACIONES')
    this.datamail = {
      asunto: 'NOTIFICACION DE RESPUESTA A SU QUEJA',
      bodymail: '<p>Estimad@ soci@: <b>' +  this.nombreCli + '</b></p> <br><br><br><b>' + this.desc_resp + '</b><br><br>',
      from_mail: '',
      to_mail: this.correoCli,
      imagen_encabezado: '',
      titulo: '',
      nombreempresa: '',
      paginaweb: 'SI',
      emailcon: '',
      adjunto: ''
    };
    this.tools.sendMail(this.datamail);
  }*/

  sendCorreoCli() {
    //console.log('ENTRA A ENVIAR NOTIFICACIONES')
    this.datamail = {
      asunto: 'NOTIFICACION DE RESPUESTA A SU QUEJA',
      bodymail: '<p>Estimad@ soci@: <b>' +  this.nombreCli + '</b></p> <br><br><br><b>Su queja ha sido finalizada con éxito</b><br><br>',
      from_mail: '',
      to_mail: this.correoCli,
      imagen_encabezado: '',
      titulo: '',
      nombreempresa: '',
      paginaweb: 'SI',
      emailcon: '',
      adjunto: ''
    };
    this.tools.sendMail(this.datamail);
  }

  sendCorreoResp() {
    //console.log('ENTRA A ENVIAR NOTIFICACIONES')
    var body = '<p>Estimad@: Se solucionó la queja del soci@ <b>' + this.cedula +' - ' + this.nombreCli + '</b>.';
    body = body + '<br>Correo: '+ this.correoCli; 
    body = body + '<br>Celular: '+ this.celular; 
    body = body + '</p><br><br><br>Respuesta: <b>"'+ this.desc_resp + '"</b>'; 
    body = body + '<br>Solucionado por: <b>"'+ this.currentUser.fullName + '"</b>'; 
    body = body + '<br>Fecha: <b>"'+ this.datePipe.transform(this.fechaActual, "yyyy-MM-dd HH:mm:ss") + '"</b>'; 
    body = body + '<br>POR FAVOR REVISAR EN EL SISTEMA.';

    var to = this.correoResp;
    if(environment.production){}
    else { to = to + ",rvelastegui@crea.fin.ec"; }

    this.datamail = {
      asunto: 'NOTIFICACION DE RESPUESTA DE LA QUEJA',
      bodymail: body,
      from_mail: '',
      to_mail: to,
      imagen_encabezado: '',
      titulo: '',
      nombreempresa: '',
      paginaweb: 'SI',
      emailcon: '',
      adjunto: ''
    };
    this.tools.sendMail(this.datamail);
  }

  sendCorreosNotif(texto) {
    console.log('ENTRA A ENVIAR NOTIFICACIONES',this.correosNotif)

    var body = '<p>Estimad@: Se solucionó la queja del soci@ <b>' + this.cedula +' - ' + this.nombreCli + '</b>.';
    body = body + '<br>Correo: '+ this.correoCli; 
    body = body + '<br>Celular: '+ this.celular; 
    body = body + '</p><br><br><br>Respuesta: <b>"'+ texto + '"</b>'; 
    body = body + '<br>POR FAVOR REVISAR EN EL SISTEMA.';

    var to = this.correosNotif;
    if(environment.production){}
    else { to = to + ",rvelastegui@crea.fin.ec"; }

    this.datamail = {
      asunto: 'NOTIFICACION DE FINALIZACION DE QUEJA',
      bodymail: body,
      from_mail: '',
      to_mail: to,
      imagen_encabezado: '',
      titulo: 'SIC: Quejas',
      nombreempresa: '',
      paginaweb: '',
      emailcon: '',
      adjunto: ''
    };
    this.tools.sendMail(this.datamail);
  }

  removeAccents = (str) => {
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  } 

}
