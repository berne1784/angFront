import { Component, OnInit, TemplateRef } from '@angular/core';
import { CreditoServicesService } from '../../services/credito-services.service';
import { ConfirmationService, MessageService } from 'primeng/api';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import Swal from "sweetalert2";

interface Relacion {
  name: string;
  code: string;
}

@Component({
  selector: 'app-gestion',
  templateUrl: './gestion.component.html',
  styleUrls: ['./gestion.component.scss']
})
export class GestionComponent implements OnInit {

  numerador: number = 0; 
  denominador: number = 0;
  credito: any;
  numero_credito: any;
  codigo_socio: any;
  nombres: any;
  identificacion: any;
  listtabla: any = [];
  listcreditos: any = [];
  listGestiones: any = [];
  listGestionesHist: any = [];
  listIdsUsuarios: any = [];
  num_id_ingre: any;
  num_cred_esco: any;
  codigo_gestion: any;
  id_gestion: any;
  descripcion: any;
  num_registros: any;
  observaciones: any;
  currentUser: any;
  c_improductiva_actual: any;
  valor_total: any;
  diasmora_actual: any;
  validacion_garante: any;
  validacion_codeudor: any;
  tipo_credito: any;
  tipo_garantia: any;
  saldo_ahorros: any;
  calificacion_inicial: any;
  calificacion_actual: any;
  calificacion_proyectada: any;
  provision_inicial: any;
  provision_actual: any;
  provision_proyectada: any;
  estado_credito: any;
  listPagos: any = [];
  cols: any [];
  cols1: any [];
  totalRecords: number = 0;
  totalRegistros: number = 0;
  totalReg: number = 0;
  totalRegTel: number = 0;
  tablaAmortiza: any = [];
  tablaCuotasVen: any = [];
  tablaTelefonos: any = [];
  columnas: any [];
  colums: any [];
  columasTel: any [];
  totalIds: number = 0;
  contadorIds: number = 0;
  contadorCreds: number = 0;
  stateOptions: any[] = [{label: 'Manual', value: 'manual'}, {label: 'Automático', value: 'automatico'}];
  value: string;
  fecha_comp: Date[] | undefined;
  monto_comp: number = 0;
  agencia: any;
  capital_vencido: any;
  interes_vencido: any;
  mora_vencido: any;
  cuenta: any;
  cuotas_canceladas: any;
  cuotas_faltantes: any;
  saldo_capital: any;
  dias_promedio: any;
  fecha_credito: any;
  oficial_gestiona: any;
  fecha_cuota: any;
  cuotas_vencidas: any;
  checked: boolean;
  relaciones: Relacion[] | undefined;
  selectedRelacion: any;
  nuevoTel: any;
  numero_sic: any;

  constructor(private authenticationService: AuthenticationService,
    private service: CreditoServicesService,
    private messageService: MessageService,) { }

  ngOnInit(): void {
    this.listarGestiones();
    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
    this.selectedRelacion={ name: '', code: '' };
    this.cols = [
      { field: 'fecha', header: 'Fecha' },
      { field: 'valor', header: 'Valor' },
      { field: 'capital', header: 'Capital' },
      { field: 'interes', header: 'Interes' },
      { field: 'mora', header: 'Mora' },
      { field: 'orden', header: 'Orden' },
      { field: 'dias_mora', header: 'Dias Mora' }
      
    ];
    this.columnas = [
      { field: 'orden', header: 'Orden' },
      { field: 'fecha', header: 'Fecha' },
      { field: 'saldo', header: 'Saldo' },
      { field: 'capital', header: 'Capital' },
      { field: 'interes', header: 'Interes' },
      { field: 'pago', header: 'Pago' },
      { field: 'rubros', header: 'Rubros' },
      { field: 'total', header: 'Total' }
      
    ];
    this.colums = [
      { field: 'nro', header: 'Nro.' },
      { field: 'credito', header: 'Crédito' },
      { field: 'total', header: 'Total'}
      
    ];
    this.columasTel = [
      { field: 'observaciones', header: 'Observaciones'},
      { field: 'tipo', header: 'Tipo' },
      { field: 'numero', header: 'Número' }      
    ];

    this.cols1 = [
      { field: 'fecha', header: 'Fecha' },
      //{ field: 'nro_not_sic', header: 'Nro. Notificación' },
      //{ field: 'desc', header: 'Descripción' },
      { field: 'observaciones', header: 'Observaciones' },
      //{ field: 'fecha_compromiso', header: 'Fecha Compromiso' },
      //{ field: 'hora_compromiso', header: 'Hora Compromiso' },
      //{ field: 'monto_compromiso', header: 'Monto Compromiso' },
      { field: 'usuario', header: 'Usuario' },
      //{ field: 'usuario_active', header: 'Usuario Active' },
    ];

    this.relaciones = [
      { name: 'Deudor', code: 'D' },
      { name: 'Codeudor', code: 'C' },
      { name: 'Garante', code: 'G' },
      { name: 'Familiar', code: 'F' }
  ];
  }

  obtenerCreditos() {
    this.service.getCreditosbyId(this.num_id_ingre).subscribe(resp => {
      if (resp.error = 'Ok') {
        console.log('filtroooooooooooooooo', resp);
        this.listcreditos = resp.data.creditos;
        this.num_registros = this.listcreditos.length;
        console.log('num_registros: ', this.num_registros);
      } else {
        console.log('errorrr')
      }
    }, err => {
  })
}

  fillCredito() {
      this.service.getInfoCreditos(this.num_cred_esco).subscribe(resp => {
      if (resp.error = 'Ok') {
        console.log('respuestaaaa', resp);
        this.codigo_socio = resp.data.codigo_socio;
        this.nombres = resp.data.nombres;
        this.identificacion = resp.data.identificacion;
        this.numero_credito = resp.data.numero_credito;
        this.c_improductiva_actual = resp.data.c_improductiva_actual;
        this.valor_total = resp.data.valor_total;
        this.diasmora_actual = resp.data.diasmora_actual;
        this.validacion_garante = resp.data.validacion_garante;
        this.validacion_codeudor = resp.data.validacion_codeudor;
        this.tipo_credito = resp.data.tipo_credito;
        this.tipo_garantia = resp.data.tipo_garantia;
        this.saldo_ahorros = resp.data.saldo_ahorros;
        this.calificacion_inicial = resp.data.calificacion_inicial;
        this.calificacion_actual = resp.data.calificacion_actual;
        this.calificacion_proyectada = resp.data.calificacion_proyectada
        this.provision_inicial = resp.data.provision_inicial;
        this.provision_actual = resp.data.provision_actual;
        this.provision_proyectada = resp.data.provision_proyectada
        this.estado_credito = resp.data.estado_credito;
        this.agencia = resp.data.agencia;
        this.cuotas_canceladas = resp.data.cuotas_canceladas;
        this.cuotas_faltantes = resp.data.cuotas_faltantes;
        this.saldo_capital = resp.data.saldo_capital;
        this.dias_promedio = resp.data.dias_promedio;
        this.capital_vencido = resp.data.capital_vencido;
        this.interes_vencido = resp.data.interes_vencido;
        this.mora_vencido = resp.data.mora_vencido;
        this.cuenta = resp.data.ncuenta;
        this.fecha_credito = resp.data.fecha_credito;
        this.oficial_gestiona = resp.data.oficial_gestiona;
        this.fecha_cuota = resp.data.fecha_cuota;
        this.cuotas_vencidas = resp.data.cuotas_vencidas;
        this.numero_sic = resp.data.numero_sic;

        this.listPagos = resp.data.historico_pagos;
        this.tablaAmortiza = resp.data.tabla_amortiza;
        this.tablaCuotasVen = resp.data.tabla_cuotas_ven;
        this.tablaTelefonos = resp.data.telefonos;
        this.listGestionesHist = resp.data.gestiones;

      } else {
        console.log('errorrr')
      }
    }, err => {
    })
  }

  getCreditoId() {
      this.service.getInfoCreditos(this.num_id_ingre).subscribe(resp => {
      if (resp.error = 'Ok') {
        console.log('filtroooooooooooooooo', resp);
        this.codigo_socio = resp.data.codigo_socio;
        this.nombres = resp.data.nombres;
        this.identificacion = resp.data.identificacion;
        this.numero_credito = resp.data.numero_credito;
      } else {
        console.log('errorrr')
      }
    }, err => {
    })
  }

  obtenerCredito(){
    this.obtenerCreditos();
  }

  comenzarGestion(){
      console.log('identificacion', this.listIdsUsuarios[this.contadorIds].identificacion);
      this.num_id_ingre = this.listIdsUsuarios[this.contadorIds].identificacion;
      this.obtenerCreditos();
    
  }

  cambioOpcion(){
    this.nombres = '';
    this.identificacion = '';
    this.numero_credito = '';
    console.log('value', this.value);
    if(this.value == 'automatico'){
      this.obtenerIdsAutomaticas();
    }
  }

  obtenerIdsAutomaticas(){
    this.listIdsUsuarios = null;
    this.service.getIdsUsuarios(this.currentUser.username).subscribe(resp => {
      if (resp.error = 'Ok') {
        console.log('listIdsUsuarios', resp.data.identificaciones);
          this.listIdsUsuarios = resp.data.identificaciones;
          this.totalIds = this.listIdsUsuarios.length;
          this.denominador = this.totalIds;
          if(this.totalIds == 0){
            Swal.fire({
              title: 'Error',
              text: 'No posee gestiones por realizar',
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
        } else {
          console.log('errorrr')
        }
      }, err => {
      })
  }


  listarGestiones() {
    this.listGestiones = null;
    this.service.getGestiones().subscribe(resp => {
      if (resp.error = 'Ok') {
        console.log('listGestiones', resp.data.gestiones);
          this.listGestiones = resp.data.gestiones;
        } else {
          console.log('errorrr')
        }
      }, err => {
      })
  }

  onChangeGestion(event : any){
    console.log('gestion', this.codigo_gestion);
    console.log('desc_gestion', this.id_gestion);
    if(this.codigo_gestion != 1){
      this.fecha_comp = null;
      this.monto_comp = 0;
    }
  }

  onChangeCredito(event : any){
    console.log('credito', this.num_cred_esco);
    this.fillCredito();
  }

  onChangeNuevoTel(event : any){
    this.selectedRelacion = '';
    this.nuevoTel = '';

  }

  onChangeRelacion(event : any){
    console.log('selectedRelacion: ', this.selectedRelacion.code);
  }

  guardarGestion(){
    console.log('selectedRelacion: ', this.selectedRelacion.code);
    this.service.saveGestion(this.num_cred_esco,this.id_gestion, this.observaciones,this.currentUser.username, 
      this.c_improductiva_actual, this.valor_total, this.diasmora_actual, this.fecha_comp, this.monto_comp, 
      this.num_id_ingre, this.value, this.nuevoTel, this.selectedRelacion.code)
    .subscribe(
      data => {
        this.messageService.add({ severity: 'success', summary: 'Ok', detail: data.mensaje, life: 5000 });
        console.log('contadorCreds_Antessuma', this.contadorCreds);
        this.contadorCreds = this.contadorCreds + 1;
        //console.log('credcontadorIdsito', this.contadorIds);
        //console.log('totalIds', this.totalIds);
        //console.log('contadorCreds', this.contadorCreds);
        console.log('contadorIds', this.contadorIds);
        if (this.contadorCreds==this.num_registros){
          console.log('entra al IF');
          this.contadorIds = this.contadorIds + 1;
          this.numerador = this.contadorIds;
          console.log('contadorIds2', this.contadorIds);
          if (this.contadorIds<this.totalIds){
            console.log('entra al segundo IF');
            this.contadorCreds = 0;
            this.observaciones = '';
            this.id_gestion = '';
            this.comenzarGestion();
            Swal.fire({
              icon: 'success',
              title: 'BUEN TRABAJO',
              text: 'Gestión guardada correctamente..',
              timer: 4000,
              onOpen: (toast) => {
                toast.addEventListener('mouseenter', Swal.stopTimer)
                toast.addEventListener('mouseleave', Swal.resumeTimer)
                var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
                zippi.play();
              }
            });
          }
          else{
            Swal.fire({
              icon: 'success',
              title: 'MUCHAS GRACIAS',
              text: 'Ha finalizado todas sus gestiones asignadas',
              timer: 4000,
              onOpen: (toast) => {
                toast.addEventListener('mouseenter', Swal.stopTimer)
                toast.addEventListener('mouseleave', Swal.resumeTimer)
                var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
                zippi.play();
              }
            });
          }
        }
        else{
          console.log('entra al else');
          this.id_gestion = '';
          this.observaciones = '';
        }
      },
      error => {
        console.log("error: ", error);
        Swal.fire({
          title: 'Error',
          text: 'Ha ocurrido un error al almacenar: ',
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
      });
      this.selectedRelacion = '';
      this.nuevoTel = '';
      this.checked = false;
    }
  

}
