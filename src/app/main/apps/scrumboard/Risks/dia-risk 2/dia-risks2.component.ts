import { Component, OnInit } from '@angular/core';
import { Validators, FormGroup, FormBuilder, FormControl } from '@angular/forms';
import { Subject } from 'rxjs';
import { RiskService } from '../../../_services/risk.service';
import Swal from "sweetalert2";
import { MatTableDataSource } from '@angular/material/table';
import { SelectionModel } from '@angular/cdk/collections';
import { Router } from '@angular/router';
import { MatDialogRef } from '@angular/material/dialog';

export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}

var ELEMENT_DATA: PeriodicElement[] = [];

@Component({
  selector: 'app-dia-risks2',
  templateUrl: './dia-risks2.component.html',
  styleUrls: ['./dia-risks2.component.scss']
})

export class DiaRisks2Component implements OnInit {
  displayedColumns: string[] = ['id', 'actividades', 'fecha_cumplimiento', 'responsable'];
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
  listatratamiento: any[];
  datafromlocal: any;

  imgList: any = [];
  img1: any;
  fileToUpload: File = null;
  uploading: boolean;
  nombreimg: any;
  id_culminar: string;
  atiempo: any = null;

  dataSourceTrat: any;

  constructor(private _formBuilder: FormBuilder, public riskService: RiskService, public router: Router,
    public dialogRef: MatDialogRef<DiaRisks2Component>) { }

  ngOnInit(): void {
    const data = localStorage.getItem('id_culminarval');
    this.id_culminar = data;
    this.horizontalStepperStep1 = this._formBuilder.group({
      mao: ['', Validators.required],
      atiempo: ['', Validators.required],
    });


    this.riskService.getlistRiskTratamiento(this.id_culminar).subscribe(resp => {
      //console.log('Datos Tratamiento:', resp);
      this.listatratamiento = resp.jsonArray[2].tratamiento;
      console.log('Datos Tratamiento:', this.listatratamiento);
      this.dataSourceTrat = new MatTableDataSource<PeriodicElement>(this.listatratamiento);
    }, err => {
      //console.log('error:   ' + err);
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
        this.riskService.postFile(data, 'http://10.20.117.74:8080/serviciosenlinea/risks/upload');
      } catch (e) {
        reject();
      }
    });
    return promise;
  }


  guardar2() {
    this.riskService.cambioestadoUrl(this.id_culminar, 'VAL', this.img1, '0').subscribe(resp => {

      if (resp.responseMessage == 'Ok') {
        //console.log('Correctro:', resp);

        Swal.fire({
          icon: 'success',
          title: 'BUEN TRABAJO',
          text: 'Riesgo cargado con éxito',
          timer: 4000,
          onOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer)
            toast.addEventListener('mouseleave', Swal.resumeTimer)
            var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
            zippi.play();
          }

          //footer: '<a href>Why do I have this issue?</a>'
        });
        this.dialogRef.close();
      } else {

        Swal.fire({
          title: 'UPS!!!',
          text: 'Algo salio mal:   ',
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

  guardar() {
    this.atiempo = this.horizontalStepperStep1.get('atiempo').value;


    if (this.img1 == undefined || this.img1 == null || this.img1 == '') {
      Swal.fire({
        title: 'UPS!!!',
        text: 'Al parecer no has ingresado respaldo:   ',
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

    } else {



      if (this.atiempo != null || this.atiempo != '' || this.atiempo != 'undefined') {
        //console.log('YUA NO ES NULL')
        if (this.atiempo) {
          this.riskService.cambioestadoUrl(this.id_culminar, 'FIN', this.img1, '1').subscribe(resp => {

            if (resp.responseMessage == 'Ok') {
              //console.log('Correctro:', resp);

              Swal.fire({
                icon: 'success',
                title: 'BUEN TRABAJO',
                text: 'Riesgo cargado con éxito',
                timer: 4000,
                onOpen: (toast) => {
                  toast.addEventListener('mouseenter', Swal.stopTimer)
                  toast.addEventListener('mouseleave', Swal.resumeTimer)
                  var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
                  zippi.play();
                }

                //footer: '<a href>Why do I have this issue?</a>'
              });
              this.dialogRef.close();
            } else {

              Swal.fire({
                title: 'UPS!!!',
                text: 'Algo salio mal:   ',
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
        } else {
          this.riskService.cambioestadoUrl(this.id_culminar, 'FIN', this.img1, '0').subscribe(resp => {
            if (resp.responseMessage == 'Ok') {

              Swal.fire({
                icon: 'success',
                title: 'BUEN TRABAJO',
                text: 'Riesgo cargado con éxito',
                timer: 4000,
                onOpen: (toast) => {
                  toast.addEventListener('mouseenter', Swal.stopTimer)
                  toast.addEventListener('mouseleave', Swal.resumeTimer)
                  var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
                  zippi.play();
                }

                //footer: '<a href>Why do I have this issue?</a>'
              });
              this.dialogRef.close();



            } else {
              Swal.fire({
                title: 'UPS!!!',
                text: 'Algo salio mal:   ',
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
      } else {
        //console.log('aunnnn  ES NULL')
      }
    }
    //console.log('ESTA ES LA IMAGEEEEEEEEEEEEEEEEEEEEEEEEEEEEEN',this.img1)
    //console.log('A TIEMPOOOOOOOOOOOOOOOOOOOOOOO',this.atiempo);
    //console.log('A maoooooooooooooooooooooooooooooooo',this.horizontalStepperStep1.get('atiempo').value);

  }
}
