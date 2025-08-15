import { Component, OnInit } from '@angular/core';
import { FormGroup, Validators, FormBuilder, FormControl, ValidationErrors } from '@angular/forms';
import { RiskService } from '../../../_services/risk.service';
import { environment } from 'src/environments/environment';
import { Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import { ToolsComponent } from '../../../tools/tools.component';

@Component({
  selector: 'app-add-complaint',
  templateUrl: './add-complaint.component.html',
  styleUrls: ['./add-complaint.component.scss']
})

export class AddComplaintComponent implements OnInit {
  ingresoForm: FormGroup;
  ingresoForm2: FormGroup;
  ingresoForm3: FormGroup;
  tipoid: any = [];
  tipoidselected: string;
  canalRecSelected: string;
  tiposervicioselected: string;
  sucursalselected: string;
  cajeroselected: string;
  tipocajeroselected: number;
  causasAtmlselected: string;
  tipoTarjSelected: string;
  dataperson: any;
  mostrar: boolean = false;
  personab: boolean = false;
  muestra: boolean = false;
  muestraCorreo: boolean = false;

  listcanal: any;
  listservices: any;
  listsucursales: any;
  listCajeros: any;
  listTipoCajero: any;
  listCausaATM: any;
  listTiposTarj: any;
  datamail: { asunto: string; bodymail: string; from_mail: string; to_mail: any; imagen_encabezado: string; titulo: string; nombreempresa: string; paginaweb: string; emailcon: string; adjunto: string; };
  correoprincipal: any;
  bloquearboton: boolean = false;

  dataUsuarioSession: any;

  datasend: {
    identificacion: any,
    tipo_identificacion: any,
    cod_socio: any,
    nombres: any,
    id_servicio: any,
    cod_sucursal: any,
    persona_atendio: any,
    descripcion_queja: any,
    canal: string,
    celular: string,
    convencional: string,
    email: string,
    fechaTransaccion: string,
    numTarjeta: string,
    causaQueja: string,
    ubicacionATM: string,
    valorTransaccion: number,
    tipoTarjeta: string,
    paisTran: string,
    nombreEstablecimiento: string,
    id_proceso: string,
    asigna_responsable: string,
    correo_notif: string,
    usuario: string,
  };

  maxDate: Date;
  longitudIdentificacion: number = 10;

  constructor(private _formBuilder: FormBuilder, public riskService: RiskService, public tools: ToolsComponent,
    public router: Router, private datePipe: DatePipe) {
    this.personab = false;
    this.bloquearboton = false;
  }

  ields = [{ id: 'nombres', label: '', value: '' }, { id: 'telefono', label: '', value: '' }, { id: 'celular', label: '', value: '' }];

  formdynamico = new FormGroup({});

  ngOnInit(): void {
    this.dataUsuarioSession = JSON.parse(localStorage.getItem('currentStoreUser'));
    this.getComplainServices();
    this.getComplainSucursales();
    this.getCausasATM();
    this.getTiposTarj();
    this.getTipoIdentificacion();

    this.ingresoForm = this._formBuilder.group({
      identificacion: ['', [Validators.required, Validators.minLength(this.longitudIdentificacion), Validators.maxLength(this.longitudIdentificacion)]],
      tipoidentificacion: ['', Validators.required],
      nombres: ['', Validators.required],
      telefono: ['', Validators.required],
      celular: ['', Validators.required],
    });

    this.loadIngresoForm2();
    this.maxDate = new Date();

    this.riskService.getCajeros({}).subscribe(resp => {
      //console.log('Respuesta Cajeros: ', resp);
      if (resp.responseCode == 'Ok') this.listCajeros = resp.data.cajeros;
      //console.log('Cajeros; ', this.listCajeros);
    }, err => {
      console.log('error:   ' + err);
    });

    this.listTipoCajero = [
      { id: 1, value: 'Propio' },
      { id: 0, value: 'Otro' }
    ];

    this.tipocajeroselected = 1;

    //////////////////////////////////////////////////////////
    // Cambios solicitados para generar estructuras 20/12/2022
    this.riskService.getCanalQueja().subscribe(resp => {
      console.log('Datos Canal Recepcion:' + resp);
      if (resp.responseCode == 'Ok') this.listcanal = resp.jsonArray;
    }, err => {
      console.log('error:   ' + err);
    });
  }

  loadIngresoForm2() {
    this.ingresoForm2 = this._formBuilder.group({
      servicio: ['', Validators.required],
      fcCanal: ['', Validators.required],
      fechaInconv: new FormControl({ value: new Date(), disabled: false }, Validators.required),
    });
  }

  loadIngresoForm3() {
    this.ingresoForm3 = this._formBuilder.group({
      agencia: [this.sucursalselected, Validators.required],
      cajero: ['', Validators.required],
      persona: ['', Validators.required],
      numTarjeta: ['', Validators.required],
      instFinanciera: ['CREA', Validators.required],
      causaAtm: [this.causasAtmlselected, Validators.required],
      nombreAtm: ['', Validators.required],
      valorTran: ['', Validators.required],
      tipoTarjeta: [this.tipoTarjSelected, Validators.required],
      paisTran: ['', Validators.required],
      establecimientoTran: ['', Validators.required],
      queja: ['', Validators.required],
      //EstDetConcepto: ['', Validators.required],
    });
  }

  changeServicio(element) {
    console.log("Change servicio");
    this.tipocajeroselected = 1;
    this.loadIngresoForm3();
    this.muestra = false;

    if (this.conditionIn(this.tiposervicioselected, ['CRM', 'CRL','COB'])) {
      this.ingresoForm3.removeControl('agencia');
      this.ingresoForm3.removeControl('persona');
      this.ingresoForm3.removeControl('fechaTran');
      this.ingresoForm3.removeControl('numTarjeta');
      this.ingresoForm3.removeControl('causaAtm');
      this.ingresoForm3.removeControl('nombreAtm');
      this.ingresoForm3.removeControl('valorTran');
      this.ingresoForm3.removeControl('tipoTarjeta');
      this.ingresoForm3.removeControl('paisTran');
      this.ingresoForm3.removeControl('establecimientoTran');
      this.ingresoForm3.removeControl('instFinanciera');
      this.ingresoForm3.removeControl('cajero');
    }

    if (this.conditionIn(this.tiposervicioselected, ['VEN', 'BDS', 'OTR', 'DPF', 'CRT', 'ICS'])) {
      this.muestra = true;
      this.ingresoForm3.removeControl('fechaTran');
      this.ingresoForm3.removeControl('numTarjeta');
      this.ingresoForm3.removeControl('causaAtm');
      this.ingresoForm3.removeControl('nombreAtm');
      this.ingresoForm3.removeControl('valorTran');
      this.ingresoForm3.removeControl('tipoTarjeta');
      this.ingresoForm3.removeControl('paisTran');
      this.ingresoForm3.removeControl('establecimientoTran');
      this.ingresoForm3.removeControl('cajero');
    }

    if (this.tiposervicioselected == 'ATM') {
      this.ingresoForm3.removeControl('agencia');
      this.ingresoForm3.removeControl('persona');
      this.ingresoForm3.removeControl('tipoTarjeta');
      this.ingresoForm3.removeControl('paisTran');
      this.ingresoForm3.removeControl('establecimientoTran');
      if (this.tipocajeroselected) this.ingresoForm3.removeControl('nombreAtm');
      if (this.tools.inList(this.causasAtmlselected, [1, 3])) {
        this.ingresoForm3.removeControl('numTarjeta');
        this.ingresoForm3.removeControl('instFinanciera');
      };
      if (this.causasAtmlselected == '8') {
        this.ingresoForm3.removeControl('valorTran');
        this.ingresoForm3.removeControl('numTarjeta');
      };
    }

    if (this.tiposervicioselected == 'TDV') {
      if (this.causasAtmlselected != '5') this.ingresoForm3.removeControl('paisTran');
      this.ingresoForm3.removeControl('agencia');
      this.ingresoForm3.removeControl('persona');
      this.ingresoForm3.removeControl('nombreAtm');
      this.ingresoForm3.removeControl('cajero');
    }
  }

  changeTipoCajero(e) {
    console.log('Change Tipo Cajero: ', e);
    // Cajero propio
    if (e.value) {
      this.ingresoForm3.removeControl('nombreAtm');
      this.ingresoForm3.addControl('cajero', new FormControl('', Validators.required));
    }
    // Cajero externo
    else {
      this.ingresoForm3.removeControl('cajero');
      this.ingresoForm3.addControl('nombreAtm', new FormControl('', Validators.required));
    }
  }

  changeCausaAtm() {
    this.ingresoForm3.addControl('paisTran', new FormControl('', Validators.required));
    if (this.causasAtmlselected != '5') this.ingresoForm3.removeControl('paisTran');
    this.changeServicio('');
  }

  getTipoIdentificacion() {
    this.riskService.getTipoIdentificacionQueja().subscribe(resp => {
      console.log('Tipo Identificacion:', resp);
      if (resp.responseCode == 'Ok') this.tipoid = resp.jsonArray;
    }, err => {
      console.log('error:   ' + err);
    });
  }

  onChangeTipoidentificacion(value) {
    this.longitudIdentificacion = parseInt(this.tipoid.filter(t => t.codigo == value)[0].longitud);
    var identificacion = this.ingresoForm.get('identificacion').value;
    this.ingresoForm.removeControl('identificacion');
    console.log('Tipo Identificacion:', this.tipoid.filter(t => t.codigo == value)[0].codigo);
    if(this.tipoid.filter(t => t.codigo == value)[0].codigo!='P'){
      console.log('Ingresa:');
      this.ingresoForm.addControl('identificacion', new FormControl(identificacion, [Validators.required, Validators.minLength(this.longitudIdentificacion), Validators.maxLength(this.longitudIdentificacion)]));
    }
    else{
      this.ingresoForm.addControl('identificacion', new FormControl(identificacion, [Validators.required, Validators.maxLength(this.longitudIdentificacion)]));
    }
  }

  getComplainServices() {
    this.riskService.getComplainServices().subscribe(resp => {
      console.log('Datos:   ' + resp);
      if (resp.responseCode == 'Ok') this.listservices = resp.jsonArray;
    }, err => {
      this.personab = false;
      console.log('error:   ' + err);
    });
  }

  getCausasATM() {
    this.listCausaATM = [
      { codigo: 1, nombre: "Depósito", servicio: "ATM" },
      { codigo: 2, nombre: "Retiro con tarjeta de débito", servicio: "ATM" },
      { codigo: 7, nombre: "Avance con tarjeta de crédito", servicio: "ATM" },
      { codigo: 3, nombre: "Retiro Smart", servicio: "ATM" },
      { codigo: 8, nombre: "Atasco de tarjeta", servicio: "ATM" },
      { codigo: 4, nombre: "Compras locales", servicio: "TDV" },
      { codigo: 5, nombre: "Compras en el extranjero", servicio: "TDV" },
      { codigo: 6, nombre: "Compras o pagos en línea", servicio: "TDV" },
      { codigo: 9, nombre: "Débito automático no realizado", servicio: "TDV" },
    ];
  }

  getTiposTarj() {
    this.listTiposTarj = [
      { "codigo": 1, "nombre": "TARJETA DÉBITO(VISA)" },
      { "codigo": 2, "nombre": "TARJETA CRÉDITO (MASTERCARD)" }
    ];
  }

  getComplainSucursales() {
    this.riskService.getComplainSucursales().subscribe(resp => {
      if (resp.responseCode == 'Ok') {
        this.listsucursales = resp.jsonArray
        //console.log('ESTA ES LA LISTA DE SERVICIOS',JSON.stringify(this.listsucursales))
      }
    }, err => {
      this.personab = false;
      console.log('error:   ' + err);
    });
  }

  cargadatos() {
    var id = this.ingresoForm.get('identificacion').value;
    this.riskService.getComplainPerson(id).subscribe(resp => {
      console.log('Datos getComplainPerson:', resp);
      if (resp.responseCode == 'Ok') {
        this.personab = true;
        this.mostrar = false;
        this.dataperson = resp.json;

        this.onChangeTipoidentificacion(this.dataperson.tipo_identificacion);
        this.ingresoForm.removeControl('tipoidentificacion');
        this.ingresoForm.removeControl('nombres');
        this.ingresoForm.removeControl('telefono');
        this.ingresoForm.removeControl('celular');
        if (this.dataperson.email == "") {
          this.ingresoForm.addControl('correo', new FormControl('', Validators.required));
          this.muestraCorreo = true;
        }
        else {
          this.ingresoForm.removeControl('correo');
          this.muestraCorreo = false;
        }
      } else {
        this.dataperson = null;
        this.personab = false;
        this.mostrar = true;
        this.muestraCorreo = true;
        this.ingresoForm.addControl('tipoidentificacion', new FormControl('', Validators.required));
        this.ingresoForm.addControl('nombres', new FormControl('', Validators.required));
        this.ingresoForm.addControl('telefono', new FormControl('', Validators.required));
        this.ingresoForm.addControl('celular', new FormControl('', Validators.required));
        this.ingresoForm.addControl('correo', new FormControl('', Validators.required));
      }
    }, err => {
      this.dataperson = null;
      this.personab = false;
      this.mostrar = false;
      this.muestraCorreo = false;
    })
  }

  guardar() {
    try {
      this.bloquearboton = true;

      if (!this.tiposervicioselected) {
        this.bloquearboton = false;
        this.ingresoForm2.controls['servicio'].markAsTouched();
        return;
      }

      if (this.ingresoForm3.get('numTarjeta') && this.tiposervicioselected == 'TDV') {
        this.bloquearboton = false;
        var num: string = this.ingresoForm3.get('numTarjeta').value;
        if (num.toString().length < 4) {
          this.tools.msjAlert('error', 'longitud de tarjeta es menor a 4 caracteres');
          return;
        }
      }

      if (this.ingresoForm2.invalid) {
        this.bloquearboton = false;
        console.log('FORM2 INCORRECTO uno');

        for (const key in this.ingresoForm2.controls) this.ingresoForm2.controls[key].markAsTouched();
        this.tools.getErrorFormGroup(this.ingresoForm2);
        this.tools.msjAlert("error", "Falta ingresar datos");
        return;
      }

      if (this.ingresoForm3.invalid) {
        this.bloquearboton = false;
        console.log('FORM INCORRECTO dos');

        for (const key in this.ingresoForm3.controls) {
          this.ingresoForm3.controls[key].markAsTouched();
        }
        this.tools.getErrorFormGroup(this.ingresoForm3);
        this.tools.msjAlert("error", "Falta ingresar datos");
        return;
      }

      var causa = '';
      var tarj = '';

      var estab = this.listTipoCajero.filter(t => t.id == this.tipocajeroselected)[0].value;
      if (this.tools.inList(this.causasAtmlselected, [2, 7, 9]) && !this.tipocajeroselected) {
        estab = this.ingresoForm3.get('instFinanciera').value;
      }

      if (this.causasAtmlselected) {
        causa = this.searchName(this.listCausaATM, this.ingresoForm3.get('causaAtm') == null ? '' : this.ingresoForm3.get('causaAtm').value);
      }

      if (this.tipoTarjSelected) {
        tarj = this.searchName(this.listTiposTarj, this.ingresoForm3.get('tipoTarjeta') == null ? '' : this.ingresoForm3.get('tipoTarjeta').value);
      }

      var correo_notificacion = this.getMails();
      this.datasend = {
        identificacion: this.ingresoForm.get('identificacion').value,
        tipo_identificacion: this.personab ? this.dataperson.tipo_identificacion : this.ingresoForm.get('tipoidentificacion').value,
        cod_socio: this.personab ? this.dataperson.cod_socio : '',
        nombres: this.personab ? this.dataperson.nombres : this.ingresoForm.get('nombres').value,
        id_servicio: this.tiposervicioselected,
        cod_sucursal: this.sucursalselected == null ? '' : this.sucursalselected,
        persona_atendio: this.ingresoForm3.get('persona') == null ? '' : this.ingresoForm3.get('persona').value,
        descripcion_queja: this.ingresoForm3.get('queja').value,
        canal: "INTERNO|" + this.canalRecSelected,
        convencional: this.personab ? this.dataperson.convencional : this.ingresoForm.get('telefono') == null ? '' : this.ingresoForm.get('telefono').value,
        celular: this.personab ? this.dataperson.celular : this.ingresoForm.get('celular') == null ? '' : this.ingresoForm.get('celular').value,
        email: this.personab && this.dataperson.email ? this.dataperson.email : this.ingresoForm.get('correo') == null ? '' : this.ingresoForm.get('correo').value,
        fechaTransaccion: this.ingresoForm2.get('fechaInconv') == null ? '' : this.datePipe.transform(this.ingresoForm2.get('fechaInconv').value, "dd-MM-yyyy hh:mm:ss"),
        numTarjeta: this.ingresoForm3.get('numTarjeta') == null ? '' : this.ingresoForm3.get('numTarjeta').value,
        causaQueja: causa,
        ubicacionATM: this.ingresoForm3.get('nombreAtm') == null ? this.cajeroselected : this.ingresoForm3.get('nombreAtm').value,
        valorTransaccion: this.ingresoForm3.get('valorTran') == null ? 0 : this.ingresoForm3.get('valorTran').value,
        tipoTarjeta: tarj,
        paisTran: this.ingresoForm3.get('paisTran') == null ? '' : this.ingresoForm3.get('paisTran').value,
        nombreEstablecimiento: this.ingresoForm3.get('establecimientoTran') == null ? estab : this.ingresoForm3.get('establecimientoTran').value,
        id_proceso: this.listservices.filter(t => t.id_servicio == this.tiposervicioselected)[0].id_proceso,
        asigna_responsable: this.listservices.filter(t => t.id_servicio == this.tiposervicioselected)[0].asigna_resp,
        correo_notif: correo_notificacion,
        usuario: this.dataUsuarioSession.detailUsers[0].username
      };

      console.log('Data queja: ', this.datasend);
      this.riskService.savepart1Complain(this.datasend).subscribe(resp => {
        if (resp.responseCode == 'Ok') {
          this.tools.msjAlert("ok", resp.responseMessage);
          console.log("Correo enviado a:", correo_notificacion);
          this.router.navigate(['boards/QUE']);
        }
        else {
          this.tools.msjAlert('error', resp.responseMessage);
          this.bloquearboton = true;
        }
      }, err => {
        this.tools.msjAlert('error', 'Ha ocurrido un error al almacenar:' + err);
        this.router.navigate(['boards/QUE']);
      })
    }
    catch (e) {
      console.log('Error grabar: ', e);
      this.bloquearboton = false;
    }
  }

  getMails() {
    /* Envia un correo en caso de seleccionar queja a una agencia y si es diferente de administracion general*/
    this.correoprincipal = "";        
    try {
      this.correoprincipal = this.listservices.filter(t => t.id_servicio == this.tiposervicioselected)[0].correo;
      if ((this.sucursalselected != null || this.sucursalselected != "") && this.sucursalselected != "0") {
        var correo_agencia = this.listsucursales.filter(t => t.codigo == this.sucursalselected)[0].email;
        if (correo_agencia != null || correo_agencia != "") {
          this.correoprincipal += "," + correo_agencia;
        }
      }
    }
    catch { }
    if(!environment.production) this.correoprincipal="rvelastegui@crea.fin.ec";
    return this.correoprincipal;
  }

  enviarMail(id, to, id_proceso) {
    var asigna = this.listservices.filter(t => t.id_servicio == this.tiposervicioselected)[0].asigna_resp
    var sendTo = environment.production? to : "rvelastegui@crea.fin.ec";
    var txt = asigna == "0" ? "POR FAVOR DESIGNAR RESPONSABLES." : "POR FAVOR INGRESAR CAUSAS Y ACCIONES.";
    var body = 'Se ha ingresado una queja del socio con ID: ' + id + ' - ' + this.datasend.nombres;
    body = body + '<br>Correo: ' + this.datasend.email;
    body = body + '<br>Celular: ' + this.datasend.celular;
    this.datamail = {
      asunto: 'NOTIFICACION DE INGRESO DE QUEJA',
      bodymail: body + '.<br>' + txt,
      from_mail: '',
      to_mail: sendTo,
      imagen_encabezado: '',
      titulo: 'SIC: Quejas',
      nombreempresa: '',
      paginaweb: '',
      emailcon: '',
      adjunto: ''
    };
    this.tools.sendMail(this.datamail, this.router.navigate(['boards/' + localStorage.getItem('idproceso')]));
  }

  public errorHandlingForm2 = (control: string, error: string) => {
    return this.ingresoForm2.controls[control].hasError(error);
  }

  public errorHandling3 = (control: string, error: string) => {
    return this.ingresoForm3.controls[control].hasError(error);
  }

  searchName(lista: any[], index: string): string {
    var name = "";
    try {
      if (lista != null && index != null && index != '0') {
        name = lista.filter(t => t.codigo == index)[0].nombre;
      }
    }
    catch {

    }
    return name;
  }

  conditionIn(val, lista: any[]) {
    return lista.some(e => e === val)
  }
}


