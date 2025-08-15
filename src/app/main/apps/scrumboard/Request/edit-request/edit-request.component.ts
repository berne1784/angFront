import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { DataBalanceService } from '../../databalance/Services/dataBalance.service';
import Swal from 'sweetalert2';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { DiaAprCyaReqComponent } from '../dia-apr-cya-req/dia-apr-cya-req.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-edit-request',
  templateUrl: './edit-request.component.html',
  styleUrls: ['./edit-request.component.scss']
})
export class EditRequestComponent implements OnInit {

  ingresoForm: FormGroup;
  startDate = new FormControl();
  dataGuardar: {};
  constructor(private _formBuilder: FormBuilder,
    public dataService: DataBalanceService,
    private datePipe: DatePipe,
    public router: Router,
    public dialog: MatDialog
  ) { }
  fecha_entrega = new FormControl();

  fecha_inicio = new FormControl();
  eshallazgo: boolean = false;


  tiposolicitudSelected: String = '0';
  listTipoSolicitud: any;

  fuenteSelected: String = '0';
  listFuente: any;


  tipoAccionSelected: String = '0';
  listTipoAccion: any;



  naturalezaSelected: String = '0';
  listNaturaleza: any;

  tipoHallazgoSelected: String = '0';
  listTipoHallazgo: any;


  areaSelected: String = '';
  listArea: any;

  riesgoporSelected: String = '';
  listriesgopor: any;

  cumplimientoSelected: String = '0';
  listCumplimiento: any;

  unidad_solicitante: any;

  imgList: any = [];
  img2: any = '';
  fileToUpload: File = null;
  uploading: boolean;
  respUpload: any;

  datafromlocal: string;
  data: any;
  dataInfo: any;
  user: any;

  id_requerimiento: any;
  img1: any;

  ngOnInit(): void {

    this.datafromlocal = localStorage.getItem('currentStoreUser');
    this.data = JSON.parse(this.datafromlocal);
    this.user = this.data.detailUsers[0].username

    const data = localStorage.getItem('detalleReqOR');
    this.dataInfo = JSON.parse(data);

    this.initForms();
    this.fillSelects();
  }

  loadInfoRequest() {

    this.dataService.getRequerimientosRiesgos(this.dataInfo.id).subscribe(resp => {

      if (resp.error = 'Ok') {
        console.log("Data>>>>>>>>>>>>>.....", resp);

        this.tiposolicitudSelected = resp.data.tipoSolicitud;
        this.ingresoForm.get('tipo_solicitud').setValue(this.tiposolicitudSelected);

        if (this.tiposolicitudSelected == '1') {

          this.agregahallazgo();
          this.eshallazgo = true;

          this.ingresoForm.get('recomendacion').setValue(resp.data.recomendacion);
          this.ingresoForm.get('estrategia').setValue(resp.data.estrategia);
          this.ingresoForm.get('entregable').setValue(resp.data.entregable);
          this.ingresoForm.get('numero_hallazgo').setValue(resp.data.nroHallazgo);
          this.ingresoForm.get('tipo_accion').setValue(resp.data.tipoAccion);
          this.ingresoForm.get('tipo_hallazgo').setValue(resp.data.tipoHallazgo);
          this.ingresoForm.get('naturaleza').setValue(resp.data.naturaleza);
        } else {

          this.deletehallazgo();
          this.eshallazgo = false;
        }

        let newDate = new Date(resp.data.fregistro);
        let newDateFI = new Date(resp.data.finicio);
        let newDateFE = new Date(resp.data.fentrega);
        this.startDate = new FormControl(newDate);
        this.fecha_inicio = new FormControl(newDateFI);
        this.fecha_entrega = new FormControl(newDateFE);

        this.areaSelected = resp.data.idUnidad;
        this.img1 = resp.data.anexo;
        this.ingresoForm.get('area_solicitada').setValue(this.areaSelected);
        this.cumplimientoSelected = resp.data.cumplimiento;
        this.ingresoForm.get('cumplimiento_normativo').setValue(this.cumplimientoSelected);
        this.ingresoForm.get('unidad_solicitante').setValue(resp.data.unidad);
        this.ingresoForm.get('criterio').setValue(resp.data.criterio);
        this.ingresoForm.get('codigo_norma').setValue(resp.data.norma);
        this.ingresoForm.get('fuente').setValue(resp.data.fuente);
        this.ingresoForm.get('descripcion').setValue(resp.data.descripcion);

      }
    }, err => {

    });

  }


  fillSelects() {
    this.dataService.getdataHallazgo().subscribe(resp => {
      console.log('esta es la respuesta:: ', resp)
      if (resp.error = 'Ok') {
        this.listTipoSolicitud = resp.data.tipoSolicitud;
        this.listFuente = resp.data.fuente;
        this.listTipoAccion = resp.data.tipoAccion;
        this.listNaturaleza = resp.data.naturalezaNoAccion;
        this.listTipoHallazgo = resp.data.tipoHallazgo;
        this.listCumplimiento = resp.data.cumplimientoNormativo;
        this.listArea = resp.data.areaSolicitada

        this.loadInfoRequest();

        this.dataService.getRiesgoOportunidad().subscribe(async resp => {
          if (resp.error = 'Ok') {
            console.log('Data>>>>>>>', resp);

            this.listriesgopor = resp.data.riesgoOportunidad;

          } else {
            console.log('error');
          }
        }, err => {

        });

      } else {
        console.log('errorrr')
      }
    }, err => {

    });


  }

  initForms() {
    this.ingresoForm = this._formBuilder.group({
      unidad_solicitante: ['', ''],
      tipo_solicitud: ['', ''],
      criterio: ['', ''],
      cumplimiento_normativo: ['', ''],
      area_solicitada: ['', ''],
      codigo_norma: ['', ''],
      anexo: ['', ''],
      fuente: ['', ''],
      descripcion: ['', ''],
      descripcionRO: ['', Validators.required],
      riesgopor: ['', Validators.required],

    });
  }


  agregahallazgo() {
    this.ingresoForm.addControl('numero_hallazgo', new FormControl('', Validators.required));
    //this.ingresoForm.addControl('fuente' , new FormControl(''));
    this.ingresoForm.addControl('tipo_accion', new FormControl('', Validators.required));
    this.ingresoForm.addControl('naturaleza', new FormControl('', Validators.required));
    this.ingresoForm.addControl('tipo_hallazgo', new FormControl('', Validators.required));
    this.ingresoForm.addControl('recomendacion', new FormControl('', Validators.required));
    this.ingresoForm.addControl('estrategia', new FormControl('', Validators.required));
    this.ingresoForm.addControl('entregable', new FormControl('', Validators.required));

    console.log('entra a ragregar los controles')

  }

  deletehallazgo() {
    this.ingresoForm.removeControl('numero_hallazgo');
    // this.ingresoForm.removeControl('fuente' );
    this.ingresoForm.removeControl('tipo_accion');
    this.ingresoForm.removeControl('naturaleza');
    this.ingresoForm.removeControl('tipo_hallazgo');
    this.ingresoForm.removeControl('recomendacion');
    this.ingresoForm.removeControl('estrategia');
    this.ingresoForm.removeControl('entregable');

    console.log('entra a remover los controles')
  }



  changeTipoSolicitud(e) {
    console.log('Entra en el cambio de solicitud:   ', e)

    if (e.value == 1) {

      this.agregahallazgo();
      this.eshallazgo = true;
    } else {

      this.deletehallazgo();
      this.eshallazgo = false;
    }
  }



  save() {
    console.log('ESTE ES EL FORM:   ', this.ingresoForm)

    if (this.ingresoForm.invalid) {
      Swal.fire({
        title: 'Error',
        text: 'Por favor ingresa los campos requeridos   ',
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

      });
      return;
    } else {

      this.dataGuardar = {
        id_requerimiento: this.dataInfo.id,
        id_riesgo_oportunidad: this.riesgoporSelected,
        obs_riesgo_oportunidad: this.ingresoForm.get('descripcionRO') == undefined ? '' : this.ingresoForm.get('descripcionRO').value,

      }

      console.log('Estos son los datos para guardar:   ', this.dataGuardar)


      this.dataService.saveRiesgoOportunidad(this.dataGuardar).subscribe(resp => {

        if (resp.error != "Error") {


          Swal.fire({
            icon: 'success',
            title: 'BUEN TRABAJO',
            text: 'Riesgos y Oportunidades cargado con éxito',
            timer: 4000,
            onOpen: (toast) => {
              toast.addEventListener('mouseenter', Swal.stopTimer)
              toast.addEventListener('mouseleave', Swal.resumeTimer)
              var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
              zippi.play();
            }

            //footer: '<a href>Why do I have this issue?</a>'
          });
        } else {
          Swal.fire({
            title: 'Error',
            text: 'Ha ocurrido un error al almacenar:   ' + resp.mensaje,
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
        this.router.navigate(['boards/' + localStorage.getItem('idproceso')]);
        /* this.router.navigate(['boards/']); */
        //this.router.navigate(['boards/'+localStorage.getItem('idproceso')]);
      }, err => {
        Swal.fire({
          title: 'Error',
          text: 'Ha ocurrido un error al almacenar:   ' + err,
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
        //console.log('error:   ' + err);

      });
    }

  }

  clickInputFile2() {
    let input = document.getElementById("imageQuestfa");
    input.click();
  }

  async renderImage2(e) {
    //console.log('entra aqui', 0)
    let reader = new FileReader();
    this.imgList[0] = e.target.files[0];
    reader.readAsDataURL(e.target.files[0]);
    this.fileToUpload = this.imgList[0];
    await this.pushimagen(this.imgList[0], 0);
    this.img2 = null;
    setTimeout(() => {

      let img = <HTMLDivElement>document.querySelector(".img-defaultfa");
      console.log('result:    ', this.fileToUpload.type.substring(0, 5));

      if (this.respUpload != null) {
        this.img2 = this.respUpload.data;
        if (this.fileToUpload.type.substring(0, 5) == 'image') {
          img.style.backgroundImage = `url(${reader.result})`
        } else {
          img.style.backgroundImage = `url('../../assets/images/backgrounds/adj.png')`
        }
      } else {
        this.img2 = null;
        img.style.backgroundImage = `url('../../assets/images/backgrounds/addjj.png')`;
      }
    }, 300);

  }

  async pushimagen(data, index = 0) {
    this.uploading = true;
    this.respUpload = null;

    await this.dataService.upload(data).subscribe(resp => {
      console.log('ESTA ES LA RESPUESTA::::.     ', resp);

      this.respUpload = resp;
    }, err => {
      Swal.fire({
        title: 'Error',
        text: 'Ha ocurrido un error al almacenar el archivo:   ' + err,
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

      });
      console.log('ESTA ES LA EROOOOOORRR::::.     ', err);
      this.respUpload = null;
    });

  }

  abrirDialog(): void {

    const dialogRef = this.dialog.open(DiaAprCyaReqComponent, {
      width: '1000px',
      data: {
        id_requerimiento: this.dataInfo.id,
        estatus: false
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
    });
  }

  descargarImg1() {
    window.open(this.img1, '_blank');
  }

}
