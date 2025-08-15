import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, Validators, FormBuilder, FormControl } from '@angular/forms';
import { Subject } from 'rxjs';
import { RiskService } from '../../../_services/risk.service';
import Swal from "sweetalert2";
import { SelectionModel } from '@angular/cdk/collections';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { MatPaginator } from '@angular/material/paginator';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA, MatDialogConfig } from '@angular/material/dialog';
import { DiaAnaComponent } from '../dia-ana/dia-ana.component';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';


export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}
var ELEMENT_DATA: PeriodicElement[] = [

];

var ELEMENT_DATA2: PeriodicElement[] = [

];

@Component({
  selector: 'app-listRiskAna',
  templateUrl: './listRiskAna.component.html',
  styleUrls: ['./listRiskAna.component.scss']
})
export class ListRiskAnaComponent implements OnInit {
  displayedColumns: string[] = ['Id', 'Secuencia', 'Evento', 'Estado', 'Riesgo', 'edit'];
  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
  dataSource2 = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);

  selection = new SelectionModel<PeriodicElement>(true, []);
  user: any;
  listrie: any[];

  public array: any;
  /*   public displayedColumns = ['', '', '', '', ''];
    public dataSource: any;  */

  public pageSize = 10;
  public currentPage = 0;
  public totalSize = 0;
  @ViewChild(MatPaginator) paginator: MatPaginator;
  animal: any;


  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }
  constructor(private _formBuilder: FormBuilder, public riskService: RiskService, public router: Router, public dialog: MatDialog, public MatDialog: MatDialog) { }
  fields = [{ id: 'causa1', label: '', value: '' }, { id: 'causa2', label: '', value: '' }, { id: 'causa3', label: '', value: '' }];
  fieldscon = [{ id: 'consec1', label: '', value: '' }, { id: 'consec2', label: '', value: '' }, { id: 'consec3', label: '', value: '' }];
  formdynamico = new FormGroup({});

  ngOnInit(): void {
    var data = JSON.parse(localStorage.getItem('currentStoreUser'));
    this.user = data.detailUsers[0].username
    //this.user='nparra'
    this.getlist(this.user);
    this.getlistRiskRev(this.user);
  }

  applyFilter(filterValue: string) {
    filterValue = filterValue.trim(); // Remove whitespace
    filterValue = filterValue.toLowerCase(); // Datasource defaults to lowercase matches
    this.dataSource.filter = filterValue;
  }


  applyFilter2(filterValue: string) {
    filterValue = filterValue.trim(); // Remove whitespace
    filterValue = filterValue.toLowerCase(); // Datasource defaults to lowercase matches
    this.dataSource2.filter = filterValue;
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

  getlist(user) {

    this.riskService.getlistRiskAna(this.user).subscribe(resp => {
      //console.log('Datos:', resp);

      this.listrie = resp.jsonArray
      //console.log('LISTAD E RIESGOS:', this.listrie);
      ELEMENT_DATA = this.listrie;
      this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);

      this.dataSource.paginator = this.paginator;
      this.paginator._intl.itemsPerPageLabel = 'Items por página';

      /* this.dataSource.paginator = this.paginator;
      this.array = resp;
      this.totalSize = this.array.length;
      this.iterator();  */
    }, err => {
      //console.log('error:   ' + err);
    })
  }


  getlistRiskRev(user) {


    this.riskService.getlistRiskRev().subscribe(resp => {
      //console.log('Datos:', resp);

      this.listrie = resp.jsonArray
      //console.log('LISTAD E RIESGOS:', this.listrie);
      ELEMENT_DATA2 = this.listrie;
      this.dataSource2 = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA2);

      this.dataSource2.paginator = this.paginator;
      this.paginator._intl.itemsPerPageLabel = 'Items por página';

      /* this.dataSource.paginator = this.paginator;
      this.array = resp;
      this.totalSize = this.array.length;
      this.iterator();  */
    }, err => {

      //console.log('error:   ' + err);

    })
  }






  editarRiesgo(e) {
    console.log('ingresa aqui')
    console.log(e)
    //console.log('MAOOOOOOO' + JSON.stringify(e))

    if (e.ide_riesgo == 'BAJO') {
      this.abrirDialogcom(e);
    } else {
      localStorage.setItem('anarisk', JSON.stringify(e));
      this.router.navigate(['boards/5/anarisk/']);

    }


  }


  abrirDialogcom(e): void {
    var id = e.id_riesgo;


    const dialogRef = this.dialog.open(DiaAnaComponent, {
      width: '500px',
      data: { name: id, animal: '' }
    });

    dialogRef.afterClosed().subscribe(result => {
      //console.log('The dialog was closed');
      this.animal = result;
    });
  }
}
