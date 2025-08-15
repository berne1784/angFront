import { DatePipe } from '@angular/common';
import { IfStmt } from '@angular/compiler';
import { Component, OnInit, ɵConsole } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Console } from 'console';
import { forEach } from 'lodash';
import Swal from 'sweetalert2';
import { DiaCrearAnioComponent } from '../dia-crear-anio/dia-crear-anio.component';
import { DataBalanceService } from '../Services/dataBalance.service';

@Component({
  selector: 'app-create-activity',
  templateUrl: './create-activity.component.html',
  styleUrls: ['./create-activity.component.scss']
})
export class CreateActivityComponent implements OnInit {

  datosguardar: any;
  presupuestoInvalido : boolean;

  edit: boolean = false;
  data: any;
  desactivar = "disabled";
  mostrarEdit: boolean;
  mostrarCampos : boolean;

  headProductos = ['Inicio', 'Fin', 'Meta','Logro', 'Entregable', 'Presupuesto','Gasto'];
  currentYear: any;
  meses = [
    { id: 1, nombre: 'Enero' },
    { id: 2, nombre: 'Febrero' },
    { id: 3, nombre: 'Marzo' },
    { id: 4, nombre: 'Abril' },
    { id: 5, nombre: 'Mayo' },
    { id: 6, nombre: 'Junio' },
    { id: 7, nombre: 'Julio' },
    { id: 8, nombre: 'Agosto' },
    { id: 9, nombre: 'Septiembre' },
    { id: 10, nombre: 'Octubre' },
    { id: 11, nombre: 'Noviembre' },
    { id: 12, nombre: 'Diciembre' }];
  meses2 = [
    { id: 1, nombre: 'Enero' },
    { id: 2, nombre: 'Febrero' },
    { id: 3, nombre: 'Marzo' },
    { id: 4, nombre: 'Abril' },
    { id: 5, nombre: 'Mayo' },
    { id: 6, nombre: 'Junio' },
    { id: 7, nombre: 'Julio' },
    { id: 8, nombre: 'Agosto' },
    { id: 9, nombre: 'Septiembre' },
    { id: 10, nombre: 'Octubre' },
    { id: 11, nombre: 'Noviembre' },
    { id: 12, nombre: 'Diciembre' }];
  mesestabla = [
    { id: 1, inicio: '', fin: '', meta: '', entregable: '', presupuesto: 0, logro : '', gasto :'',estadodet : '',obs_act : '', obs_gasto : '', obs_exc :'', anexo_act : '', anexo_gasto :'', anexo_exc : '', cumplimiento: 0, cumplimiento_acumulado: 0, logro_acumulado : 0, meta_acumulado: 0, id_tipo_control : '', observacion_apr : '', fanalisis : '', id_actividad_detalle : ''},
    { id: 2, inicio: '', fin: '', meta: '', entregable: '', presupuesto: 0, logro : '', gasto :'',estadodet : '',obs_act : '', obs_gasto : '', obs_exc :'', anexo_act : '', anexo_gasto :'', anexo_exc : '' , cumplimiento: 0, cumplimiento_acumulado: 0, logro_acumulado : 0, meta_acumulado: 0, id_tipo_control : '', observacion_apr : '', fanalisis : '', id_actividad_detalle : ''},
    { id: 3, inicio: '', fin: '', meta: '', entregable: '', presupuesto: 0, logro : '', gasto :'',estadodet : '',obs_act : '', obs_gasto : '', obs_exc :'', anexo_act : '', anexo_gasto :'', anexo_exc : '' , cumplimiento: 0, cumplimiento_acumulado: 0, logro_acumulado : 0, meta_acumulado: 0, id_tipo_control : '', observacion_apr : '', fanalisis : '', id_actividad_detalle : ''},
    { id: 4, inicio: '', fin: '', meta: '', entregable: '', presupuesto: 0, logro : '', gasto :'',estadodet : '',obs_act : '', obs_gasto : '', obs_exc :'', anexo_act : '', anexo_gasto :'', anexo_exc : '' , cumplimiento: 0, cumplimiento_acumulado: 0, logro_acumulado : 0, meta_acumulado: 0, id_tipo_control : '', observacion_apr : '', fanalisis : '', id_actividad_detalle : ''},
    { id: 5, inicio: '', fin: '', meta: '', entregable: '', presupuesto: 0, logro : '', gasto :'',estadodet : '',obs_act : '', obs_gasto : '', obs_exc :'', anexo_act : '', anexo_gasto :'', anexo_exc : '' , cumplimiento: 0, cumplimiento_acumulado: 0, logro_acumulado : 0, meta_acumulado: 0, id_tipo_control : '', observacion_apr : '', fanalisis : '', id_actividad_detalle : ''},
    { id: 6, inicio: '', fin: '', meta: '', entregable: '', presupuesto: 0, logro : '', gasto :'',estadodet : '',obs_act : '', obs_gasto : '', obs_exc :'', anexo_act : '', anexo_gasto :'', anexo_exc : '', cumplimiento: 0, cumplimiento_acumulado: 0, logro_acumulado : 0, meta_acumulado: 0, id_tipo_control : '', observacion_apr : '', fanalisis : '', id_actividad_detalle : ''},
    { id: 7, inicio: '', fin: '', meta: '', entregable: '', presupuesto: 0, logro : '', gasto :'',estadodet : '',obs_act : '', obs_gasto : '', obs_exc :'', anexo_act : '', anexo_gasto :'', anexo_exc : '' , cumplimiento: 0, cumplimiento_acumulado: 0, logro_acumulado : 0, meta_acumulado: 0, id_tipo_control : '', observacion_apr : '', fanalisis : '', id_actividad_detalle : ''},
    { id: 8, inicio: '', fin: '', meta: '', entregable: '', presupuesto: 0, logro : '', gasto :'',estadodet : '',obs_act : '', obs_gasto : '', obs_exc :'', anexo_act : '', anexo_gasto :'', anexo_exc : '' , cumplimiento: 0, cumplimiento_acumulado: 0, logro_acumulado : 0, meta_acumulado: 0, id_tipo_control : '', observacion_apr : '', fanalisis : '', id_actividad_detalle : ''},
    { id: 9, inicio: '', fin: '', meta: '', entregable: '', presupuesto: 0, logro : '', gasto :'',estadodet : '',obs_act : '', obs_gasto : '', obs_exc :'', anexo_act : '', anexo_gasto :'', anexo_exc : '' , cumplimiento: 0, cumplimiento_acumulado: 0, logro_acumulado : 0, meta_acumulado: 0, id_tipo_control : '', observacion_apr : '', fanalisis : '', id_actividad_detalle : ''},
    { id: 10, inicio: '', fin: '', meta: '', entregable: '', presupuesto: 0, logro : '', gasto :'',estadodet : '',obs_act : '', obs_gasto : '', obs_exc :'', anexo_act : '', anexo_gasto :'', anexo_exc : '' , cumplimiento: 0, cumplimiento_acumulado: 0, logro_acumulado : 0, meta_acumulado: 0, id_tipo_control : '', observacion_apr : '', fanalisis : '', id_actividad_detalle : ''},
    { id: 11, inicio: '', fin: '', meta: '', entregable: '', presupuesto: 0, logro : '', gasto :'',estadodet : '',obs_act : '', obs_gasto : '', obs_exc :'', anexo_act : '', anexo_gasto :'', anexo_exc : '' , cumplimiento: 0, cumplimiento_acumulado: 0, logro_acumulado : 0, meta_acumulado: 0, id_tipo_control : '', observacion_apr : '', fanalisis : '', id_actividad_detalle : ''},
    { id: 12, inicio: '', fin: '', meta: '', entregable: '', presupuesto: 0, logro : '', gasto :'',estadodet : '',obs_act : '', obs_gasto : '', obs_exc :'', anexo_act : '', anexo_gasto :'', anexo_exc : '' , cumplimiento: 0, cumplimiento_acumulado: 0, logro_acumulado : 0, meta_acumulado: 0, id_tipo_control : '', observacion_apr : '', fanalisis : '', id_actividad_detalle : ''}
  ];

  mesestablaTmp = [];


  planform: FormGroup;
  anioform: FormGroup;
  persform: FormGroup;
  objetivoForm: FormGroup;
  lineaForm: FormGroup;
  ingresoForm: FormGroup;
  ingresoForm2: FormGroup;
  tableForm: FormGroup;
  mesInicio: number = 0;
  mesFin: number = 0;
  listEntregable = [{ id: '1', nombre: 'Si' }, { id: '2', nombre: 'No' }]
  mostrarplan: boolean = false;
  mostraranio: boolean = true;
  mostrarperspectiva: boolean = true;
  mostrarobjetivo: boolean = true;
  mostrarlinea: boolean = true;

  dataDelete: any;

  listData: any;

  selectedplan: string = '';
  listplan: any = [];

  selectedanio: string = '';
  listanio: any = [];

  selectedperspectiva: string = '';
  listperspectiva: any = [];

  selectedObjetivo: string = '';
  listObjetivo: any = [];

  selectedLinea: string = '';
  listLinea: any = [];

  selectedResponsable: string = '';
  listResponsable: any = [];

  selectedMedida: string = '';
  listMedida: any = [];

  selectedPeso: string = '';
  listPeso: any = [];

  selectedTipoActividad: string = '';
  listTipoActividad: any = [];

  selectedIntercambio: string = '';
  listIntercambio: any = [];

  selectedRelacion: string = '';
  listRelacion: any = [];

  selectedCondicion: string = '';
  listCondicion: any = [];

  selectedClasificacion: string = '';
  listClasificacion: any = [];

  selectedMedicion: string = '';
  listMedicion: any = [];

  selectedInicio: string = '';
  selectedFin: string = '';

  params: any;

  leap: boolean;
  currentmonths: number = 12;
  restapres: number = 0;
  listanio2: any;
  mesesaux2: any = [];
  mostarrtabla: boolean = false;
  bloquearboton: boolean = false;
  bloqueacampos: boolean = false;
  ;


  constructor(private _formBuilder: FormBuilder,
    public dataService: DataBalanceService,
    private datePipe: DatePipe,
    private route: ActivatedRoute,
    public router: Router,
    public dialog: MatDialog
  ) { this.bloquearboton = false; }

  async ngOnInit(): Promise<void> {
    this.mostrarCampos = false;
    this.presupuestoInvalido = false;
    this.bloquearboton = false;
    this.currentYear = new Date().getFullYear();
    this.initForms();
    await this.fillSelects();

    this.data = '0';

    this.params = this.route.snapshot.paramMap.get('id');

    if (this.params != null) {
      console.log("Editar...");
      this.edit = true;
      this.mostrarEdit = true;
      this.dataDelete = JSON.parse(this.params);
      this.loadInformation(JSON.parse(this.params));

    } else {
      this.setmonths(this.currentYear);
      this.edit = false;
      this.mostrarEdit = false;
    }

  }

  loadInformation(dataEnvio: any) {

    this.loadInforActvity(dataEnvio);
  }

  loadInforActvity(dataEnvio: any) {

    
    this.dataService.getDetailActivity(dataEnvio).subscribe(resp => {
      console.log(resp);
      if (resp.error = 'Ok') {

        this.listData = resp.data;

        this.mostrarCampos = (this.listData.estado == 'PEN');
        console.log(this.mostrarCampos,this.listData.estado,(this.listData.estado == 'PEN'));

        this.data = dataEnvio.id_actividad_cabecera;
        this.selectedplan = this.listData.id_plan;

        this.fillperiodo(this.selectedplan);
        this.selectedanio = this.listData.id_periodo;

        this.setmonths(this.selectedanio);

        this.fillperspectiva(this.selectedplan, this.selectedanio);
        this.selectedperspectiva = this.listData.id_perspectiva;

        this.fillObjetivo(this.selectedplan, this.selectedanio, this.selectedperspectiva);
        this.selectedObjetivo = this.listData.id_objetivo;

        this.fillLinea(this.selectedplan, this.selectedanio, this.selectedperspectiva, this.selectedObjetivo);
        this.selectedLinea = this.listData.id_linea;

        this.anioform.get('addanio').setValue(this.selectedanio);
        this.persform.get('addpers').setValue(this.selectedperspectiva);
        this.objetivoForm.get('addobjetivo').setValue(this.selectedObjetivo);
        this.lineaForm.get('addLinea').setValue(this.selectedLinea);

        this.selectedResponsable = this.listData.id_responsable;
        this.ingresoForm.get('responsable').setValue(this.selectedResponsable);
        this.ingresoForm.get('descripcion').setValue(this.listData.descripcion);
        this.ingresoForm.get('entregable').setValue(this.listData.entregable);
        this.ingresoForm.get('indicador').setValue(this.listData.indicador);

        this.selectedMedida = this.listData.id_tipo_medida;
        this.ingresoForm2.get('medida').setValue(this.selectedMedida);
        this.selectedPeso = this.listData.id_peso;
        this.ingresoForm2.get('peso').setValue(this.selectedPeso);
        this.selectedTipoActividad = this.listData.id_tipo_actividad;
        this.ingresoForm2.get('tipoActividad').setValue(this.selectedTipoActividad);
        this.selectedIntercambio = this.listData.id_intercambio;
        this.selectedRelacion = this.listData.id_relacion_medir;
        this.ingresoForm2.get('relacion').setValue(this.selectedRelacion);
        this.selectedCondicion = this.listData.id_condicion_estrategica;
        this.ingresoForm2.get('condicion').setValue(this.selectedCondicion);
        this.selectedMedicion = this.listData.id_medicion;
        this.ingresoForm2.get('medicion').setValue(this.selectedMedicion);
        this.selectedClasificacion = this.listData.id_clasificacion_actividad;
        this.ingresoForm2.get('clasificacion').setValue(this.selectedClasificacion);
        this.tableForm.get('valor').setValue(this.listData.presupuesto);

        this.planform.get('addplan').setValue(this.selectedplan);

        var iniciof = 0;
        var finf = 0;
        var bandera = true;
        var contador = 1;
        //Detalle
        this.listData.detalle.forEach(element => {
          //console.log(element);
          if (bandera) {
            iniciof = parseInt(element.finicio.split('-')[1]);
            finf = parseInt(element.finicio.split('-')[1]);
            bandera = false;
          } else {
            finf = parseInt(element.finicio.split('-')[1]);
          }

          var data = {
            id: contador,
            inicio: this.datePipe.transform(element.finicio, 'dd/MM/yyyy'),
            fin: this.datePipe.transform(element.ffin, 'dd/MM/yyyy'),
            meta: element.meta, 
            entregable: element.entregable == 'SI' ? '1' : '2', 
            presupuesto: parseFloat(element.presupuestodet),
            logro : element.logro,
            gasto : parseFloat(element.gastos) > 0 ? parseFloat(element.gastos) : 0,
            estadodet : element.estadodet,
            cumplimiento : element.cumplimiento,
            cumplimiento_acumulado : element.cumplimiento_acumulado,
            obs_act : element.observacion_actividad,
            obs_gasto : element.observacion_gasto,
            obs_exc: element.observacion_exceso,
            anexo_act : element.anexo_act,
            anexo_gasto : element.anexo_gasto,
            anexo_exc : element.anexo_exceso,
            logro_acumulado : element.logro_acumulado,
            meta_acumulado : element.meta_acumulado,
            id_tipo_control : element.id_tipo_control,
            observacion_apr : element.observacion_apr,
            fanalisis :this.datePipe.transform(element.fanalisis, 'dd/MM/yyyy HH:mm:ss'),
            id_actividad_detalle : element.id_actividad_detalle
          }

          contador++;
          this.mesesaux2.push(data);

        });
        this.mesestabla = this.mesesaux2;
        localStorage.setItem('monthTable',JSON.stringify(this.mesestabla));

        this.mesInicio = iniciof;
        this.mesFin = finf;

        this.tableForm.get('mesInicio').setValue(iniciof);
        this.tableForm.get('mesFin').setValue(finf);

        this.mostrarplan = true;
        this.mostraranio = true;
        this.mostrarperspectiva = true;
        this.mostrarobjetivo = true;
        this.mostrarlinea = true;

      } else {
        console.log('errorrr')
      }
    }, err => {

    });

  }


  initForms() {

    this.planform = this._formBuilder.group({
      addplan: ['', Validators.required],
    });
    this.anioform = this._formBuilder.group({
      addanio: ['2020', Validators.required],
    });
    this.persform = this._formBuilder.group({
      addpers: ['', Validators.required],
    });
    this.objetivoForm = this._formBuilder.group({
      addobjetivo: ['', Validators.required],
    });
    this.lineaForm = this._formBuilder.group({
      addLinea: ['', Validators.required],
    });
    this.ingresoForm = this._formBuilder.group({
      responsable: ['', Validators.required],
      descripcion: ['', Validators.required],
      entregable: ['', Validators.required],
      indicador: ['', Validators.required],
    });
    this.ingresoForm2 = this._formBuilder.group({
      medida: ['', Validators.required],
      peso: ['', Validators.required],
      tipoActividad: ['', Validators.required],
      intercambio: ['',''],
      relacion: ['', Validators.required],
      condicion: ['', ''],
      clasificacion: ['', Validators.required],
      medicion: ['', Validators.required],
    });
    this.tableForm = this._formBuilder.group({

      mesInicio: ['', Validators.required],
      mesFin: ['', Validators.required],
      valor: ['', Validators.required],
    });

  }
  fillSelects() {
    this.fillPlan();
  }
  fillPlan() {
    this.dataService.getInfo().subscribe(resp => {
      if (resp.error = 'Ok') {
        console.log('filtroooooooooooooooo', resp);
        this.listplan = resp.data.plan;
        this.listanio = resp.data.periodo;

        //para setear la fecha************************************
        /* const toSelect = this.listanio.find(c => c.nombre == this.currentYear);
        console.log('filtroooooooooooooooo', toSelect);
        this.anioform.get('addanio').setValue(toSelect.id); */
        //****************************************************** */
        this.listperspectiva = resp.data.perspectiva;
        this.listObjetivo = resp.data.objetivo;
        this.listLinea = resp.data.linea;
        this.listMedida = resp.data.tipomedida;
        this.listPeso = resp.data.peso;
        this.listTipoActividad = resp.data.tipoactividad;
        this.listRelacion = resp.data.relacionmedir;
        this.listCondicion = resp.data.condicionestrategica;
        this.listClasificacion = resp.data.clasificacionactividad;
        this.listMedicion = resp.data.medicion;

      } else {
        console.log('errorrr')

      }
    }, err => {

    })

    this.dataService.getProcesses().subscribe(resp => {
      if (resp.error = 'Ok') {
        this.listResponsable = resp.data

      } else {
        console.log('errorrr')

      }
    }, err => {

    })


    this.dataService.getPlan().subscribe(resp => {
      //console.log('entra al plaaaaaaaaaaaaaan')
      if (resp.error = 'Ok') {
        //console.log('entra al plaaaaaaaaaaaaaan', resp)
        this.listplan = resp.data

      } else {
        console.log('errorrr')

      }
    }, err => {

    })
  }

  fillperiodo(val) {
    this.selectedanio = ''
    this.listanio = []
    this.dataService.getPeriodo(val).subscribe(resp => {
      //console.log('entra al periodo')
      if (resp.error = 'Ok') {
        //console.log('entra al periodoooo', resp)
        this.listanio = resp.data
        if (this.edit) {
          this.mostraranio = true;
        } else {
          this.mostraranio = false;
        }
      } else {
        console.log('errorrr')

      }
    }, err => {

    })

  }
  fillperspectiva(val1, val2) {
    //console.log('LOS VALORES SON:::   ', val1, val2)
    this.dataService.getPerspectiva(val1, val2).subscribe(resp => {
      //console.log('entra al periodo')
      if (resp.error = 'Ok') {
       //console.log('entra al periodoooo', resp)
        this.listperspectiva = resp.data
        if (this.edit) {
          this.mostrarperspectiva = true;
        } else {
          this.mostrarperspectiva = false;
        }

      } else {
        console.log('errorrr')

      }
    }, err => {

    })

  }
  fillObjetivo(val1, val2, val3) {
    //console.log('LOS VALORES SON:::   ', val1, val2, val3)
    this.dataService.getObjetivo(val1, val2, val3).subscribe(resp => {
      //console.log('entra al periodo')
      if (resp.error = 'Ok') {
        //console.log('entra al periodoooo', resp)
        this.listObjetivo = resp.data
        if (this.edit) {
          this.mostrarobjetivo = true;
        } else {
          this.mostrarobjetivo = false;
        }

      } else {
        console.log('errorrr')

      }
    }, err => {

    })

  }

  fillLinea(val1, val2, val3, val4) {
    //console.log('LOS VALORES SON:::   ', val1, val2, val3, val4)
    this.dataService.getLinea(val1, val2, val3, val4).subscribe(resp => {
      //console.log('entra al   ')
      if (resp.error = 'Ok') {
        //console.log('entra al periodoooo', resp)
        this.listLinea = resp.data
        if (this.edit) {
          this.mostrarlinea = true;
        } else {
          this.mostrarlinea = false;
        }

      } else {
        console.log('errorrr')

      }
    }, err => {

    })

  }

  changePlan(e) {
    this.listanio = [];
    this.listperspectiva = [];
    this.listObjetivo = []
    this.anioform.get('addanio').setValue('');
    this.persform.get('addpers').setValue('');
    this.objetivoForm.get('addobjetivo').setValue('');
    this.selectedanio = '';
    this.selectedperspectiva = '';
    this.selectedObjetivo = '';
    this.listLinea = []
    this.lineaForm.get('addLinea').setValue('');
    this.selectedLinea = '';
    this.fillperiodo(e.value);
  }
  changeAnio(e) {
    this.listperspectiva = [];
    this.listObjetivo = []
    this.persform.get('addpers').setValue('');
    this.objetivoForm.get('addobjetivo').setValue('');
    this.tableForm.get('valor').setValue('');
    this.tableForm.get('mesInicio').setValue('');
    this.tableForm.get('mesFin').setValue('');

    this.currentYear = e.value;
    this.selectedperspectiva = '';
    this.selectedObjetivo = '';
    this.listLinea = []
    this.lineaForm.get('addLinea').setValue('');
    this.selectedLinea = '';
    this.fillperspectiva(this.selectedplan, e.value);
    this.setmonths(e.value);

  }
  changePerspectiva(e) {

    this.listObjetivo = []
    this.objetivoForm.get('addobjetivo').setValue('');
    this.selectedObjetivo = '';
    this.listLinea = []
    this.lineaForm.get('addLinea').setValue('');
    this.selectedLinea = '';
    this.fillObjetivo(this.selectedplan, this.selectedanio, e.value);

  }
  changeObjetivo(e) {
    this.listLinea = []
    this.lineaForm.get('addLinea').setValue('');
    this.selectedLinea = '';
    this.fillLinea(this.selectedplan, this.selectedanio, this.selectedperspectiva, e.value);


  }
  changeLinea(e) {
  }
  changeResponsable(e) {
    //console.log('Entra a cambio de Responsable', e)
  }
  changeMedida(e) {
    //console.log('Entra a cambio de Medida', e)
  }
  changePeso(e) {
    //console.log('Entra a cambio de Peso', e)
  }
  changeTipoActividad(e) {
    //console.log('Entra a cambio de Activad', e)
    if (e.value == '2') {
      this.bloqueacampos = true;
    } else {
      this.bloqueacampos = false;
    }
  }
  changeIntercambio(e) {
    //console.log('Entra a cambio de Intercambio', e)
  }
  changeRelacion(e) {
    //console.log('Entra a cambio de Relacion', e)
  }
  changeCondicion(e) {
    //console.log('Entra a cambio de Condicion', e)
  }
  changeClasificacion(e) {
    //console.log('Entra a cambio de Clasificacion', e)
  }
  changeMedicion(e) {
    //console.log('Entra a cambio de Medicion', e)
  }
  changeInicio(e) {
    //console.log('Entra a cambio de Mes inicio', e)
    this.reloadmeses2();
    this.selectedFin = '0';
    this.tableForm.get('mesFin').setValue('');
    this.mesInicio = e.value;
    this.meses2.splice(0, e.value - 1)
    //console.log('resultado:   ', this.meses2)
    //console.log('indicesss', this.mesInicio, this.mesFin)
    this.mesestabla.splice(0, this.mesInicio - 1)
    //console.log('Tabla:   ', this.mesestabla)
  }
  changeFin(e) {
    this.mostarrtabla = true;
    console.log('Entra a cambio de Mes Fin', e)
    this.reloadTabla();
    this.mesestablaTmp = JSON.parse(localStorage.getItem('monthTable'));
    this.mesFin = e.value;
    var mesesaux = [];
    this.mesestabla.forEach(element => {
      if (element.id >= this.mesInicio && element.id < this.mesFin + 1) {
        //console.log('este es el indice   ', element)     
        element.entregable = '1';
        element.gasto = '0';
        mesesaux.push(element);
      }
      this.mesestabla = mesesaux;
    
    });

    //console.log(this.mesestabla);

    if(this.edit){
      if(this.mesestablaTmp.length>0){
        this.mesestabla.forEach(element => {
          console.log(element);
          var detalle = this.mesestablaTmp.find(e => (e.inicio == element.inicio && e.fin == element.fin));
          if (detalle!=undefined){
            element.presupuesto = detalle.presupuesto;
            element.logro = detalle.logro;
            element.meta = detalle.meta;
            element.estadodet = detalle.estadodet;
            element.entregable = detalle.entregable;
            element.gasto =  detalle.gasto;
            
            element.cumplimiento = detalle.cumplimiento,
            element.cumplimiento_acumulado = detalle.cumplimiento_acumulado,
            element.obs_act = detalle.obs_act,
            element.obs_gasto = detalle.obs_gasto,
            element.obs_exc= detalle.obs_exc,
            element.anexo_act = detalle.anexo_act,
            element.anexo_gasto = detalle.anexo_gasto,
            element.anexo_exc = detalle.anexo_exc,
            element.logro_acumulado = detalle.logro_acumulado,
            element.meta_acumulado = detalle.meta_acumulado,
            element.id_tipo_control = detalle.id_tipo_control,
            element.observacion_apr = detalle.observacion_apr,
            element.fanalisis = detalle.fanalisis,
            element.id_actividad_detalle = detalle.id_actividad_detalle
            //console.log(detalle);
          }
        });
      }
    }


    //console.log(this.mesestablaTmp);
    console.log(this.mesestabla);
    //console.log('resultado:   ', this.meses2)
    //console.log('indicesss', this.mesInicio, this.mesFin)
    this.mesestabla.slice(this.mesInicio, this.mesFin)
    //console.log('Tabla:   ', this.mesestabla)
    this.calculaPrespuesto();

  }
  reloadTabla() {

    this.setmonths(this.currentYear)
  }

  setmonths(fecha) {

    //console.log('El año que llega esa***************************:   ' + this.anioform.get('addanio').value)
    var mesesaux = [];
    for (let index = 1; index <= this.currentmonths; index++) {

      var fechatmp = fecha + '-' + index + '-02';

      //console.log('la fecha tmp es:   ', fechatmp)
      var fecha2 = new Date(fechatmp);
      var primerDia = new Date(fecha2.getFullYear(), fecha2.getMonth(), 1);
      var ultimoDia = new Date(fecha2.getFullYear(), fecha2.getMonth() + 1, 0);

      var iniFormat = this.datePipe.transform(primerDia, 'dd/MM/yyyy');
      var finFormat = this.datePipe.transform(ultimoDia, 'dd/MM/yyyy');

      var data = { id: index, inicio: iniFormat, fin: finFormat, meta: '1', entregable: '', presupuesto: 0, logro : 0, gasto : 0, estadodet : 'PEN',obs_act : '', obs_gasto : '', obs_exc :'', anexo_act : '', anexo_gasto :'', anexo_exc : '', cumplimiento: 0, cumplimiento_acumulado: 0, logro_acumulado : 0, meta_acumulado: 0, id_tipo_control : '', observacion_apr : '', fanalisis : '', id_actividad_detalle : ''}
      mesesaux.push(data);
    }
    this.mesestabla = mesesaux;
  }

  reloadmeses2() {
    this.meses2 = [
      { id: 1, nombre: 'Enero' },
      { id: 2, nombre: 'Febrero' },
      { id: 3, nombre: 'Marzo' },
      { id: 4, nombre: 'Abril' },
      { id: 5, nombre: 'Mayo' },
      { id: 6, nombre: 'Junio' },
      { id: 7, nombre: 'Julio' },
      { id: 8, nombre: 'Agosto' },
      { id: 9, nombre: 'Septiembre' },
      { id: 10, nombre: 'Octubre' },
      { id: 11, nombre: 'Noviembre' },
      { id: 12, nombre: 'Diciembre' }]

  }

  calculaPrespuesto() {
    var valor = this.tableForm.get('valor').value;
    var numeromes = this.mesFin - this.mesInicio + 1;
    console.log('este es el valor', valor, numeromes)
    let input = document.getElementById("mao");
    var suma = 0;
    var calculo = 0;
    this.restapres = 0;
    var contador = 0;
    var indexSI = 0;

    for (let index = 0; index < numeromes; index++) {
      console.log('ENTREGABLEEEEEEE', this.mesestabla[index].entregable)
      if (this.mesestabla[index].entregable == '2') {
        console.log('entra en el if del NOOOOOOOOOOOOOO', index)
        var tmpres: number = +this.mesestabla[index].presupuesto;
        this.restapres = this.restapres + tmpres;
        this.mesestabla[index].presupuesto = 0;
        contador = contador + 1;
        //this.mesestabla.splice(index, 1);

      }

      if (this.mesestabla[index].entregable == '1' || this.mesestabla[index].entregable == '') {
        indexSI = index;
      }
      if(!this.edit){
        this.mesestabla[index].meta = '' + 1;
      }
    }
    var valorresta = this.restapres.toFixed(2)

    var totales = numeromes - contador;

    if ((numeromes - contador) == 0) {
      calculo = 0;
    } else {
      calculo = valor / (numeromes - contador);
    }

    console.log('CALCULO:    ', calculo)
    console.log('numero de meses:    ', totales)
    for (let index = 0; index < numeromes; index++) {
      if (this.mesestabla[index].entregable != '2') {
        this.mesestabla[index].presupuesto = Number(calculo.toFixed(2));
        var tmp: number = +calculo.toFixed(2)
        suma = suma + tmp;
      }
    }

    var res = valor - suma;
    var tmp3: number = +res.toFixed(2)
    var tmp4: number = (tmp == undefined ? 0 : tmp) + tmp3;

    if (totales == 0) {
      this.mesestabla[indexSI].presupuesto = 0;
    } else {
      this.mesestabla[indexSI].presupuesto =  Number(tmp4.toFixed(2));
    }

    //console.log(res);

  }
  cambioMeta(event, i) {

    console.log('entra en el this', event.target.value, i)
    this.mesestabla[i].meta = event.target.value;

  }

  cambioPresupuesto(event, i) {
    console.log('entra en el this', event.target.value, i)
    //var presTmp = this.mesestabla[i].presupuesto;
    //console.log(presTmp);
    //var exesoGasto = false;

    if (Number(event.target.value) < Number(this.mesestabla[i].gasto)){
      this.message('El presupuesto debe ser mayor o igual al gasto');
      this.presupuestoInvalido = true;
      //return;
    }
    this.presupuestoInvalido = false;
    this.mesestabla[i].presupuesto = event.target.value;  

    var numeromes = this.mesFin - this.mesInicio + 1;
    var sumTotal = 0;
    for (let index = 0; index < numeromes; index++) {    
      sumTotal = (sumTotal + Number(this.mesestabla[index].presupuesto));    
    }
    
    this.tableForm.get('valor').setValue(sumTotal);
    //*console.log(sumTotal);
  }

  changEntregable(event, i) {

    this.restapres = 0;
    console.log('entra en el cambo entregable', event.value, i)
    this.mesestabla[i].entregable = event.value;

    console.log('MESES TABLAAAAAAAAAAAAAAAA', this.mesestabla)
    this.calculaPrespuesto();
  }

  save() {

    console.log("Guardar Actividad",this.mesestabla);

    if (this.presupuestoInvalido){
      this.message('El presupuesto debe ser mayor o igual al gasto');
      //return;
    }

    var detalle: any = [];
    var bandera = false;
    var banderaEn = false;

    if ( this.lineaForm.valid && this.ingresoForm.valid && this.ingresoForm2.valid && this.tableForm.valid
      ) {
        console.log('entra en el save')

      this.mesestabla.forEach(element => {
        //console.log(element);

        if (element.entregable == "" || element.entregable == "1") {
          console.log('************************************************ 1')
          banderaEn = true;
        }
        if (element.entregable == "" || element.entregable == "1") {
          if (element.meta != undefined && element.meta != "") {
            detalle.push({
              finicio: element.inicio,
              ffin: element.fin,
              meta: element.meta,
              entregableDet: element.entregable == "" || element.entregable == "1" ? "SI" : "NO",
              logro: (this.edit) ? Number(element.logro) : 0,
              //logro: 0,
              estadoDet: (this.edit) ? element.estadodet : "PEN",
              //estadoDet: "PEN",
              presupuestoDet: Number(element.presupuesto),
              gasto: (this.edit) ? Number(element.gasto) : 0,
              //gasto: 0
              cumplimiento : element.cumplimiento,
              cumplimiento_acumulado : element.cumplimiento_acumulado,
              obs_act : element.obs_act,
              obs_gasto : element.obs_gasto,
              obs_exc: element.obs_exc,
              anexo_act : element.anexo_act,
              anexo_gasto : element.anexo_gasto,
              anexo_exc : element.anexo_exc,
              logro_acumulado : element.logro_acumulado,
              meta_acumulado : element.meta_acumulado,
              id_tipo_control : element.id_tipo_control,
              observacion_apr : element.observacion_apr,
              fanalisis : element.fanalisis,
              id_actividad_detalle : element.id_actividad_detalle
            });
          } else {
            console.log('************************************************ 2')
            bandera = true;
          }
        }
      });
      console.log('************************************************ 3')
      if (bandera) {
        console.log('************************************************ 4',bandera)
        this.message('Complete la Información requerida con *');
        return;
      }

      if (banderaEn == false) {
        this.message('debe seleccionar un Entregable en el detalle de la actividad');
        return;
      }

      this.datosguardar = {
        id_linea: this.selectedLinea,
        id_objetivo: this.selectedObjetivo,
        id_perspectiva: this.selectedperspectiva,
        id_periodo: this.selectedanio,
        id_plan: this.selectedplan,
        id_responsable: this.selectedResponsable,
        codigo: this.data == '0' || this.data == 0 ? null : this.data,
        descripcion: this.ingresoForm.get('descripcion').value,
        entregable: this.ingresoForm.get('entregable').value,
        indicador: this.ingresoForm.get('indicador').value,
        id_tipo_medida: this.selectedMedida,
        id_peso: this.selectedPeso,
        id_tipo_actividad: this.selectedTipoActividad,
        id_intercambio: this.selectedIntercambio,
        id_relacion_medir: this.selectedRelacion,
        id_condicion_estrategica: this.selectedCondicion,
        id_clasificacion_actividad: this.selectedClasificacion,
        id_medicion: this.selectedMedicion,
        estado: (this.edit) ? this.listData.estado : "PEN",
        presupuesto: this.tableForm.get('valor').value,
        detalle: detalle
      }

      console.log(this.datosguardar);
      this.bloquearboton = true;
      this.dataService.save(this.datosguardar).subscribe(resp => {

        if (resp.error != "Error") {

          this.data = resp.data;

          this.mostrarplan = true;
          this.mostraranio = true;
          this.mostrarperspectiva = true;
          this.mostrarobjetivo = true;
          this.mostrarlinea = true;

          Swal.fire({
            icon: 'success',
            title: 'BUEN TRABAJO',
            text: 'Actividad cargada con éxito',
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
        //this.router.navigate(['boards/']); 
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
        console.log('error:   ' + err);

      });

    } else {
      this.message('Complete la Información requerida con *');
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
        
      }
    })
  }

  delete() {
    Swal.fire({
      title: 'Estas seguro?',
      text: "No podrás revertir esto!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Aceptar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {

        this.dataService.delete(this.dataDelete).subscribe(resp => {

          if (resp.error != "Error") {

            Swal.fire({
              icon: 'success',
              title: 'Eliminado!',
              text: 'Su Actividad ha sido eliminada.',
              timer: 4000,
              onOpen: (toast) => {
                toast.addEventListener('mouseenter', Swal.stopTimer)
                toast.addEventListener('mouseleave', Swal.resumeTimer)
              
              }
              //footer: '<a href>Why do I have this issue?</a>'
            });

            this.router.navigate(['boards/data6/list']);
          } else {
            Swal.fire({
              title: 'Error',
              text: 'Ha ocurrido un error al eliminar:   ' + resp.mensaje,
              position: 'bottom-end',
              showConfirmButton: false,
              timer: 2000,
              timerProgressBar: true,
              onOpen: (toast) => {
                toast.addEventListener('mouseenter', Swal.stopTimer)
                toast.addEventListener('mouseleave', Swal.resumeTimer)
               
              }
            })
          }

          /* this.router.navigate(['boards/']); */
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
             
            }
          })
          //console.log('error:   ' + err);

        });
      }
    })
  }

  abrirModalAnio(){
    const dialogRef = this.dialog.open(DiaCrearAnioComponent, {
      width: '1000px',
      data:{
        listplan: this.listplan
      }
    });
  }

}
