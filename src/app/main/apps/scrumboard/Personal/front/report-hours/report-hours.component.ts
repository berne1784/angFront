import { Component, OnInit } from '@angular/core';
import { HoursServicesService } from '../../services/hours-services.service';
import { ConfirmationService, MessageService } from 'primeng/api';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { SicService } from 'src/app/_services/sic.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-report-hours',
  templateUrl: './report-hours.component.html',
  styleUrls: ['./report-hours.component.scss']
})
export class ReportHoursComponent implements OnInit {

  public files: any[] = [];
  
  //array varibales to store csv data
  lines = []; //for headings
  linesR = []; // for rows
  listTable: any[]=[];

  totalRecords: number = 0;
  loading: boolean;
  selectedObj: any;
  currentUser: any;
  disableBtnSave: boolean = false;

  constructor(
    private service: HoursServicesService,
    private messageService: MessageService,
    private authenticationService: AuthenticationService,
    public SicService: SicService,
  ) { }

  ngOnInit(): void {
    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
    
    
  }

  generar() {
    //console.log(this.selectedplan, this.selectedanio, this.selectedmes, this.selectedcondicion);
        //if (this.lineaForm.valid && this.anioform.valid && this.persform.valid && this.planform.valid) {
          this.service.getReport().subscribe(resp => {
            //window.open(resp.data, '_blank');
            var curUser = this.authenticationService.currentUserValue;
            this.SicService.getResponseFile(resp.data,curUser.token).subscribe(respFile => {
              //console.log("Reponse File",respFile);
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
        //} else {
          //this.message("Seleccione todos los datos para Generar el Reporte");
        //}
    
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



