import { Component, OnInit } from '@angular/core';
import { CreditoServicesService } from '../../services/credito-services.service';
import { ConfirmationService, MessageService } from 'primeng/api';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { SicService } from 'src/app/_services/sic.service';
import Swal from 'sweetalert2';
import * as moment from 'moment';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-reporte',
  templateUrl: './reportecred.component.html',
  styleUrls: ['./reportecred.component.scss']
})
export class ReportecredComponent implements OnInit {

  finicio: Date[] | undefined;
  ffin: Date[] | undefined;
  inicio: any;
  fin: any;

  constructor(private datePipe: DatePipe,
    private service: CreditoServicesService,
    private messageService: MessageService,
    private authenticationService: AuthenticationService,
    public SicService: SicService,) { }


  ngOnInit(): void {
  }

  generar() {
    console.log('finicio', this.finicio);
    if ((this.finicio!=undefined || this.finicio!=null) && (this.ffin!=undefined || this.ffin!=null)) {
      console.log('ffin', this.ffin);
      this.inicio = this.datePipe.transform(this.finicio, 'dd-MM-yyyy'),
      
      console.log('inicio', this.inicio);
      this.fin = this.datePipe.transform(this.ffin, 'dd-MM-yyyy'),
      
      this.service.getReportCredito(this.inicio, this.fin).subscribe(resp => {
        var curUser = this.authenticationService.currentUserValue;
        this.SicService.getResponseFile(resp.data,curUser.token).subscribe(respFile => {
        var filename = resp.data.substring(resp.data.lastIndexOf('/')+1);
        let binaryData = [];
        binaryData.push(respFile);
        let downloadLink = document.createElement('a');
        downloadLink.href = window.URL.createObjectURL(new Blob(binaryData, { type: 'blob' }));
        downloadLink.setAttribute('download', filename);
        downloadLink.click();
        });
      }, err => {
      })
    } else {
      this.message("Seleccione todos los datos para Generar el Reporte TC");
    }
  }

  message(msg) {
    Swal.fire({
      title: 'Advertencia.',
      text: msg,
      icon: 'warning',
      toast: false,
      position: 'bottom-end',
      showConfirmButton: false,
      timer: 2000,
      timerProgressBar: true,
      onOpen: (toast) => {
        toast.addEventListener('mouseenter', Swal.stopTimer)
        toast.addEventListener('mouseleave', Swal.resumeTimer)
        var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
        zippi.play();
      }
    })
  }

}
