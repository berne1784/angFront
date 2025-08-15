import { Component, Injectable, OnInit } from '@angular/core';
import { ValidationErrors } from '@angular/forms';
import Swal from "sweetalert2";
import { RiskService } from '../_services/risk.service';

@Component({
  selector: 'app-tools',
  templateUrl: './tools.component.html',
  styleUrls: ['./tools.component.scss']
})

@Injectable({
  providedIn: 'root'
})

export class ToolsComponent implements OnInit {
  //public riskService: RiskService

  constructor(public riskService: RiskService) { }

  ngOnInit(): void {
  }

  msjAlert(tipo = 'ok', msj,) {
    Swal.fire({
      icon: tipo == "ok" ? 'success' : "warning" ? 'warning': 'error',
      title: tipo == "ok" ? 'BUEN TRABAJO' : "warning" ? 'Nota' : 'Error',
      text: msj,
      timer: tipo == "warning" ? 4000: 3000,
      onOpen: (toast) => {
        toast.addEventListener('mouseenter', Swal.stopTimer)
        toast.addEventListener('mouseleave', Swal.resumeTimer)
        //var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
        //zippi.play();
      }
      //footer: '<a href>Why do I have this issue?</a>'
    });
  }

  sendMail(dataMail, callBack = null){
    this.riskService.sendmail(dataMail).subscribe(resp => {
      if(resp.responseMessage=='Ok'){
        this.msjAlert('ok', 'Se ha enviado el email con éxito. Notificado a: '+ dataMail.to_mail);
        if (callBack) callBack;
        //this.router.navigate(['boards/'+localStorage.getItem('idproceso')]);  
      }else{
        this.msjAlert('ok', 'Tuvimos un problema para enviar email');
      }      
    }, err => {
      //console.log('error:   ' + err);
    })
  }

  inList(val, lista: any[]){
    return lista.some(e => e === val)
  }

  getErrorFormGroup(form){
    Object.keys(form.controls).forEach(key => {
      const controlErrors: ValidationErrors = form.get(key).errors;
      if (controlErrors != null) {
        Object.keys(controlErrors).forEach(keyError => {
         console.log('Key control: ' + key + ', keyError: ' + keyError + ', err value: ', controlErrors[keyError]);
        });
      }
    });
  }

  sendWhatsapp(data, callBack = null){
    /*var data = {"template":"reclamos_usuarios",
    "datos":"Juan Solano; prueba",
    "tipomsj":"1",
    "cel": "0983709153"
    };*/
    this.riskService.sendWhatsapp(data).subscribe(resp => {
      console.log('Datos WP:', resp);
      if (resp.codigo_respuesta == '200') {
        this.msjAlert('ok', 'Se ha notificado por whatsapp correctamente');
        if (callBack) callBack;
      } else {
        this.msjAlert('error', 'Ha ocurrido un problema al enviar whatsapp');
      }
    }, err => {
      this.msjAlert('error', 'Ha ocurrido un problema al enviar whatsapp');
    })
  }

  validarTexto(e, tipo = "n")
  {
    //console.log(e.charCode);
    if (tipo=="n")
    {
      if (e.charCode < 48 || e.charCode > 57) return false;
    }
    else{
      if (e.charCode < 48 || e.charCode > 57) return true;
      else return false;
    }      
  }
}
