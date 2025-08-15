import { SelectionModel } from '@angular/cdk/collections';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import Swal from "sweetalert2";
import { RiskService } from '../../../_services/risk.service';
import { DataBalanceService } from '../Services/dataBalance.service';

export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}
var ELEMENT_DATA: PeriodicElement[] = [];



@Component({
  selector: 'app-list-aprobadas-ca',
  templateUrl: './list-aprobadas-ca.component.html',
  styleUrls: ['./list-aprobadas-ca.component.scss']
})
export class ListAprobadasCaComponent implements OnInit {

  displayedColumns: string[] = ['id','finicio','fentrega','unidadSolicitnte','unidadSolicitada','tipo','fuente','descripcion','recomendacion','estrategia','entregable', 'anexo','estado'];
  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
  selection = new SelectionModel<PeriodicElement>(true, []);
  user: any;
  userlocal: any;
  listact: any[];

  public array: any;
  dataguardar: any;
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
    var data=localStorage.getItem('currentStoreUser') ;
     this.userlocal=JSON.parse(data)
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

    //console.log('el usuario es:  ',this.userlocal.detailUsers[0].username)

    this.dataService.getCargarREQ(this.userlocal.detailUsers[0].username).subscribe(resp => {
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

  aceptar(element) {
    console.log("Data ", element);

    this.dataguardar ={
      id_requerimiento:element.id,
      id_tipo:element.id_tipo,
      id_fuente:element.id_fuente
    };

    console.log('Datos para aceptar Req. ', this.dataguardar);

    Swal.fire({
      title: 'Finalizar',
      text: "¿Esta seguro de Aceptar el Requerimiento?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Si, estoy seguro',
      cancelButtonText: 'No, cancelar'
    }).then((result) => {
      if (result.value) {
        this.dataService.acceptReq(this.dataguardar).subscribe(resp => {
          if (resp.error != "Error") {
            Swal.fire({
              title: 'Buen trabajo',
              text: 'Se ha completado.   ',
              timer: 5000,
              timerProgressBar: true,
              onOpen: (toast) => {
                toast.addEventListener('mouseenter', Swal.stopTimer)
                toast.addEventListener('mouseleave', Swal.resumeTimer)
                var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
                zippi.play();
              }
            });

            this.getlist();

          } else {
            Swal.fire({
              title: 'Error',
              text: 'Ocurrio un problema   ' + resp.mensaje,
              timer: 5000,
              timerProgressBar: true,
              position: 'bottom-end',
              onOpen: (toast) => {
                toast.addEventListener('mouseenter', Swal.stopTimer)
                toast.addEventListener('mouseleave', Swal.resumeTimer)
                var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
                zippi.play();
              }
            })
          }

        }), err => {
          Swal.fire({
            title: 'OH NO!',
            text: 'Ha ocurrido un error' + err,
            timer: 5000,
            timerProgressBar: true,
            position: 'bottom-end',
            onOpen: (toast) => {
              toast.addEventListener('mouseenter', Swal.stopTimer)
              toast.addEventListener('mouseleave', Swal.resumeTimer)
              var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
              zippi.play();
            }
          })

        }
      } else {
        Swal.fire({
          title: 'OK',
          text: 'No hemos aceptado nada:   ',
          timer: 5000,
          timerProgressBar: true,
          position: 'bottom-end',
          onOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer)
            toast.addEventListener('mouseleave', Swal.resumeTimer)
            var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
            zippi.play();
          }
        })


      }

    });

  }

  rechazar(element) {
    console.log("Data ", element);

    this.dataguardar ={
      id_requerimiento:element.id
    };

    console.log('Datos para rechazar Req. ', this.dataguardar);

    Swal.fire({
      title: 'Finalizar',
      text: "¿Esta seguro de Rechazar el Requerimiento?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Si, estoy seguro',
      cancelButtonText: 'No, cancelar'
    }).then((result) => {
      if (result.value) {
        this.dataService.rechazoRequerimiento(this.dataguardar).subscribe(resp => {
          if (resp.error != "Error") {
            Swal.fire({
              title: 'Buen trabajo',
              text: 'Se ha completado.   ',
              timer: 5000,
              timerProgressBar: true,
              onOpen: (toast) => {
                toast.addEventListener('mouseenter', Swal.stopTimer)
                toast.addEventListener('mouseleave', Swal.resumeTimer)
                var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
                zippi.play();
              }
            });

            this.getlist();

          } else {
            Swal.fire({
              title: 'Error',
              text: 'Ocurrio un problema   ' + resp.mensaje,
              timer: 5000,
              timerProgressBar: true,
              position: 'bottom-end',
              onOpen: (toast) => {
                toast.addEventListener('mouseenter', Swal.stopTimer)
                toast.addEventListener('mouseleave', Swal.resumeTimer)
                var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
                zippi.play();
              }
            })
          }

        }), err => {
          Swal.fire({
            title: 'OH NO!',
            text: 'Ha ocurrido un error' + err,
            timer: 5000,
            timerProgressBar: true,
            position: 'bottom-end',
            onOpen: (toast) => {
              toast.addEventListener('mouseenter', Swal.stopTimer)
              toast.addEventListener('mouseleave', Swal.resumeTimer)
              var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
              zippi.play();
            }
          })

        }
      } else {
        Swal.fire({
          title: 'OK',
          text: 'No hemos rechazado nada   ',
          timer: 5000,
          timerProgressBar: true,
          position: 'bottom-end',
          onOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer)
            toast.addEventListener('mouseleave', Swal.resumeTimer)
            var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
            zippi.play();
          }
        })


      }

    });

  }

}
