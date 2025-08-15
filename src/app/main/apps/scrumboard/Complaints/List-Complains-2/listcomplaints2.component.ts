import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, Validators, FormBuilder, FormControl } from '@angular/forms';
import { Subject } from 'rxjs';
import { RiskService } from '../../../_services/risk.service';
import Swal from "sweetalert2";
import { SelectionModel } from '@angular/cdk/collections';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { MatPaginator } from '@angular/material/paginator';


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
  selector: 'app-listcomplaints2',
  templateUrl: './listcomplaints2.component.html',
  styleUrls: ['./listcomplaints2.component.scss']
})
export class Listcomplaints2Component implements OnInit {
  displayedColumns: string[] = ['Id', 'Secuencia', 'Evento', 'Estado', 'Riesgo', 'edit'];
  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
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


  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  constructor(private _formBuilder: FormBuilder, public riskService: RiskService, public router: Router) { }
  fields = [{ id: 'causa1', label: '', value: '' }, { id: 'causa2', label: '', value: '' }, { id: 'causa3', label: '', value: '' }];
  fieldscon = [{ id: 'consec1', label: '', value: '' }, { id: 'consec2', label: '', value: '' }, { id: 'consec3', label: '', value: '' }];
  formdynamico = new FormGroup({});
  
  ngOnInit(): void {
    var data = JSON.parse(localStorage.getItem('currentStoreUser'));
    this.user = data.detailUsers[0].username;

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
    this.riskService.getQuejasUsuario('ASG', this.user).subscribe(resp => {
      this.listrie = resp.jsonArray
      ELEMENT_DATA = this.listrie;
      this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);

      if (ELEMENT_DATA != null)
        this.dataSource.paginator = this.paginator;
    }, err => {
      //console.log('error:   ' + err);
    })
  }

  editarRiesgo(e) {
    //console.log('ingresa aqui')
    //console.log(e)
    //console.log('MAOOOOOOO' + JSON.stringify(e))

    localStorage.setItem('complain2', JSON.stringify(e));
    this.router.navigate(['boards/7/editasg/']);
  }

  rechazarQueja(e) {
    e.id_usuario = this.user;    

    Swal.fire({
      title: 'SIC QUEJAS',
      text: '¿Está seguro de rechazar la queja?',
      icon: 'warning',
      showCancelButton: true,
      cancelButtonText: 'Cancelar',
      confirmButtonText: 'Si, rechazar'
    }).then((result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) {
        
        this.riskService.reasignarQueja(e).subscribe(resp => {
          console.log(resp);

          if (resp.responseCode == 'Ok') {

            this.getlist(this.user);

            Swal.fire({
              icon: 'success',
              title: 'BUEN TRABAJO',
              text: 'La queja ha sido enviada para reasignación..',
              timer: 4000,
              onOpen: (toast) => {
                toast.addEventListener('mouseenter', Swal.stopTimer)
                toast.addEventListener('mouseleave', Swal.resumeTimer)
              }
            });

          }

        }, err => {

          Swal.fire({
            title: 'Error',
            text: 'Ha ocurrido un error al rechazar queja',
            toast: true,
            position: 'bottom-end',
            showConfirmButton: false,
            timer: 2000,
            timerProgressBar: true,
            onOpen: (toast) => {
              toast.addEventListener('mouseenter', Swal.stopTimer)
              toast.addEventListener('mouseleave', Swal.resumeTimer)
            }
          })

        });
      }
    })

  }
}
