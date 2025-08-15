import { SelectionModel } from '@angular/cdk/collections';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { DataBalanceService } from '../Services/dataBalance.service';

export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}
var ELEMENT_DATA: PeriodicElement[] = [];

@Component({
  selector: 'app-list-activity',
  templateUrl: './list-activity.component.html',
  styleUrls: ['./list-activity.component.scss']
})
export class ListActivityComponent implements OnInit {

  displayedColumns: string[] = ['codigo', 'descripcion', 'femision', 'entregable', 'clasificacion', 'peso', 'estado'];
  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
  selection = new SelectionModel<PeriodicElement>(true, []);
  user: any;
  listact: any[];

  listanio: any = [];
  listplan: any = [];
  selectedanio: string = '';
   anio_pre: any;
  plan_pre: any;
  anioform: FormGroup;
  planform: FormGroup;
  selectedplan: string = '';
  datafromlocal: string;

  public array: any;

  public pageSize = 10;
  public currentPage = 0;
  public totalSize = 0;
  @ViewChild(MatPaginator) paginator: MatPaginator;
  animal: any;
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }
  constructor(private _formBuilder: FormBuilder, public router: Router, public dataService: DataBalanceService) { }

  ngOnInit(): void {
    this.initForms();
    this.fillSelects();
  }

  fillSelects() {
    this.fill();
  }

  initForms() {
    this.planform = this._formBuilder.group({
      addplan: ['', Validators.required],
    });
    this.anioform = this._formBuilder.group({
      addanio: ['2020', Validators.required],
    });
  }

  async fill() {
    await this.dataService.obtenerPlanAnio().subscribe(async resp => {
      if (resp.error = 'Ok') {
        console.log('Data>>>>>>>', resp);

        this.plan_pre = resp.data.plan_predeterminado;
        this.anio_pre = resp.data.anio_predeterminado;
        
        this.listplan = resp.data.planes;
        this, this.listanio = resp.data.periodos;

        this.selectedplan = this.plan_pre;
        this.fillperiodo(this.selectedplan);

        this.selectedanio = this.anio_pre;
        this.anioform.get('addanio').setValue(this.selectedanio);
        this.planform.get('addplan').setValue(this.selectedplan);
        this.getlist();
      } else {
        console.log('error')
      }
    }, err => {	

    })
  }

  fillperiodo(val) {
    this.selectedanio = ''
    this.listanio = []
    this.dataService.getPeriodo(val).subscribe(resp => {
      console.log('entra al periodo')
      if (resp.error = 'Ok') {
        console.log('entra al periodoooo', resp)
        this.listanio = resp.data
      } else {
        console.log('errorrr');
      }
    }, err => {
    })
  }

  applyFilter(filterValue: string) {
    filterValue = filterValue.trim(); // Remove whitespace
    filterValue = filterValue.toLowerCase(); // Datasource defaults to lowercase matches
    this.dataSource.filter = filterValue;
  }

  public handlePage(e: any) {
    this.currentPage = e.pageIndex;
    this.pageSize = e.pageSize;
    this.iterator();
  }

  private iterator() {
    const end = (this.currentPage + 1) * this.pageSize;
    const start = this.currentPage * this.pageSize;
    const part = this.array.slice(start, end);
    this.dataSource = part;
  }

  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  masterToggle() {
    this.isAllSelected() ?
      this.selection.clear() :
      this.dataSource.data.forEach(row => this.selection.select(row));
  }

  /** The label for the checkbox on the passed row */
  checkboxLabel(row?: PeriodicElement): string {
    if (!row) {
      return `${this.isAllSelected() ? 'select' : 'deselect'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.position + 1}`;
  }

  getlist() {
    console.log('Anio:', this.anio_pre);
    console.log('Selectedanio:', this.selectedanio);
    let data = {
      anio: this.selectedanio
    }
    this.dataService.getCargarPen(data).subscribe(resp => {
      console.log('Datos:', resp.data);
      this.listact = resp.data;
      ELEMENT_DATA = this.listact;
      this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
      this.dataSource.paginator = this.paginator;
      this.paginator._intl.itemsPerPageLabel = 'Items por página';
    }, err => {
      console.log('error:   ' + err);
    });
  }

  changeAnio(e) {
    console.log('entra al cambio de anio', e.value)
    this.selectedanio = e.value;
    this.getlist();
  }

  editar(e) {
    console.log('ingresa aqui');
    console.log(e);

     var valor = {
      id_plan: e.id_plan,
      id_periodo: e.id_periodo,
      id_actividad_cabecera: e.id_actividad_cabecera,
      codigo: e.codigo
    };

    localStorage.setItem('detalleEdit', JSON.stringify(e));
    this.router.navigate(['boards/data/create', JSON.stringify(valor)]);

  }

}
