import { Component, OnInit, ViewChildren, QueryList } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA, MatDialogConfig } from '@angular/material/dialog';
import { EvidenciasegComponent } from '../evidenciaseg/evidenciaseg.component';
import { RiskService } from '../../../../_services/risk.service';
import { MatPaginator } from '@angular/material/paginator';

export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}
export interface DialogData {
  animal: string;
  name: string;
}
var ELEMENT_DATA6: PeriodicElement[] = [
];


@Component({
  selector: 'app-chargedocseg',
  templateUrl: './chargedocseg.component.html',
  styleUrls: ['./chargedocseg.component.scss']
})
export class ChargedocsegComponent implements OnInit {

  horizontalStepperStep6: FormGroup;
  dataSource6 = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA6);
  displayedColumns: string[] = ['Id', 'Secuencia', 'Evento', 'Estado', 'Riesgo', 'edit'];
  user: any;
  animal: string;
  name: string;
  listrie6: any;

  @ViewChildren(MatPaginator) paginator = new QueryList<MatPaginator>();

  constructor(private _formBuilder: FormBuilder, public dialog: MatDialog, public riskService: RiskService) { }

  ngOnInit(): void {
    var data = JSON.parse(localStorage.getItem('currentStoreUser'));
    this.user = data.detailUsers[0].username
    this.getlistestado();
    this.horizontalStepperStep6 = this._formBuilder.group({
      basicfile: [''],
    });

  }

  applyFilter6(filterValue: string) {
    filterValue = filterValue.trim(); // Remove whitespace
    filterValue = filterValue.toLowerCase(); // Datasource defaults to lowercase matches
    this.dataSource6.filter = filterValue;
  }

  getlistestado() {
    this.riskService.getAllRiesgoEstadoPRE(this.user).subscribe(resp => {
      console.log('Datos: PRE', resp);
      this.listrie6 = resp.jsonArray
      ////console.log('LISTAD E RIESGOS:', this.listrie);
      ELEMENT_DATA6 = this.listrie6;
      this.dataSource6 = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA6);
      this.dataSource6.paginator = this.paginator.toArray()[0];
      this.paginator.toArray()[0]._intl.itemsPerPageLabel = 'Items por página';
    }, err => {
      //console.log('error:   ' + err);
    })
  }

  abrirDialog(e): void {
    var id = e.id_riesgo;
    console.log('este es el id................................', id);
    localStorage.setItem('id_culminarval', id);
    const dialogRef = this.dialog.open(EvidenciasegComponent, {
      width: '500px',
      data: { name: this.name, animal: this.animal }
    });
    dialogRef.afterClosed().subscribe(result => {
      //console.log('The dialog was closed');
      this.animal = result;
      this.getlistestado();
    });
  }

}
