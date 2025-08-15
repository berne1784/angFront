import { Component, OnInit } from '@angular/core';
import { FormGroup, Validators, FormBuilder, FormControl } from '@angular/forms';
import { Subject } from 'rxjs';
import { RiskService } from '../../../_services/risk.service';
import Swal from "sweetalert2";
import { SelectionModel } from '@angular/cdk/collections';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA, MatDialogConfig } from '@angular/material/dialog';
import { DiaAnaComponent } from '../dia-ana/dia-ana.component';
export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}
var ELEMENT_DATA: PeriodicElement[] = [
  { position: 1, name: 'Hydrogen', weight: 1.0079, symbol: 'H' },
  { position: 2, name: 'Helium', weight: 4.0026, symbol: 'He' },
  { position: 3, name: 'Lithium', weight: 6.941, symbol: 'Li' },
  { position: 4, name: 'Beryllium', weight: 9.0122, symbol: 'Be' },
  { position: 5, name: 'Boron', weight: 10.811, symbol: 'B' },
  { position: 6, name: 'Carbon', weight: 12.0107, symbol: 'C' },
  { position: 7, name: 'Nitrogen', weight: 14.0067, symbol: 'N' },
  { position: 8, name: 'Oxygen', weight: 15.9994, symbol: 'O' },
  { position: 9, name: 'Fluorine', weight: 18.9984, symbol: 'F' },
  { position: 10, name: 'Neon', weight: 20.1797, symbol: 'Ne' },
];
@Component({
  selector: 'app-listRiskIng',
  templateUrl: './listRiskIng.component.html',
  styleUrls: ['./listRiskIng.component.scss']
})
export class ListRiskIngComponent implements OnInit {
  displayedColumns: string[] = ['Id', 'Secuencia', 'Evento', 'Estado', 'Riesgo', 'edit'];
  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
  selection = new SelectionModel<PeriodicElement>(true, []);
  user: any;
  listrie: any[];
  animal: any;



  constructor(private _formBuilder: FormBuilder, public riskService: RiskService,public router:Router,public dialog: MatDialog,public MatDialog: MatDialog) { }
  fields = [{ id: 'causa1', label: '', value: '' }, { id: 'causa2', label: '', value: '' }, { id: 'causa3', label: '', value: '' }];
  fieldscon = [{ id: 'consec1', label: '', value: '' }, { id: 'consec2', label: '', value: '' }, { id: 'consec3', label: '', value: '' }];
  formdynamico = new FormGroup({});
  ngOnInit(): void {
    var data = JSON.parse(localStorage.getItem('currentStoreUser'));

    this.user = data.detailUsers[0].username
    this.getlist(this.user);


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

    this.riskService.getlistRisk(user).subscribe(resp => {
      //console.log('Datos:', resp);

      this.listrie = resp.jsonArray
      //console.log('LISTAD E RIESGOS:', this.listrie);
      ELEMENT_DATA = this.listrie;
      this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
    }, err => {

      //console.log('error:   ' + err);

    })
  }
  editarRiesgo(e) {
    console.log('ingresa aqui')
    console.log(e)
    localStorage.setItem('editrisk',e);


    //this.router.navigate(['boards/6/editrisk/'+e]);
  }
  abrirDialogcom(e): void {
    var id =e.id_riesgo;
    //console.log('este es el id................................',id);
    localStorage.setItem('id_comunicar',id);
    const dialogRef = this.dialog.open(DiaAnaComponent, {
      width: '500px',
      data: {name: '', animal: ''}
    });

    dialogRef.afterClosed().subscribe(result => {
      //console.log('The dialog was closed');
      this.animal = result;
    });
  }
  
}
