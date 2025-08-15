import {Component, OnInit} from '@angular/core';
import {TcServicesService} from '../../services/tc-services.service';
import {ConfirmationService, MessageService} from 'primeng/api';
import {AuthenticationService} from 'src/app/_services/authentication.service';
import Swal from 'sweetalert2';

@Component({
    selector: 'app-gestiontc',
    templateUrl: './gestiontc.component.html',
    styleUrls: ['./gestiontc.component.scss']
})
export class GestiontcComponent implements OnInit {

    numerador: number = 0;
    denominador: number = 0;
    id_tarjeta: any;
    codigo_socio: any;
    nombres: any;
    identificacion: any;
    gps: any;
    tc: any;
    diasmora: any;
    pago_minimo: any;
    telefono: any;
    celular: any;
    listtcs: any = [];
    listGestiones: any = [];
    listGestionesHist: any = [];
    listIdsUsuarios: any = [];
    num_id_ingre: any;
    monto_aprobacion: any;
    deuda_total: any;
    tc_esco: any;
    codigo_gestion: any;
    id_gestion: any;
    descripcion: any;
    num_registros: any;
    observaciones: any;
    currentUser: any;
    calificacion_actual: any;
    cols: any [];
    totalRecords: number = 0;
    totalRegistros: number = 0;
    totalReg: number = 0;
    totalRegTel: number = 0;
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
    cuenta: any;
    cupo_disponible: any;
    pago_min: any;
    fecha_pago: any;
    saldo_diferido: any;
    autorizaciones: any;
    estado_plastico: any;
    provision_actual: any;
    calificacion_proyectada: any;
    provision_proyectada: any;
    valorvencido: any;
    loading = false;

    constructor(private authenticationService: AuthenticationService,
                private service: TcServicesService,
                private messageService: MessageService,) {
    }

    ngOnInit(): void {
        this.listarGestionesTC();
        this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];

        this.cols = [
            {field: 'fecha', header: 'Fecha'},
            {field: 'nro_not_sic', header: 'Nro. Notificación'},
            {field: 'desc', header: 'Descripción'},
            {field: 'observaciones', header: 'Observaciones'},
            {field: 'fecha_compromiso', header: 'Fecha Compromiso'},
            {field: 'hora_compromiso', header: 'Hora Compromiso'},
            {field: 'monto_compromiso', header: 'Monto Compromiso'},
            {field: 'usuario', header: 'Usuario'},
            {field: 'usuario_active', header: 'Usuario Active'},

        ];
        this.columasTel = [
            {field: 'observaciones', header: 'Observaciones'},
            {field: 'tipo', header: 'Tipo'},
            {field: 'numero', header: 'Número'}
        ];
    }

    obtenerTCs() {
        if (!this.num_id_ingre) {
            this.mostarMensajes('Campo vacío', 'Ingrese un número de identificación');
            return;
        }
        if (!(/^\d+$/.test(this.num_id_ingre))) {
            this.mostarMensajes('Campo inválido', 'El campo debe contener números');
            return;
        }
        this.loading = true;
        this.service.getTCsbyId(this.num_id_ingre).subscribe(resp => {
            this.loading = false;
            if (resp.error = 'Ok') {
                console.log('filtroooooooooooooooo', resp);
                this.listtcs = resp.data.tarjetas;
                this.codigo_socio = this.listtcs[0].codigo_persona;
                this.num_registros = this.listtcs.length;
                console.log('num_registros: ', this.num_registros);
            } else {
                console.log('errorrr');
            }
        }, err => {
            this.loading = false;
        });
    }

    fillTC() {
        this.loading = true;
        this.service.getInfoTC(this.tc_esco, this.codigo_socio).subscribe(resp => {
            this.loading = false;
            if (resp.error = 'Ok') {
                console.log('respuestaaaa', resp);
                this.nombres = resp.data.nombres;
                this.identificacion = resp.data.identificacion;
                this.tc = resp.data.tc;
                this.gps = resp.data.gps;
                this.cuenta = resp.data.cuenta;
                this.diasmora = resp.data.diasmora;
                this.pago_minimo = resp.data.pago_minimo;
                this.calificacion_actual = resp.data.calificacion_actual;
                this.telefono = resp.data.telefono;
                this.celular = resp.data.celular;
                this.cuenta = resp.data.cuenta;

                this.monto_aprobacion = resp.data.monto_aprobacion;
                this.deuda_total = resp.data.deuda_total;
                this.cupo_disponible = resp.data.cupo_disponible;
                this.pago_min = resp.data.pago_min;
                this.fecha_pago = resp.data.fecha_pago;
                this.saldo_diferido = resp.data.saldo_diferido;
                this.autorizaciones = resp.data.autorizaciones;
                this.estado_plastico = resp.data.estado_plastico;
                this.provision_actual = resp.data.provision_actual;
                this.calificacion_proyectada = resp.data.calificacion_proyectada;
                this.provision_proyectada = resp.data.provision_proyectada;
                this.valorvencido = resp.data.valorvencido;

                this.listGestionesHist = resp.data.gestiones;
                this.tablaTelefonos = resp.data.telefonos;

            } else {
                console.log('errorrr');
            }
        }, err => {
            this.loading = false;
        });
    }

    obtenerTC() {
        this.obtenerTCs();
    }

    comenzarGestion() {
        console.log('identificacion', this.listIdsUsuarios[this.contadorIds].identificacion);
        this.num_id_ingre = this.listIdsUsuarios[this.contadorIds].identificacion;
        this.obtenerTCs();
    }

    cambioOpcion() {
        this.nombres = '';
        this.identificacion = '';
        this.tc = '';
        console.log('value', this.value);
        if (this.value == 'automatico') {
            this.obtenerIdsAutomaticas();
        }
    }

    obtenerIdsAutomaticas() {
        this.listIdsUsuarios = null;
        this.loading = true;
        this.service.getIdsUsuarios(this.currentUser.username).subscribe(resp => {
            this.loading = false;
            if (resp.error = 'Ok') {
                console.log('listIdsUsuarios', resp.data.identificaciones);
                this.listIdsUsuarios = resp.data.identificaciones;
                this.totalIds = this.listIdsUsuarios.length;
                this.denominador = this.totalIds;
                if (this.totalIds == 0) {
                    Swal.fire({
                        title: 'Error',
                        text: 'No posee gestiones por realizar',
                        position: 'bottom-end',
                        showConfirmButton: false,
                        timer: 2000,
                        timerProgressBar: true,
                        onOpen: (toast) => {
                            toast.addEventListener('mouseenter', Swal.stopTimer);
                            toast.addEventListener('mouseleave', Swal.resumeTimer);
                            var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3');
                            zippi.play();
                        }
                    });
                }
            } else {
                console.log('errorrr');
            }
        }, err => {
            this.loading = false;
        });
    }

    listarGestionesTC() {
        this.listGestiones = null;
        this.loading = true;
        this.service.getGestionesTC().subscribe(resp => {
            this.loading = false;
            if (resp.error = 'Ok') {
                console.log('listGestiones', resp.data.gestiones);
                this.listGestiones = resp.data.gestiones;
            } else {
                console.log('errorrr');
            }
        }, err => {
            this.loading = false;
        });
    }

    onChangeGestion(event: any) {
        console.log('gestion', this.codigo_gestion);
        console.log('desc_gestion', this.id_gestion);
        if (this.codigo_gestion != 1) {
            this.fecha_comp = null;
            this.monto_comp = 0;
        }
    }

    onChangeTC(event: any) {
        console.log('tc', this.tc_esco);
        this.fillTC();
    }

    guardarGestionTC() {
        console.log('value', this.value);
        console.log('tc_esco', this.tc_esco);
        this.loading = true;
        this.service.saveGestionTC(this.tc_esco, this.id_gestion, this.observaciones, this.currentUser.username,
            this.fecha_comp, this.monto_comp, this.num_id_ingre, this.value)
            .subscribe(
                data => {
                    this.loading = false;
                    this.messageService.add({severity: 'success', summary: 'Ok', detail: data.mensaje, life: 5000});
                    console.log('contadorCreds_Antessuma', this.contadorCreds);
                    this.contadorCreds = this.contadorCreds + 1;
                    //console.log('credcontadorIdsito', this.contadorIds);
                    //console.log('totalIds', this.totalIds);
                    console.log('contadorCreds', this.contadorCreds);
                    console.log('num_registros', this.num_registros);
                    if (this.contadorCreds == this.num_registros) {
                        console.log('entra al IF');
                        this.contadorIds = this.contadorIds + 1;
                        this.numerador = this.contadorIds;
                        if (this.contadorIds < this.totalIds) {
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
                                    toast.addEventListener('mouseenter', Swal.stopTimer);
                                    toast.addEventListener('mouseleave', Swal.resumeTimer);
                                    var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3');
                                    zippi.play();
                                }
                            });
                        } else {
                            Swal.fire({
                                icon: 'success',
                                title: 'MUCHAS GRACIAS',
                                text: 'Ha finalizado todas sus gestiones asignadas',
                                timer: 4000,
                                onOpen: (toast) => {
                                    toast.addEventListener('mouseenter', Swal.stopTimer);
                                    toast.addEventListener('mouseleave', Swal.resumeTimer);
                                    var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3');
                                    zippi.play();
                                }
                            });
                        }
                    } else {
                        console.log('entra al else');
                        this.id_gestion = '';
                        this.observaciones = '';
                    }
                },
                error => {
                    this.loading = false;
                    console.log('error: ', error);
                    Swal.fire({
                        title: 'Error',
                        text: 'Ha ocurrido un error al almacenar: ',
                        position: 'bottom-end',
                        showConfirmButton: false,
                        timer: 2000,
                        timerProgressBar: true,
                        onOpen: (toast) => {
                            toast.addEventListener('mouseenter', Swal.stopTimer);
                            toast.addEventListener('mouseleave', Swal.resumeTimer);
                            var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3');
                            zippi.play();
                        }
                    });
                });

    }


    mostarMensajes(title, text) {
        Swal.fire({
            title,
            text,
            position: 'center',
            showConfirmButton: true,
            timer: 5000,
            timerProgressBar: true
        });
    }

}
