import { Component, OnInit } from '@angular/core';
import { FormGroup, Validators, FormBuilder, FormControl } from '@angular/forms';
import { Subject } from 'rxjs';
import { RiskService } from '../../../_services/risk.service';
import { Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import { ToolsComponent } from '../../../tools/tools.component';
import { environment } from 'src/environments/environment';
import { first } from 'rxjs/operators';

@Component({
  selector: 'app-ana-complain',
  templateUrl: './ana-complain.component.html',
  styleUrls: ['./ana-complain.component.scss']
})

export class AnaComplainComponent implements OnInit {
  elements: any = [

  ];
  panelOpenState = false;
  headElements = ['Actividad', 'Responsable', 'Método Verificación', 'Fecha'];
  form: FormGroup;
  horizontalStepperStep1: FormGroup;
  horizontalStepperStep2: FormGroup;
  horizontalStepperStep3: FormGroup;
  horizontalStepperStep4: FormGroup;
  horizontalStepperStep5: FormGroup;
  isLinear = true;
  listprob: any[];
  listImpacto: any[];
  listquejain: any[];
  listcausas: any[];
  listconsec: any[];
  listresp: any[];
  listveri: any[];
  listfecha: any[];
  listTipoActividad: any[];
  listProcess: any[];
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
  esqueja = [
    { val: 0, des: 'Si' },
    { val: 1, des: 'No' },
  ];
  esquejasel: string;
  valorprob: number;
  valorimp: number;
  valorqueja: number;
  descprob: any;
  descrie: any;
  descimpacto: any;
  valries: number; I
  muestraob: boolean;
  selecradio: number = 0;
  guarda: boolean;
  datasend: { id_queja_cabecera: number; listcausas: any[]; listconsec: any[]; listresp: any[]; listveri: any[]; listfecha: any[]; listTipo: any[]; };
  datafromlocal: any;
  fecha: any;
  fecha_min: any;
  queja: any = {};
  contador: number = 0;
  datamail: { asunto: string; bodymail: string; from_mail: string; to_mail: any; imagen_encabezado: string; titulo: string; nombreempresa: string; paginaweb: string; emailcon: string; adjunto: string; };
  correoprincipal: any;
  fechaPrincipalAccion: any;
  bloquearboton: boolean = false;


  constructor(private _formBuilder: FormBuilder, public riskService: RiskService,
    public router: Router, private datePipe: DatePipe, public tools: ToolsComponent) { this.bloquearboton = false; }

  //fields = [{ id: 'causa1', label: '', value: '' }, { id: 'causa2', label: '', value: '' }, { id: 'causa3', label: '', value: '' }];
  fields = [{ id: 'causa1', label: '', value: '' }];
  fieldscon = [{ id: 'consec1', label: '', value: '', id1: 'tipo1', id2: 'resp1', id3: 'veri1', id4: 'fec1' },
/*  { id: 'consec2', label: '', value: '', id1: 'tipo2', id2: 'resp2', id3: 'veri2', id4: 'fec2' },
  { id: 'consec3', label: '', value: '', id1: 'tipo2', id2: 'resp3', id3: 'veri3', id4: 'fec3' }*/
];
  formdynamico = new FormGroup({});

  ngOnInit(): void {
    //this.getMails();
    var date = new Date();

    /*if (date.getDay() == 5) {
      date.setDate(date.getDate() + 4);
    }
    if (date.getDay() == 6) {
      date.setDate(date.getDate() + 3);
    }
    if (date.getDay() == 7) {
      date.setDate(date.getDate() + 2);
    } else {
      date.setDate(date.getDate() + 2);
    }*/

    this.fecha = this.datePipe.transform(date, "yyyy-MM-dd");
    //console.log(this.datePipe.transform(date,"yyyy-MM-dd")); //output : 2018-02-13

    const data = localStorage.getItem('complain2');
    this.datafromlocal = JSON.parse(data);
    console.log('COMPLAIN: ', this.datafromlocal);

    this.muestraob = false;
    this.valorimp = 0;
    this.valorprob = 0;
    this.esquejasel = '';
    this.minimocampos = 3;
    this.currentfields = 3;
    this.currentfieldscon = 1;
    this.maximocampos = 6;
    this.color1 = 'white';
    this.fillselects();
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

      quejain: ['', Validators.required],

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
      if (this.contador == 0) {
        this.horizontalStepperStep3.addControl(x.id, new FormControl(x.value, Validators.required))
        this.horizontalStepperStep3.addControl(x.id1, new FormControl('Principal', Validators.required))
        this.horizontalStepperStep3.addControl(x.id2, new FormControl({ value: this.datafromlocal.id_proceso, disabled: true }, Validators.required))
        this.horizontalStepperStep3.addControl(x.id3, new FormControl(x.value, Validators.required))
        this.horizontalStepperStep3.addControl(x.id4, new FormControl(this.fecha, Validators.required))
      }
      this.horizontalStepperStep3.addControl(x.id, new FormControl(x.value,))
      this.horizontalStepperStep3.addControl(x.id1, new FormControl('Secundaria', Validators.required))
      this.horizontalStepperStep3.addControl(x.id2, new FormControl(this.datafromlocal.id_proceso))
      this.horizontalStepperStep3.addControl(x.id3, new FormControl(x.value))
      this.horizontalStepperStep3.addControl(x.id4, new FormControl(this.fecha))
      this.contador += 1;
    })

    this.horizontalStepperStep4 = this._formBuilder.group({
      probabilidad: ['', Validators.required],
      impacto: ['', Validators.required],
      quejain: [''],
    });

    this.horizontalStepperStep5 = this._formBuilder.group({
      fieldesqueja: ['', Validators.required],
      observaciones: ['', Validators.required],
    });
  }

  finishHorizontalStepper(): void {
    try {
      this.bloquearboton = true;
      if(!this.cargadatos()){
         this.bloquearboton = false;
         return;
      }

      if (this.horizontalStepperStep3.invalid) {
        this.tools.msjAlert('error', 'Por favor ingresar todas las actividades y métodos de verificación:');
        this.bloquearboton = false;
        return;
      }
      else {
        this.datasend = {
          id_queja_cabecera: this.datafromlocal.id_queja_cabecera,
          listcausas: this.listcausas,
          listconsec: this.listconsec,
          listresp: this.listresp,
          listveri: this.listveri,
          listfecha: this.listfecha,
          listTipo: this.listTipoActividad,
        }
        this.guardaanalisis(this.datasend);
        this.bloquearboton = false;
      }
    }
    catch {
      this.bloquearboton = false;
    }
  }

  guardaanalisis(datasend) {
    console.log("Datos a grabar: ", datasend);
    this.riskService.saveAnalysis(datasend).pipe(first()).subscribe(resp => {
      if (resp.responseCode == 'Ok') {
        this.tools.msjAlert("ok", resp.responseMessage);
        this.router.navigate(['boards/7/causas']);
      }
      else {
        this.tools.msjAlert("error", resp.responseMessage);
      }
    }, err => {
      this.tools.msjAlert("error", 'Ha ocurrido un error al almacenar:   ' + err);
    })
  }

  getMails() {
    this.riskService.getMails().pipe(first()).subscribe(resp => {
      //console.log('esta es la respuesta de los correos**********************',resp)
      if (resp.responseCode == 'Ok') {
        //console.log('Datos:', resp.json.correos);
        this.correoprincipal = environment.production? resp.json.correos:"rvelastegui@crea.fin.ec";
        /*    */
      } else {
        /*  */
      }
    }, err => {
      //console.log('error:   ' + err);
    })
  }

  enviar(id) {
    var body = 'Queja del socio con ID:  ' + id + ' - ' + this.datafromlocal.nombres;
    body = body + '<br>Correo: ' + this.datafromlocal.email;
    body = body + '<br>Celular: ' + this.datafromlocal.celular;
    body = body + '<br>ha sido justificada. <br>POR FAVOR REVISAR EN EL SISTEMA.';
    var to = this.correoprincipal;
    if (!environment.production) to = "rvelastegui@crea.fin.ec";

    this.datamail = {
      asunto: 'NOTIFICACION DE ASIGNACION DE QUEJA, CAUSAS Y ACCIONES',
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
    this.tools.sendMail(this.datamail, this.router.navigate(['boards/' + localStorage.getItem('idproceso')]));
  }

  radioChange(e) {
    this.selecradio = 1;
    //console.log('ESTE ES EL cheeckkk');
    this.esquejasel = e.value;
    if (this.esquejasel == '1') {
      this.muestraob = false;

    } else {
      this.muestraob = true;
    }
    //console.log(this.esquejasel)
  }

  fillselects() {
    this.riskService.getQuejasCodigo(this.datafromlocal.id_queja_cabecera).subscribe(resp => {
      this.queja = resp.json.data[0];
      this.fecha_min = this.queja.fecha_queja.substring(0,10);
    }, err => {
      console.log('error:   ' + err);
    });

    this.riskService.getComplainProceso().pipe(first()).subscribe(resp => {
      if (resp.responseCode == "Ok") {
        this.listProcess = resp.jsonArray;
      }
    }, err => {
      console.log('error:   ' + err);
    });
  }

  changeProb(e) {
    //console.log('aqui', e)
    const result = this.listprob.filter(t => t.idprobabilidad === e.value);
    var data = result;
    this.color1 = data[0].color;
    this.prob = data[0].idprobabilidad;
    this.valorprob = data[0].valor;
    this.descprob = data[0].descripcion
    //console.log('numero1111', this.valorprob)
    this.valorqueja = this.valorprob * this.valorimp;
    //console.log('resultaado', this.valorqueja);

    const result2 = this.listquejain.filter(t => parseInt(t.valormax) >= this.valorqueja && parseInt(t.valormin) <= this.valorqueja);
    this.selected5 = result2[0].idquejainherente;
    this.color3 = result2[0].color;
    this.descrie = result2[0].descripcion;
    this.rie = result2[0].idquejainherente;
    //console.log('EL COMBO QUE ME DEVUELVE ES: ', result2);

  }

  changeImpacto(e) {
    const result = this.listImpacto.filter(t => t.idimpacto === e.value);
    this.color2 = result[0].color;
    this.valorimp = result[0].valor;
    this.imp = result[0].idimpacto;
    this.descimpacto = result[0].descripcion;
    this.valorqueja = this.valorprob * this.valorimp;

    const result2 = this.listquejain.filter(t => parseInt(t.valormax) >= this.valorqueja && parseInt(t.valormin) <= this.valorqueja);
    this.selected5 = result2[0].idquejainherente;
    this.color3 = result2[0].color;
    this.descrie = result2[0].descripcion;
    this.rie = result2[0].idquejainherente;

    //console.log('EL COMBO QUE ME DEVUELVE ES: ', result2);
  }

  changeQueja(e) {
    //console.log('aqui', e)
    const result = this.listquejain.filter(t => t.idquejainherente === e.value);
    this.color3 = result[0].color;

    //console.log('resultaado', result)

  }

  cargadatos() {
    var continua = true;
    this.descripcion = this.horizontalStepperStep1.get('descripcionr').value;
    this.listcausas = [];
    this.listconsec = [];
    this.listresp = [];
    this.listveri = [];
    this.listfecha = [];
    this.listTipoActividad = [];

    this.fields.forEach(x => {
      this.listcausas.push(this.horizontalStepperStep2.get(x.id).value)
    });

    this.fieldscon.forEach(x => {
      this.listconsec.push(this.horizontalStepperStep3.get(x.id).value);
      this.listTipoActividad.push(this.horizontalStepperStep3.get(x.id1).value);
      this.listresp.push(this.horizontalStepperStep3.get(x.id2).value);
      this.listveri.push(this.horizontalStepperStep3.get(x.id3).value);
      this.listfecha.push(this.horizontalStepperStep3.get(x.id4).value);

      var fechaTmp = this.horizontalStepperStep3.get(x.id4).value;
      if (this.horizontalStepperStep3.get(x.id1).value == "Principal") {
        this.fechaPrincipalAccion = fechaTmp;
      }

      if (this.horizontalStepperStep3.get(x.id1).value != "Principal" && fechaTmp > this.fechaPrincipalAccion) {
        this.tools.msjAlert("error", "La fecha de la actividad secundaria no puede ser mayor a la fecha de la actividad principal");
        continua = false;
        return continua;
      }
    });

    return continua;
  }

  agregacampo(step) {
    if (step == 2) {
      if (this.currentfields < 5) {
        this.currentfields += 1;
        this.fields.push({ id: 'causa' + this.currentfields, label: 'causanueva', value: '' });
        this.horizontalStepperStep2.addControl('causa' + this.currentfields, new FormControl('', Validators.required))
      }
    }
    else if (step == 3) {
      if (this.currentfieldscon < 3) {
        this.currentfieldscon += 1;
        this.fieldscon.push({ id: 'consec' + this.currentfieldscon, label: 'consecnueva', value: '', id1: 'tipo' + this.currentfieldscon, id2: 'resp' + this.currentfieldscon, id3: 'veri' + this.currentfieldscon, id4: 'fec' + this.currentfieldscon });
        this.horizontalStepperStep3.addControl('consec' + this.currentfieldscon, new FormControl('', Validators.required))
        this.horizontalStepperStep3.addControl('tipo' + this.currentfieldscon, new FormControl('Secundaria', Validators.required))
        this.horizontalStepperStep3.addControl('resp' + this.currentfieldscon, new FormControl(this.datafromlocal.id_proceso, Validators.required))
        this.horizontalStepperStep3.addControl('veri' + this.currentfieldscon, new FormControl('', Validators.required))
        this.horizontalStepperStep3.addControl('fec' + this.currentfieldscon, new FormControl(this.fecha, Validators.required))
      }
    }
  }

  deletecausa(step) {
    if (step == 2) {
      if (this.currentfields > 3) {
        this.fields.splice(this.currentfields - 1);
        this.horizontalStepperStep2.removeControl('causa' + this.currentfields)
        this.currentfields -= 1;
      }
    }
    else if (step == 3) {
      if (this.currentfieldscon > 1) {
        this.fieldscon.splice(this.currentfieldscon - 1);
        this.horizontalStepperStep3.removeControl('consec' + this.currentfieldscon);
        this.horizontalStepperStep3.removeControl('tipo' + this.currentfieldscon);
        this.horizontalStepperStep3.removeControl('resp' + this.currentfieldscon);
        this.horizontalStepperStep3.removeControl('veri' + this.currentfieldscon);
        this.horizontalStepperStep3.removeControl('fec' + this.currentfieldscon);
        this.currentfieldscon -= 1;
      }
    }
  }
}

