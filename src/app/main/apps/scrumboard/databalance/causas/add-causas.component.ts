import { Component, OnInit } from '@angular/core';
import { FormGroup, Validators, FormBuilder, FormControl } from '@angular/forms';
import { Subject } from 'rxjs';
import { RiskService } from '../../../_services/risk.service';
import Swal from "sweetalert2";
import { Router } from '@angular/router';
import { DataBalanceService } from '../Services/dataBalance.service';

@Component({
  selector: 'app-add-causas',
  templateUrl: './add-causas.component.html',
  styleUrls: ['./add-causas.component.scss']
})
export class AddCausasComponent implements OnInit {

  form: FormGroup;
  horizontalStepperStep2: FormGroup;
  horizontalStepperStep3: FormGroup;
  tipoaccionForm: FormGroup;
  currentfields: number;
  currentfieldscon: number;
  contador: number = 0;

  fechaActual: any;

  isLinear = true;
  listprob: any[];
  listImpacto: any[];
  listquejain: any[];
  listcausas: any[];
  listconsec: any[];
  listresp: any[];
  listveri: any[];
  listfecha: any[];
  listtipo: any[];
  datosguardar: any;
  selected3: string;
  selected4: string;
  selected5: string;
  color1: string;
  color2: string;
  color3: string;
  color4: string;
  descripcion: string;
  bloquearboton: boolean = false;
  datasend: any;

  cau1: string;
  cau2: string;
  cau3: string;
  con1: string;
  con2: string;
  con3: string;
  prob: string;
  imp: string;
  rie: string;

  selectedtipo: string;

  datafromlocal: any;
  listcontrol: any;
  listResponsable: any;
  tipo: { id: string; nombre: string; }[];

  constructor(private _formBuilder: FormBuilder, public riskService: RiskService, public router: Router, public dataService: DataBalanceService) { }
  fields = [{ id: 'causa1', label: '', value: '' }, { id: 'causa2', label: '', value: '' }, { id: 'causa3', label: '', value: '' }];
  fieldscon = [{ id: 'consec1', label: '', value: '', id2: 'resp1', id3: 'veri1', id4: 'fec1', id5: 'tipo1' }];

  ngOnInit(): void {
    //localStorage.removeItem('detalleCYA');

    this.tipo=[{id:'1', nombre:'Correctora'},{id:'2', nombre:'Correctiva'}]
    
    this.llenacampos();
    this.responsables();
    const data = localStorage.getItem('detalleCYA');
    this.datafromlocal = JSON.parse(data);

    console.log('maoooooooooooooooooooooooooo', this.datafromlocal);
    
    this.fechaActual = new Date().toLocaleDateString();
    this.currentfields = 3;
    this.currentfieldscon = 1;

    this.llenarCYA();
    //this.fillselects();
    this.tipoaccionForm = this._formBuilder.group({});
    this.horizontalStepperStep3 = this._formBuilder.group({});

    this.fieldscon.forEach(x => {
      if (this.contador == 0) {
        this.horizontalStepperStep3.addControl(x.id, new FormControl(x.value, Validators.required))
        this.horizontalStepperStep3.addControl(x.id2, new FormControl('', Validators.required))
        this.horizontalStepperStep3.addControl(x.id3, new FormControl(x.value, Validators.required))
        this.horizontalStepperStep3.addControl(x.id4, new FormControl('', Validators.required))
        this.horizontalStepperStep3.addControl(x.id5, new FormControl('', Validators.required))
      }

      this.horizontalStepperStep3.addControl(x.id, new FormControl(x.value,))
      this.horizontalStepperStep3.addControl(x.id2, new FormControl(''))
      this.horizontalStepperStep3.addControl(x.id3, new FormControl(x.value))
      this.horizontalStepperStep3.addControl(x.id4, new FormControl(''))
      this.horizontalStepperStep3.addControl(x.id5, new FormControl(''))

      this.contador += 1;

    })
    this.horizontalStepperStep2 = this._formBuilder.group({});
    this.fields.forEach(x => {
      this.horizontalStepperStep2.addControl(x.id, new FormControl(x.value, Validators.required))
    })

    this.tipoaccionForm.addControl('tipocontrol', new FormControl('', Validators.required))

  }

  llenarCYA(){
      //console.log(this.datafromlocal);
      this.dataService.getCargarCausaAccion(this.datafromlocal).subscribe(resp => {
      console.log('Datos:', resp);
      if (resp.data != null){
        if (resp.data.causas.length > 0){
          this.fields = [];
          this.tipoaccionForm.get('tipocontrol').setValue(this.datafromlocal.id_tipo_control);
          this.selectedtipo = this.datafromlocal.id_tipo_control;
          this.currentfields = resp.data.causas.length;
          this.currentfieldscon = resp.data.acciones.length;
          resp.data.causas.forEach(x => {
            this.fields.push({ id: 'causa' + x.id, label: 'causanueva', value: x.causa });
            this.horizontalStepperStep2.addControl('causa' + x.id, new FormControl('', Validators.required));
            this.horizontalStepperStep2.get('causa' +x.id).setValue(x.causa);
      
          });
        }
        if (resp.data.acciones.length > 0){
          this.fieldscon = [];
          resp.data.acciones.forEach(x => {
            this.fieldscon.push({ id: 'consec' + x.id, label: 'consecnueva', value: '', id2: 'resp' + x.id, id3: 'veri' + x.id, id4: 'fec' + x.id, id5: 'tipo' + x.id });
            this.horizontalStepperStep3.addControl('consec' + x.id, new FormControl('', Validators.required))
            this.horizontalStepperStep3.addControl('resp' + x.id, new FormControl('', Validators.required))
            this.horizontalStepperStep3.addControl('veri' + x.id, new FormControl('', Validators.required))
            this.horizontalStepperStep3.addControl('fec' + x.id, new FormControl('', Validators.required))
            this.horizontalStepperStep3.addControl('tipo' + x.id, new FormControl('', Validators.required))

            this.horizontalStepperStep3.get('consec' +x.id).setValue(x.actividad);
            this.horizontalStepperStep3.get('resp' +x.id).setValue(x.id_proceso_responsable);
            this.horizontalStepperStep3.get('veri' +x.id).setValue(x.medio_verificacion);
            this.horizontalStepperStep3.get('fec' +x.id).setValue(x.fecha_ejecucion);
            this.horizontalStepperStep3.get('tipo' +x.id).setValue(x.id_tipo);
      
          });
        }
      }
    }, err => {
      console.log('error:   ' + err);
    });
  }

  responsables() {

    this.dataService.getProcesses().subscribe(resp => {
      if (resp.error = 'Ok') {

        console.log(resp.data);
        this.listResponsable = resp.data

      } else {
        console.log('errorrr')

      }
    }, err => {

    })
  }


  llenacampos() {

    this.dataService.getTipoAccion().subscribe(resp => {
      console.log('Datos:', resp.data);
      this.listcontrol = resp.data;

      // this.paginator._intl.itemsPerPageLabel = 'Items por página';
    }, err => {
      console.log('error:   ' + err);
    });



  }


  agregacampo(step) {
    if (step == 2) {
      if (this.currentfields < 5) {
        this.currentfields += 1;
        //console.log('entra en agregar campo', this.horizontalStepperStep2)
        this.fields.push({ id: 'causa' + this.currentfields, label: 'causanueva', value: '' });
        this.horizontalStepperStep2.addControl('causa' + this.currentfields, new FormControl('', Validators.required))
      }
    }
    if (step == 3) {
      if (this.currentfields < 5) {
        this.currentfieldscon += 1;

        //console.log('entra en agregar campo', this.horizontalStepperStep3)
        this.fieldscon.push({ id: 'consec' + this.currentfieldscon, label: 'consecnueva', value: '', id2: 'resp' + this.currentfieldscon, id3: 'veri' + this.currentfieldscon, id4: 'fec' + this.currentfieldscon, id5: 'tipo' + this.currentfieldscon });
        this.horizontalStepperStep3.addControl('consec' + this.currentfieldscon, new FormControl('', Validators.required))
        this.horizontalStepperStep3.addControl('resp' + this.currentfieldscon, new FormControl('', Validators.required))
        this.horizontalStepperStep3.addControl('veri' + this.currentfieldscon, new FormControl('', Validators.required))
        this.horizontalStepperStep3.addControl('fec' + this.currentfieldscon, new FormControl('', Validators.required))
        this.horizontalStepperStep3.addControl('tipo' + this.currentfieldscon, new FormControl('', Validators.required))
      }
    }



  }

  deletecausa(step) {
    //console.log('maoooooo'+this.currentfields)
    if (this.currentfields > 3) {
      if (step == 2) {
        //console.log('ingresa a eliminar', 'causa' + this.currentfields)
        this.fields.splice(this.currentfields - 1);

        this.horizontalStepperStep2.removeControl('causa' + this.currentfields)
        this.currentfields -= 1;
      }
    }
    if (this.currentfieldscon > 1) {
      if (step == 3) {
        //console.log('ingresa a eliminar', 'consec' + this.currentfieldscon)
        this.fieldscon.splice(this.currentfieldscon - 1);

        this.horizontalStepperStep3.removeControl('consec' + this.currentfieldscon)
        this.horizontalStepperStep3.removeControl('resp' + this.currentfieldscon)
        this.horizontalStepperStep3.removeControl('veri' + this.currentfieldscon)
        this.horizontalStepperStep3.removeControl('fec' + this.currentfieldscon)
        this.horizontalStepperStep3.removeControl('fec' + this.currentfieldscon)
        this.horizontalStepperStep3.removeControl('tipo' + this.currentfieldscon)


        this.currentfieldscon -= 1;
      }

    }
  }

  finishHorizontalStepper(): void {
    this.bloquearboton = true;
    this.cargadatos();
    if (this.horizontalStepperStep3.invalid || this.tipoaccionForm.invalid) {

      Swal.fire({
        title: 'Error',
        text: 'Por favor ingresar todas las actividades y métodos de verificación:   ',
        icon: 'error',
        showConfirmButton: false,
        timer: 1000,
        timerProgressBar: true,
        onOpen: (toast) => {
          toast.addEventListener('mouseenter', Swal.stopTimer)
          toast.addEventListener('mouseleave', Swal.resumeTimer)
          var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
          zippi.play();
        }
      });
      this.bloquearboton = false;
      return;

    } else {
      console.log('vamos a guardar')
      console.log('esta es la lista a guardar', this.selectedtipo)


      var data = this.datafromlocal.codigo.split('.');

      this.datasend = {
        id_actividad_cabecera: this.datafromlocal.id_actividad_cabecera,
        id_actividad_detalle: this.datafromlocal.id_actividad_detalle,
        id_perspectiva: data[0],
        id_objetivo: data[1],
        id_linea: data[2],
        id_tipo_control: this.selectedtipo,
        id_periodo: this.datafromlocal.id_periodo,
        id_plan: this.datafromlocal.id_plan,
        codigo: this.datafromlocal.codigo,
        listcausas: this.listcausas,
        listconsec: this.listconsec,
        listresp: this.listresp,
        listveri: this.listveri,
        listfecha: this.listfecha,
        listtipo : this.listtipo
      }

      console.log("Datos Guardar>>>>>>>");
      console.log(JSON.stringify(this.datasend));
      this.guardaanalisis(this.datasend);
    }

  }

  cargadatos() {
    //console.log('INGRESA A CARGAR DATOS')
    /*  this.prob=this.horizontalStepperStep4.get('probabilidad').value;
     this.imp=this.horizontalStepperStep4.get('impacto').value;
     this.rie=this.horizontalStepperStep4.get('quejain').value; */
    this.listcausas = [];
    this.listconsec = [];
    this.listresp = [];
    this.listveri = [];
    this.listfecha = [];
    this.listtipo = [];
    this.fields.forEach(x => {
      //console.log(this.horizontalStepperStep2.get(x.id).value)
      this.listcausas.push(this.horizontalStepperStep2.get(x.id).value)

    })
    this.fieldscon.forEach(x => {
      //console.log(this.horizontalStepperStep3.get(x.id).value)
      this.listconsec.push(this.horizontalStepperStep3.get(x.id).value)
      this.listresp.push(this.horizontalStepperStep3.get(x.id2).value)
      this.listveri.push(this.horizontalStepperStep3.get(x.id3).value)
      this.listfecha.push(this.horizontalStepperStep3.get(x.id4).value)
      this.listtipo.push(this.horizontalStepperStep3.get(x.id5).value)
    })

  }

  guardaanalisis(datasend) {
    console.log(datasend);
    console.log('entra a guardar')
    
    this.dataService.saveAnalysis(datasend).subscribe(resp => {

      if (resp.error == 'Ok') {

        Swal.fire({
          icon: 'success',
          title: 'BUEN TRABAJO',
          text: resp.mensaje,
          timer: 4000,
          onOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer)
            toast.addEventListener('mouseleave', Swal.resumeTimer)
            var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
            zippi.play();
          }

          //footer: '<a href>Why do I have this issue?</a>'
        });

        //this.enviar(this.queja.identificacion);
      console.log(localStorage.getItem('idproceso'));
        this.router.navigate(['boards/' + localStorage.getItem('idproceso')]);


      } else {
        Swal.fire({
          title: 'Error',
          text: 'Ha ocurrido un error al almacenar:   ',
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
      }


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
  }

  changeControl(e) {
    console.log('Entra al cambio de control', e)
  }

  changEntregable(event) {

    console.log('entra en el cambo entregable', event.value)

  }

}
