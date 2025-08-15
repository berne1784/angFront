import { Component, OnInit } from '@angular/core';
import { FormGroup, Validators, FormBuilder, FormControl } from '@angular/forms';
import { Subject } from 'rxjs';
import { RiskService } from '../../../_services/risk.service';
import Swal from "sweetalert2";
import { Router } from '@angular/router';
import { ToolsComponent } from '../../../tools/tools.component';
import { environment } from 'src/environments/environment';
import { first } from 'rxjs/operators';

@Component({
  selector: 'app-add-complaint',
  templateUrl: './add-responsable.component.html',
  styleUrls: ['./add-responsable.component.scss']
})
export class AddresponsableComponent implements OnInit {

  form: FormGroup;
  panelOpenState = false;
  horizontalStepperStep1: FormGroup;
  horizontalStepperStep2: FormGroup;
  horizontalStepperStep3: FormGroup;
  horizontalStepperStep4: FormGroup;
  horizontalStepperStep5: FormGroup;
  isLinear = true;
  listprob: any[];
  listImpacto: any[];
  listriesgoin: any[];
  listcausas: any[];
  listconsec: any[];
  listSiNO: any[] = [
    { val: 'S', des: 'Si' },
    { val: 'N', des: 'No' },
  ];

  datosguardar: any;
  selected3: string;
  selected4: string;
  selected5: string;
  color1: string;
  color2: string;
  color3: string;
  color4: string;
  descripcion: string;

  cau1: string;
  cau2: string;
  cau3: string;
  con1: string;
  con2: string;
  con3: string;
  prob: string;
  imp: string;
  rie: string;

  private _unsubscribeAll: Subject<any>;
  minimocampos: number;
  maximocampos: number;
  currentfields: number;
  currentfieldscon: number;
  esriesgo = [
    { val: 0, des: 'Si' },
    { val: 1, des: 'No' },
  ];

  esriesgosel: string;
  valorprob: number;
  valorimp: number;
  valorriesgo: number;
  descprob: any;
  descrie: any;
  descimpacto: any;
  valries: number; I
  muestraob: boolean;
  selecradio: number = 0;
  guarda: boolean;

  datafromlocal: any;

  listproceso: any;
  listsucursales: any;

  tipoprocesoelected: string = "";
  sucursalselected: string = "";

  agencia: boolean = false;
  quejasimilar: string;
  quejaocurrir: string;
  datamail: any;
  correoproceso: any;
  bloquearboton: boolean = false;

  fields = [{ id: 'causa1', label: '', value: '' }, { id: 'causa2', label: '', value: '' }, { id: 'causa3', label: '', value: '' }];
  fieldscon = [{ id: 'consec1', label: '', value: '' }, { id: 'consec2', label: '', value: '' }, { id: 'consec3', label: '', value: '' }];
  formdynamico = new FormGroup({});

  constructor(private _formBuilder: FormBuilder, public riskService: RiskService, public router: Router, public tools: ToolsComponent) {
    this.bloquearboton = false;
  }

  ngOnInit(): void {
    const data = localStorage.getItem('complain');
    this.datafromlocal = JSON.parse(data);
    console.log('DATOS LOCALES: ', this.datafromlocal);

    this.muestraob = false;
    this.valorimp = 0;
    this.valorprob = 0;
    this.esriesgosel = '';
    this.minimocampos = 3;
    this.currentfields = 3;
    this.currentfieldscon = 3;
    this.maximocampos = 6;
    this.color1 = 'white';
    this.valries = 0;
    this.form = this._formBuilder.group({
      company: [
        {
          value: 'Google',
          disabled: true
        }, Validators.required
      ],
      descripcionr: ['', Validators.required],
      causa1: ['', Validators.required],
      causa2: [''],
      causa3: [''],
      consec1: [''],
      consec2: [''],
      consec3: [''],
      probabilidad: ['', Validators.required],
      impacto: ['', Validators.required],

      riesgoin: ['', Validators.required],

    });

    this.horizontalStepperStep1 = this._formBuilder.group({
      descripcionr: ['', Validators.required],
    });

    this.horizontalStepperStep2 = this._formBuilder.group({});

    this.fields.forEach(x => {
      this.horizontalStepperStep2.addControl(x.id, new FormControl(x.value, Validators.required))
    });

    this.horizontalStepperStep3 = this._formBuilder.group({});

    this.fieldscon.forEach(x => {
      this.horizontalStepperStep3.addControl(x.id, new FormControl(x.value, Validators.required))
    })

    this.horizontalStepperStep4 = this._formBuilder.group({
      probabilidad: ['', Validators.required],
      impacto: ['', Validators.required],

      riesgoin: [''],

    });

    this.horizontalStepperStep5 = this._formBuilder.group({
      fieldesriesgo: ['', Validators.required],
      observaciones: ['', Validators.required],


    });

    this.getComplainSucursales();
    this.getComplainProcesos();

    this.agencia = false;

  }

  finishHorizontalStepper(): void {
    this.bloquearboton = true;
    //console.log(this.tipoprocesoelected);

    if (this.quejasimilar == null || this.quejasimilar == "") {
      this.tools.msjAlert('error', 'Por favor ingresar si hay queja similar');
      this.bloquearboton = false;
      return;
    }

    
    if (this.quejaocurrir == null || this.quejaocurrir == "") {
      this.tools.msjAlert('error', 'Por favor ingresar si la queja puede ocurrir nuevamente');
      this.bloquearboton = false;
      return;
    }

    if (this.tipoprocesoelected == "") {

      Swal.fire({
        icon: 'warning',
        title: 'Advertencia',
        text: 'Seleccionar el Responsable del Proceso',
        timer: 4000,
        onOpen: (toast) => {
          toast.addEventListener('mouseenter', Swal.stopTimer)
          toast.addEventListener('mouseleave', Swal.resumeTimer)
          var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
          zippi.play();
        }

        //footer: '<a href>Why do I have this issue?</a>'
      });
      return;
    }

    if (this.tipoprocesoelected == 'NRG' && this.sucursalselected == '') {
      Swal.fire({
        icon: 'warning',
        title: 'Advertencia',
        text: 'Seleccionar la sucursal',
        timer: 4000,
        onOpen: (toast) => {
          toast.addEventListener('mouseenter', Swal.stopTimer)
          toast.addEventListener('mouseleave', Swal.resumeTimer)
          var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
          zippi.play();
        }

        //footer: '<a href>Why do I have this issue?</a>'
      });
      return;
    }

    this.datosguardar = {
      id_queja_cabecera: this.datafromlocal.id_queja_cabecera,
      id_proceso: this.tipoprocesoelected,
      id_sucursal_asg: this.sucursalselected == '' ? 0 : this.sucursalselected,
      queja_similar: this.quejasimilar,
      podria_ocurrir: this.quejaocurrir,
      canal: "INTERNO",
      estado: "ASG",
      descripcion_queja: this.datafromlocal.descripcion_queja
    }

    //console.log(JSON.stringify(this.datosguardar));

    this.riskService.savepart2Complain(JSON.stringify(this.datosguardar)).subscribe(resp => {

      this.getMailProcesos(this.tipoprocesoelected, this.sucursalselected == '' ? 0 : this.sucursalselected);

      Swal.fire({
        icon: 'success',
        title: 'BUEN TRABAJO',
        text: 'Queja cargada con éxito',
        timer: 4000,
        onOpen: (toast) => {
          toast.addEventListener('mouseenter', Swal.stopTimer)
          toast.addEventListener('mouseleave', Swal.resumeTimer)
          var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
          zippi.play();
        }
        //footer: '<a href>Why do I have this issue?</a>'
      });

      /* this.router.navigate(['boards/']); */
      this.router.navigate(['boards/' + localStorage.getItem('idproceso')]);
    }, err => {
      Swal.fire({
        title: 'Error',
        text: 'Ha ocurrido un error al almacenar:   ' + err,
        toast: true,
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

    })


    /*
    this.guarda = true;
    //console.log('Quejas', this.esriesgosel)
    if (this.selecradio == 0) {
      Swal.fire({
        icon: 'warning',
        title: 'Oops...',
        text: 'Al parecer no has seleccionado si hay alguna oportunidad de mejora',
        timer: 4000
        //footer: '<a href>Why do I have this issue?</a>'
      });
      this.guarda = false;
    } else {
      this.guarda = true;
    }
    if (this.muestraob) {

      if (this.horizontalStepperStep5.get('observaciones').value == '' || this.horizontalStepperStep5.get('observaciones').value == null) {
        Swal.fire({
          icon: 'warning',
          title: 'Oops...',
          text: 'Al parecer no has ingresado una observación',
          timer: 4000
          //footer: '<a href>Why do I have this issue?</a>'
        });
        this.guarda = false;
      } else {
        this.guarda = true;
      }


    }

    //console.log('GUARDAAAAAAAAAAAAAAAAAAA', this.guarda)
    if (this.guarda) {


      var data = JSON.parse(localStorage.getItem('currentStoreUser'));

      var user = data.detailUsers[0].username

      this.datosguardar = {
        evento: this.descripcion,
        idpro: this.prob, idimp: this.selected5,
        idrie: this.rie,
        valpro: this.valorprob,
        valimp: this.valorimp,
        valrie: this.valorriesgo,
        despro: this.descprob,
        desimp: this.descimpacto,
        desrie: this.descrie,
        causas: this.listcausas,
        consec: this.listconsec,
        observaciones: this.horizontalStepperStep5.get('observaciones').value,
        esriesgo: this.esriesgosel, user: user,
      };
      //console.log('ESTE ES EL FINAL');
      //console.log(this.esriesgosel)
      //console.log(this.horizontalStepperStep5.get('observaciones').value);
      //console.log(this.horizontalStepperStep5.get('fieldesriesgo').value);

      //console.log('FIN', this.datosguardar)
      //console.log('MAOOOOOOO' + JSON.stringify(this.datosguardar))


      this.riskService.savepart1(this.datosguardar).subscribe(resp => {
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
        this.router.navigate(['boards/']);
      }, err => {
        Swal.fire({
          title: 'Error',
          text: 'Ha ocurrido un error al almacenar:   ' + err,
          toast: true,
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

      })

    }*/
  }

  getComplainSucursales() {

    this.riskService.getComplainSucursales().subscribe(resp => {
      if (resp.responseCode == 'Ok') {
        this.listsucursales = resp.jsonArray
        //console.log('ESTA ES LA LISTA DE SERVICIOS', this.listsucursales)
      } else {

      }
    }, err => {
      //console.log('error:   ' + err);

    })
  }

  getMailProcesos(id, suc) {
    this.riskService.getMailProcesos(id, suc).pipe(first()).subscribe(resp => {
      if (resp.responseCode == 'Ok') {
        this.correoproceso = environment.production? resp.json.correos:"bcuzco@crea.fin.ec";
        this.enviar(0);
        console.log('ESTA ES LA LISTA DE SERVICIOS', this.correoproceso)
      } else {

      }
    }, err => {
      //console.log('error:   ' + err);

    })
  }

  getComplainProcesos() {

    this.riskService.getComplainProceso().subscribe(resp => {
      if (resp.responseCode == 'Ok') {
        this.listproceso = resp.jsonArray
        //console.log('ESTA ES LA LISTA DE SERVICIOS', this.listproceso)
      } else {

      }
    }, err => {
      this.agencia = false;
      //console.log('error:   ' + err);

    })
  }

  changeProceso(element) {
    //console.log('Este es el cambio en el tipo de Id', element)
    //console.log('Este es el cambio en el tipo de Id', this.tipoprocesoelected);

    if (element.value == "NRG") {
      this.agencia = true;
    } else {
      this.agencia = false;
    }

  }

  enviar(id) {
    //console.log('ENTRA A ENVIAR NOTIFICACIONES')
    //console.log(this.correoproceso)
    var body = 'Se ha asignado una queja del socio:' + this.datafromlocal.identificacion + ' - ' + this.datafromlocal.nombres + ' como responsable a su proceso.';
    body = body + '<br>Correo: ' + this.datafromlocal.correo;
    body = body + '<br>Celular: ' + this.datafromlocal.celular;
    body = body + '<br>Por favor revisar en el sistema.';
    this.datamail = {
      asunto: 'NOTIFICACION DE ASIGNACION DE RESPONSABLE DE QUEJA',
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

    console.log(this.datamail);
    this.riskService.sendmail(this.datamail).subscribe(resp => {
      console.log('Correctro:', resp);
      if (resp.responseMessage == 'Ok') {


        /*  Swal.fire({
           icon: 'success',
           title: 'BUEN TRABAJO',
           text: 'Se ha enviado un correo a: '+this.datamail.to_mail,
           timer: 4000,
           onOpen: (toast) => {
             toast.addEventListener('mouseenter', Swal.stopTimer)
             toast.addEventListener('mouseleave', Swal.resumeTimer)
             var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
             zippi.play();
           }
           2
           //footer: '<a href>Why do I have this issue?</a>'
         }); */




      } else {
        Swal.fire({
          title: 'UPS!!!',
          text: 'Tuvimos un problema o:   ',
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

  detenerPropagacion(event: KeyboardEvent) {
    event.stopPropagation(); // Detiene la propagación del evento Backspace
  }
}
