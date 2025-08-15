import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { RiskService } from '../../../_services/risk.service';
import { MatPaginator } from '@angular/material/paginator';
import Swal from 'sweetalert2';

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
  selector: 'app-list-complains-anula',
  templateUrl: './list-complains-anula.component.html',
  styleUrls: ['./list-complains-anula.component.scss']
})
export class ListComplainsAnulaComponent implements OnInit {
  displayedColumns: string[] = ['Id', 'Servicio', 'Fecha Ingreso Queja', 'Identificacion','Nombres', 'Estado', 'Descripcion', 'Observacion','edit'];
  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
  listQuejas: any[];
  user: any;

    public pageSize = 10;
    public currentPage = 0;
    public totalSize = 0;
    @ViewChild(MatPaginator) paginator: MatPaginator;

  constructor(public riskService: RiskService) { }

  ngOnInit(): void {
    var data = JSON.parse(localStorage.getItem('currentStoreUser'));
    this.user = data.detailUsers[0].username;
    this.getListAllQueja();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  applyFilter(filterValue: string) {
    filterValue = filterValue.trim(); // Remove whitespace
    filterValue = filterValue.toLowerCase(); // Datasource defaults to lowercase matches
    this.dataSource.filter = filterValue;
  }

  getListAllQueja(){
    this.riskService.getQuejasAll('').subscribe(resp => {

      console.log('resp: '+resp);
      this.listQuejas = resp.jsonArray;
      ELEMENT_DATA = this.listQuejas;
      this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);

      this.dataSource.paginator = this.paginator;
    }, err=>{console.log('error: '+err)}

    );
  }

  anularQueja(e) {

    console.log('****e: ',e);
    
      Swal.fire({
        title: 'SIC QUEJAS',
        text: '¿Está seguro de anular la queja?',
        icon: 'warning',
        input: 'textarea',
        inputPlaceholder: 'Escriba aquí la razón de la anulación de queja...',
        inputAttributes: {
          'aria-label': 'Observación'
        },
        showCancelButton: true,
        cancelButtonText: 'Cancelar',
        confirmButtonText: 'Si, anular',
        preConfirm: (observacion) => {
          if (!observacion || observacion.trim() === '') {
            Swal.showValidationMessage('Debe ingresar una observación.');
            return false;
          }          
          return observacion;
        }
      }).then((result) => {
        console.log('result', result);
        /* Read more about isConfirmed, isDenied below */
        if (result.isConfirmed) {
          
          e.observaciones = result.value;
          e.usuario_modificacion = this.user;
          this.riskService.anularQueja(e).subscribe(resp => {
            console.log(resp);
  
            if (resp.responseCode == 'Ok') {
  
              Swal.fire({
                icon: 'success',
                title: 'BUEN TRABAJO',
                text: 'La queja ha sido enviada para anulación..',
                timer: 4000,
                onOpen: (toast) => {
                  toast.addEventListener('mouseenter', Swal.stopTimer)
                  toast.addEventListener('mouseleave', Swal.resumeTimer)
                }
              });
  
            }
            this.getListAllQueja();
  
          }, err => {
  
            Swal.fire({
              title: 'Error',
              text: 'Ha ocurrido un error al anular queja',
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
