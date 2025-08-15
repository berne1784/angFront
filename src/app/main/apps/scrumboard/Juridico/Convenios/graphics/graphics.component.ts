import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ApexAxisChartSeries, ApexChart, ApexDataLabels, ApexFill, ApexGrid, ApexLegend, ApexNoData, ApexNonAxisChartSeries, ApexPlotOptions, ApexResponsive, ApexStroke, ApexTheme, ApexTitleSubtitle, ApexXAxis, ApexYAxis, ChartComponent } from 'ng-apexcharts';
//import { ContractsService } from '../../Contracts/Services/Contracts.service';
import { ListContractsService } from '../../Contracts/list-contracts/list-contracts.service';
import { first } from 'rxjs/operators';
import {Observable} from 'rxjs';
import {map, startWith} from 'rxjs/operators';
import { MessageService } from 'primeng/api';
/**
 * 
 */
@Component({
  selector: 'app-graphics',
  templateUrl: './graphics.component.html',
  styleUrls: ['./graphics.component.scss'],
  providers: [MessageService]
})
/**
 * 
 */
export class GraphicsContractsComponent implements OnInit, AfterViewInit {

  //options: string[] = ['One', 'Two', 'Three'];
  options: string[] = ['One', 'Two', 'Three'];
  filteredOptions: Observable<string[]>;
  form: FormGroup;  
  ingresoForm: FormGroup;
  //contratos
  listProcesos: any[];
  listProveedores: any[];
  value: any[];
  contract: any;
  filtersForm: FormGroup;
  constructor(
    private _formBuilder: FormBuilder,
    //public dataService: ContractsService,
    private listContractsService: ListContractsService,
    private formBuilder: FormBuilder,
    private messageService: MessageService, 
  ) {
   /**/


  }
  /**
   * 
   */
  ngOnInit(): void {
   
    this.initForms();
    this.listarProcesos("%");
    this.listarProveedores("%");

console.log('OPTIONS');
console.log(this.options);
console.log('listProcesos');
console.log(this.listProcesos);


    this.filteredOptions = this.filtersForm.get('procesoSolicito').valueChanges.pipe(
      startWith(''),
      map(value => this._filter(value))
    );
   }

  /**
   * 
   */
  ngAfterViewInit() {
   /*  this.filteredOptions = this.filtersForm.get('procesoSolicito').valueChanges.pipe(
      startWith(''),
      map(value => this._filter(value))
    ); */
  }
/**
 * 
 * @param value 
 */
  private _filter(value: string): string[] {
    const filterValue = value.toLowerCase();
    return this.options.filter(option => option.toLowerCase().indexOf(filterValue) === 0);
    //return this.listProcesos.filter(option => option.toLowerCase().indexOf(filterValue) === 0);
    
  }
  /**
   * 
   * @param proceso 
   */
  listarProcesos(proceso : string){
    this.listProcesos = null;
    console.log("listarProcesos Called ---->", proceso);
    this.listContractsService.getProcesos(proceso)
                        .pipe(first())
                        .subscribe(
                            data => {
                                //console.log(data);
                                var lista = [];
                                for (let proc of data.jsonArray) {
                                  lista.push({ label: (proc.nombre), value: proc.id_proceso});
                                }
                                this.listProcesos = lista;
                            },
                            error => {
                                console.log("ERROOOOOOORRRRRRR: "+error);
                            });
  }
/**
 * 
 * @param prov 
 */
  listarProveedores(prov : string){
    this.listProveedores = null;
    this.listContractsService.getProveedores(prov)
                        .pipe(first())
                        .subscribe(
                            data => {
                                //console.log(data);
                                var lista = [];
                                for (let prov of data.jsonArray) {
                                  lista.push({ label: (prov.prov_representante), value: prov.PROV_NUMERO_IDENTIFICA });
                                }
                                this.listProveedores = lista;
                            },
                            error => {
                                console.log("ERROOOOOOORRRRRRR: "+error);

                            });
  }
  /**
   * 
   * @param event 
   */
  onRowSelect(event : any){
    console.log(event);
    this.contract = event.data;
    this.messageService.add({severity:'success', summary: 'Successful', detail: 'Registro: '+event.data.contrato, life: 3000});
  }
/**
 * 
 */
  initForms() {
     this.filtersForm = new FormGroup({
      fechaContrato: new FormControl('', Validators.required),
      procesoSolicito: new FormControl('', Validators.required),
      tipoContrato: new FormControl('', Validators.required),
      fechaVencimiento: new FormControl('', Validators.required),
      proveedor: new FormControl()
    });
  }
}
