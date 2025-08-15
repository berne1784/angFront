import { SelectionModel } from '@angular/cdk/collections';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { RiskService } from '../../../_services/risk.service';
import { DataBalanceService } from 'src/app/main/apps/scrumboard/databalance/Services/dataBalance.service';
import { DiaAprCyaReqComponent } from '../dia-apr-cya-req/dia-apr-cya-req.component';

export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}
var ELEMENT_DATA: PeriodicElement[] = [];

@Component({
  selector: 'app-list-apr-cya-req',
  templateUrl: './list-apr-cya-req.component.html',
  styleUrls: ['./list-apr-cya-req.component.scss']
})
export class ListAprCyaReqComponent implements OnInit {

  displayedColumns: string[] = ['id', 'finicio', 'fentrega', 'unidadSolicitnte', 'unidadSolicitada', 'tipo', 'fuente', 'descripcion', 'recomendacion', 'estrategia', 'entregable', 'estado'];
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
  datafromlocal: string;
  data: any;

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }
  constructor(private _formBuilder: FormBuilder, public riskService: RiskService, public router: Router, public dataService: DataBalanceService, public dialog: MatDialog) { }

  ngOnInit(): void {

    this.datafromlocal = localStorage.getItem('currentStoreUser');
    this.data = JSON.parse(this.datafromlocal);
    this.user = this.data.detailUsers[0].username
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

    this.dataService.getRequeCAR(this.user).subscribe(resp => {
      console.log('Datos maoooooooooo:', resp.data);

      if (resp.data != null && resp.data.length > 0) {
        this.listact = resp.data;
        ELEMENT_DATA = this.listact;
        this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
        this.dataSource.paginator = this.paginator;
        this.paginator._intl.itemsPerPageLabel = 'Items por página';
      } else {
        ELEMENT_DATA = [];
        this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
        this.dataSource.paginator = this.paginator;
        this.paginator._intl.itemsPerPageLabel = 'Items por página';
      }

    }, err => {
      console.log('error:   ' + err);
    });
  }

  abrirDialog(e): void {

    const dialogRef = this.dialog.open(DiaAprCyaReqComponent, {
      width: '1000px',
      data: {

        id_requerimiento: e.id,
        estatus: true
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
      this.result = result;
      this.getlist();
    });
  }

}
