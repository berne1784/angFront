import { SelectionModel } from '@angular/cdk/collections';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { RiskService } from '../../../_services/risk.service';
import { DataBalanceService } from 'src/app/main/apps/scrumboard/databalance/Services/dataBalance.service';

export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}
var ELEMENT_DATA: PeriodicElement[] = [];

@Component({
  selector: 'app-list-det-cau-acc',
  templateUrl: './list-det-cau-acc.component.html',
  styleUrls: ['./list-det-cau-acc.component.scss']
})
export class ListDetCauAccComponent implements OnInit {

  displayedColumns: string[] = ['id', 'fentrega', 'unidadSolicitnte', 'tipo', 'fuente', 'descripcion', 'recomendacion', 'estrategia', 'entregable', 'estado'];
  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
  selection = new SelectionModel<PeriodicElement>(true, []);
  user: any;
  listact: any[];

  public array: any;

  public pageSize = 10;
  public currentPage = 0;
  public totalSize = 0;
  @ViewChild(MatPaginator) paginator: MatPaginator;
  animal: any;
  datafromlocal: string;
  data: any;


  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }
  constructor(private _formBuilder: FormBuilder, public riskService: RiskService, public router: Router, public dataService: DataBalanceService) { }

  ngOnInit(): void {

    this.datafromlocal = localStorage.getItem('currentStoreUser');
    this.data = JSON.parse(this.datafromlocal);
    this.user = this.data.detailUsers[0].username;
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

    this.dataService.getRequeINR(this.user).subscribe(resp => {
      console.log('Datos responseee:', resp.data);
      this.listact = resp.data;
      ELEMENT_DATA = this.listact;
      this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
      this.dataSource.paginator = this.paginator;
      this.paginator._intl.itemsPerPageLabel = 'Items por página';
    }, err => {
      console.log('error:   ' + err);
    });
  }

  editar(e) {
    console.log('ingresa aqui');
    console.log(e);

    if (e.id_tipo == '4') {
      localStorage.setItem('detalleCauAcc_Req', JSON.stringify(e));
      this.router.navigate(['boards/data/acciones_req']);
    } else if(e.id_tipo == '1' && e.id_tipo_hallazgo == '4' && e.id_fuente != '0') {
      localStorage.setItem('detalleCauAcc_Req', JSON.stringify(e));
      //this.router.navigate(['boards/data/causa_acciones_aud']); Cambio temporal solicitud de Jhuliana 14/07/22
      this.router.navigate(['boards/data/causa_acciones_req']);
    } else{
      localStorage.setItem('detalleCauAcc_Req', JSON.stringify(e));
      this.router.navigate(['boards/data/causa_acciones_req']);
    }

  }

}
