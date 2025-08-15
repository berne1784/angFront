import { Component, OnInit, ViewChild } from "@angular/core";
import { FormBuilder } from "@angular/forms";
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { RiskService } from '../../../_services/risk.service';
import { DataBalanceService } from 'src/app/main/apps/scrumboard/databalance/Services/dataBalance.service';
import { Router } from "@angular/router";
import Swal from 'sweetalert2';

export interface PeriodicElement {
    name: string;
    position: number;
    weight: number;
    symbol: string;
}

var ELEMENT_DATA6: PeriodicElement[] = [];

@Component({
    selector: 'app-qry-risk-inv',
    templateUrl: './risk-inv-ing.component.html',
    styleUrls: ['./risk-inv-ing.component.scss'],
})

export class RiskInvIngComponent implements OnInit {
    inventario: any;
    listTipoActivo: any[];
    listTipo: any[];
    listEstado: any[];
    listTipoAcceso: any[];
    listTipoRiesgo: any[];
    invDialog: boolean = false;
    submitted: boolean = false;
    data: any;

    displayedColumns: string[] = ['id', 'nombre', 'descripcion', 'ip', 'hostname', 'custodio', 'editar'];
    dataSource6 = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA6);
    @ViewChild(MatPaginator) paginator: MatPaginator;

    constructor(private _formBuilder: FormBuilder,
        public dataService: DataBalanceService,
        public router: Router,
        public riskService: RiskService) {

    }

    ngOnInit(): void {
        this.inventario = {};
        this.listTipoActivo = [
            { label: 'LAPTOP', value: 'LAPTOP' },
            { label: 'SERVICIOS', value: 'SERVICIOS' }
        ];
        this.listTipo = [
            { label: 'VIRTUAL', value: 'VIRTUAL' },
            { label: 'FISICO', value: 'FISICO' }
        ];
        this.listEstado = [
            { label: 'ACTIVO', value: 'ACTIVO' },
            { label: 'INACTIVO', value: 'INACTIVO' }
        ];
        this.listTipoAcceso = [
            { label: 'RESTRINGIDO', value: 'RESTRINGIDO' },
            { label: 'COMPARTIDO', value: 'COMPARTIDO' }
        ];
        this.listTipoRiesgo = [
            { label: 'BAJO', value: 'BAJ'},
            { label: 'MEDIO', value: 'MED'},
            { label: 'ALTO', value: 'ALT'},
            { label: 'CRITICO', value: 'CRI'}
        ];

        this.cargarDatosInv();
    }

    cargarDatosInv() {
        this.data = {};
        this.riskService.getInventarioSI(this.data).subscribe(async resp => {
            console.log('Datos:', resp);
            if (resp.error = 'Ok') {
                this.dataSource6 = new MatTableDataSource<PeriodicElement>(resp.data.registros);

                this.dataSource6.paginator = this.paginator;
                this.paginator._intl.itemsPerPageLabel = 'Items por página';
            } else {
                console.log('error')
            }
        }, err => {
            //console.log('error:   ' + err);
        })
    }

    openNew() {
        this.inventario = {};
        this.invDialog = true;
        this.submitted = false;
    }

    hideDialog() {
        this.invDialog = false;
        this.submitted = false;
    }

    save() {
        this.submitted = true;
        if (this.inventario.nombre == null ||
            this.inventario.descripcion == null ||
            this.inventario.tipo_activo == null ||
            this.inventario.ip == null ||
            this.inventario.hostname == null ||
            this.inventario.tipo == null ||
            this.inventario.ubicacion == null ||
            this.inventario.estado == null ||
            this.inventario.so == null ||
            this.inventario.tipo_acceso == null ||
            this.inventario.acceso_a == null ||
            this.inventario.custodio == null) {
            this.msjPantalla('error', 'Faltan datos por ingresar');
            return;
        }

        this.data = this.inventario;
        this.riskService.saveInventarioSI(this.data).subscribe(async resp => {
            console.log('Datos:', resp);
            if (resp.response = 'Ok') {
                this.msjPantalla('ok', 'Registro Grabado');                
                this.hideDialog();
                this.cargarDatosInv();
            }
            else console.log('responseCode');
        }, err => {
            //console.log('error:   ' + err);
        })
    }

    applyFilter(filterValue: string) {
        filterValue = filterValue.trim(); // Remove whitespace
        filterValue = filterValue.toLowerCase(); // Datasource defaults to lowercase matches
        this.dataSource6.filter = filterValue;
    }

    editar(element) {
        console.log('Editar: ', element);
        this.inventario = element;
        this.invDialog = true;
        this.submitted = false;
    }

    msjPantalla(tipo = 'ok', msj) {
        Swal.fire({
            icon: tipo == "ok" ? 'success' : 'error',
            title: tipo == "ok" ? 'BUEN TRABAJO' : 'Error',
            text: msj,
            timer: 3000,
            onOpen: (toast) => {
                toast.addEventListener('mouseenter', Swal.stopTimer)
                toast.addEventListener('mouseleave', Swal.resumeTimer)
                var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
                zippi.play();
            }
            //footer: '<a href>Why do I have this issue?</a>'
        });
    }
}