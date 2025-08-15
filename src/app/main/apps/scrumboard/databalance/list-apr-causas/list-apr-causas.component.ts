import { SelectionModel } from '@angular/cdk/collections';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { RiskService } from '../../../_services/risk.service';
import { DiaAprCausasComponent } from '../dia-apr-causas/dia-apr-causas.component';
import { DataBalanceService } from '../Services/dataBalance.service';



export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}
var ELEMENT_DATA: PeriodicElement[] = [];

@Component({
  selector: 'app-list-apr-causas',
  templateUrl: './list-apr-causas.component.html',
  styleUrls: ['./list-apr-causas.component.scss']
})
export class ListAprCausasComponent implements OnInit {
  displayedColumns: string[] = ['codigo', 'descripcion', 'proceso', 'ffin', 'entregable', 'clasificacion', 'meta', 'logro', 'estado'];
  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
  selection = new SelectionModel<PeriodicElement>(true, []);
  user: any;
  listact: any[];

  public array: any;

  public pageSize = 10;
  public currentPage = 0;
  public totalSize = 0;
  @ViewChild(MatPaginator) paginator: MatPaginator;
  result: any;


  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }
  constructor(private _formBuilder: FormBuilder, public riskService: RiskService, public router: Router, public dataService: DataBalanceService,public dialog: MatDialog) { }

  ngOnInit(): void {
    this.getlist();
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

    this.dataService.getCargarAPRCYA().subscribe(resp => {
      console.log('Datos:', resp.data);
      this.listact = resp.data;
      ELEMENT_DATA = this.listact;
      this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
      this.dataSource.paginator = this.paginator;
     // this.paginator._intl.itemsPerPageLabel = 'Items por página';
    }, err => {
      console.log('error:   ' + err);
    });
  }

  editar(e) {
    console.log('ingresa aqui');
    console.log(e);

    localStorage.setItem('detalleApr', JSON.stringify(e));
    this.router.navigate(['boards/data7/CYA']);

  }

 
  abrirDialog(e): void {
    
    var data = e.codigo.split('.');

    const dialogRef = this.dialog.open(DiaAprCausasComponent, {
      width: '1000px',
      data: {
        id_actividad_cabecera: e.id_actividad_cabecera,
        id_actividad_detalle: e.id_actividad_detalle,
        id_perspectiva: data[0],
        id_objetivo: data[1],
        id_linea: data[2],
        id_periodo: e.id_periodo,
        id_plan: e.id_plan,
        codigo: e.codigo
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
      this.result = result;
      this.getlist();
    });
  }
  


}
