import { SelectionModel } from '@angular/cdk/collections';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { DiaAprReqEarComponent } from '../dia-apr-req-ear/dia-apr-req-ear.component';
import { DataBalanceService } from '../Services/dataBalance.service';

export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}
var ELEMENT_DATA: PeriodicElement[] = [];
@Component({
  selector: 'app-list-apr-req-ear',
  templateUrl: './list-apr-req-ear.component.html',
  styleUrls: ['./list-apr-req-ear.component.scss']
})
export class ListAprReqEarComponent implements OnInit {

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
  constructor(public router: Router, public dataService: DataBalanceService, public dialog: MatDialog) { }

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

    this.dataService.getCargarREQAprEnt().subscribe(resp => {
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

  abrirDialog(e): void {

    console.log(e);
    var data = e.codigo.split('.');

    const dialogRef = this.dialog.open(DiaAprReqEarComponent, {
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
      //console.log('The dialog was closed');
      this.getlist();
      this.result = result;
    });
  }

}
