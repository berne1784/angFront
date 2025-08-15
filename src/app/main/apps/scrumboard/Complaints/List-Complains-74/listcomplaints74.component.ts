import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import { RiskService } from '../../../_services/risk.service';
import { SelectionModel } from '@angular/cdk/collections';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import {MatPaginator} from '@angular/material/paginator';


export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}

var ELEMENT_DATA: PeriodicElement[] = [];

@Component({
  selector: 'app-listcomplaints74',
  templateUrl: './listcomplaints74.component.html',
  styleUrls: ['./listcomplaints74.component.scss']
})

export class Listcomplaints74Component implements OnInit {
  displayedColumns: string[] = ['Id', 'Secuencia', 'Evento', 'Estado', 'Riesgo', 'edit'];
  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
  selection = new SelectionModel<PeriodicElement>(true, []);
  user: any;
  listrie: any[];

  public array: any;
  
  public pageSize = 10;
  public currentPage = 0;
  public totalSize = 0;
  @ViewChild(MatPaginator) paginator: MatPaginator;      

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  constructor(private _formBuilder: FormBuilder, public riskService: RiskService,public router:Router) { }
  fields = [{ id: 'causa1', label: '', value: '' }, { id: 'causa2', label: '', value: '' }, { id: 'causa3', label: '', value: '' }];
  fieldscon = [{ id: 'consec1', label: '', value: '' }, { id: 'consec2', label: '', value: '' }, { id: 'consec3', label: '', value: '' }];
  formdynamico = new FormGroup({});
  quejaEstado: string = 'VER';

  ngOnInit(): void {

    var data = JSON.parse(localStorage.getItem('currentStoreUser'));
    this.user = data.detailUsers[0].username
    this.getlist(this.user);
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
    const part = this.array.slice(start,end);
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

  getlist(user) {
    this.riskService.getlistComplains(this.quejaEstado).subscribe(resp => {
      //console.log('Datos:', resp);
      this.listrie = resp.jsonArray
      ELEMENT_DATA = this.listrie;
      this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
      //this.dataSource.paginator = this.paginator;
      //this.paginator._intl.itemsPerPageLabel = 'Items por página';
    }, err => {
      console.log('error:   ' + err);
    })
  }

  editarRiesgo(e) {
    localStorage.setItem('complain4', JSON.stringify(e));
    localStorage.setItem('estado_queja', this.quejaEstado);
    this.router.navigate(['boards/9/aprcomplain/']);
  }
}
