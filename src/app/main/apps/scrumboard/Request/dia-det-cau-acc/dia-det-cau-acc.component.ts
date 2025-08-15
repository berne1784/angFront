import { Component, OnInit, Inject } from '@angular/core';
import { FormControl,FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DataBalanceService } from '../../databalance/Services/dataBalance.service';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import Swal from "sweetalert2";
import { Router } from '@angular/router';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-dia-det-cau-acc',
  templateUrl: './dia-det-cau-acc.component.html',
  styleUrls: ['./dia-det-cau-acc.component.scss']
})
export class DiaDetCauAccComponent implements OnInit {

  horizontalStepperStep2: FormGroup;
  horizontalStepperStep3: FormGroup;
  tipoaccionForm: FormGroup;
  fecha_entrega = new FormControl();

  currentfields: number;
  currentfieldscon: number;
  contador: number = 0;
  selectedtipo: string;
  startDate = new FormControl();

  listcontrol: any;
  datasend: any;
  listResponsable: any;
  datafromlocal: any;
  //fechaActual: any;
  //mostrarCausa: boolean;
  
  tipo: { id: string; nombre: string; }[];
  fields = [{ id: 'causa1', label: '', value: '' }, { id: 'causa2', label: '', value: '' }, { id: 'causa3', label: '', value: '' }];
  fieldscon = [];
  listfecha: any[];
	listconsec: any[];
	listresp: any[];
	listcausas: any[];
  listveri: any[];
  

  constructor(private _formBuilder: FormBuilder, public router: Router, private datePipe: DatePipe, public dataService: DataBalanceService, public dialogRef: MatDialogRef<DiaDetCauAccComponent>, @Inject(MAT_DIALOG_DATA) public data: any) { }

  ngOnInit(): void {    

    this.fieldscon = [{ id: this.data.estrategia, label: '', value: '', id2: this.data.area_solicitada, id3: this.data.entregable, id4: 'fec1', id5: this.data.tipo_accion, id6:'' }];
    console.log(this.fieldscon);

    this.tipo = [{ id: '1', nombre: 'Correctora' }, { id: '2', nombre: 'Correctiva' }]
    console.log('la daaaaaaaaataaaaa eeeeeeeeeees:' );
    console.log('Datos desde submodulo 1',this.data);

    this.llenacampos();
    let newDate = new Date(this.data.fecha_entrega_auditoria);
    this.startDate = new FormControl(newDate);

   /* if(this.data.analisis_causa == ""){
      this.mostrarCausa = false;
    }else{
      this.mostrarCausa = true;
    }*/

    //this.fechaActual = new Date().toLocaleDateString();

    let newDateFI = new Date(this.data.fecha_entrega);
    this.fecha_entrega = new FormControl(newDateFI);

    this.currentfields = 3;
    this.currentfieldscon = 1;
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
        this.horizontalStepperStep3.addControl(x.id5, new FormControl(''))
      }

      this.horizontalStepperStep3.addControl(x.id, new FormControl(x.value,))
      this.horizontalStepperStep3.addControl(x.id2, new FormControl(''))
      this.horizontalStepperStep3.addControl(x.id3, new FormControl(x.value))
      this.horizontalStepperStep3.addControl(x.id4, new FormControl(''))
      this.horizontalStepperStep3.addControl(x.id5, new FormControl(''))
      this.horizontalStepperStep3.addControl(x.id6, new FormControl(''))

      this.contador += 1;

    })
    this.horizontalStepperStep2 = this._formBuilder.group({});
    this.fields.forEach(x => {
      this.horizontalStepperStep2.addControl(x.id, new FormControl(x.value, Validators.required))
    })
 this.horizontalStepperStep2.addControl('tipocontrol', new FormControl(''))
  }

 /* responsables() {

    this.dataService.getProcesses().subscribe(resp => {
      if (resp.error = 'Ok') {

        console.log(resp.data);
        this.listResponsable = resp.data

      } else {
        console.log('errorrr')

      }
    }, err => {

    })
  }*/

  changeControl(e) {
    console.log('Entra al cambio de control', e)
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

  agregacampo() {
      if (this.currentfields < 5) {
        this.currentfields += 1;
        //console.log('entra en agregar campo', this.horizontalStepperStep2)
        this.fields.push({ id: 'causa' + this.currentfields, label: 'causanueva', value: '' });
        this.horizontalStepperStep2.addControl('causa' + this.currentfields, new FormControl('', Validators.required))
      }
    
  }

  deletecausa() {
    //console.log('maoooooo'+this.currentfields)
    if (this.currentfields > 3) {
        //console.log('ingresa a eliminar', 'causa' + this.currentfields)
        this.fields.splice(this.currentfields - 1);

        this.horizontalStepperStep2.removeControl('causa' + this.currentfields)
        this.currentfields -= 1;
         
    }
  }
  finishHorizontalStepper(): void {

    console.log('ENTROOOOOOOOOOOOOOOOOOOOOOOOOOOO ALLLLLLLLLLLL BOTOOOOOOOOOOOON')
    this.cargadatos();
  /*  if (this.horizontalStepperStep3.invalid ) {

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
      return;

    } else {*/
      console.log('vamos a guardar')
      console.log('esta es la lista a guardar', this.data.tipo_accion)



      this.datasend = {
        id_requerimiento: this.data.id_requerimiento_guardado,
        id_actividad_cabecera: '',
        id_actividad_detalle: '',
        id_perspectiva: '',
        id_objetivo: '',
        id_linea: '',
        id_tipo_control: this.data.tipo_accion,
        id_periodo: '',
        id_plan: '',
        codigo: '',
        listcausas: this.listcausas,
        listconsec: this.listconsec,
        listresp: this.listresp,
        listveri: this.listveri,
        listfecha: this.listfecha
      }
      console.log('Datos Guardar>>>>>>>',this.datasend);

      this.guardaanalisis(this.datasend);
  //  }

  }

  cargadatos() {
    //console.log('INGRESA A CARGAR DATOS')
    /*  this.prob=this.horizontalStepperStep4.get('probabilidad').value;
     this.imp=this.horizontalStepperStep4.get('impacto').value;
     this.rie=this.horizontalStepperStep4.get('quejain').value; */
    let fechaEntrega = this.datePipe.transform(this.startDate.value, "yyyy-MM-dd")
    this.listcausas = [];
    this.listconsec = [];
    this.listresp = [];
    this.listveri = [];
    this.listfecha = [];
    this.fields.forEach(x => {
      //console.log(this.horizontalStepperStep2.get(x.id).value)
      this.listcausas.push(this.horizontalStepperStep2.get(x.id).value)

    })
   // this.fieldscon.forEach(x => {
      //console.log(this.horizontalStepperStep3.get(x.id).value)
      this.listconsec.push(this.data.estrategia)
      this.listresp.push(this.data.area_solicitada)
      this.listveri.push(this.data.entregable)
      this.listfecha.push(fechaEntrega)
  //  })

  }

  guardaanalisis(datasend) {
    console.log('entra a guardar Actividades Causas')
    this.dataService.saveCausaAccionRequerimientoAud(datasend).subscribe(resp => {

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
        this.dialogRef.close();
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

}
