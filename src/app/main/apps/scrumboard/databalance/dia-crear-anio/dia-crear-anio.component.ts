import { DatePipe } from '@angular/common';
import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDatepicker } from '@angular/material/datepicker';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import Swal from 'sweetalert2';
import { AuthenticationService } from '../../../../../_services/authentication.service';
import { DataBalanceService } from '../Services/dataBalance.service';

@Component({
  selector: 'app-dia-crear-anio',
  templateUrl: './dia-crear-anio.component.html',
  styleUrls: ['./dia-crear-anio.component.scss']
})
export class DiaCrearAnioComponent implements OnInit {

  listplan: any = [];
  listanio: any = [];
  listProcesoFecha: any = [];
  meses: any = [];

  procesoFecha: any;
  procesoFechaGuarda: any;
  currentUser: any;

  selectedplan: string;
  displayedColumns: string[] = ['plan', 'periodo', 'mes', 'fcierre'];

  dataSource = new MatTableDataSource<any>(this.listProcesoFecha);
  
  selectedanio: number;
  anioInicial: number;

  planform: FormGroup;
  anioform: FormGroup;

  submitted: boolean;

  @ViewChild('picker') datePicker: MatDatepicker<Date>;


  constructor(@Inject(MAT_DIALOG_DATA) public data: any, 
    private _formBuilder: FormBuilder,
    private authenticationService: AuthenticationService,
    public dataService: DataBalanceService,
    private datePipe: DatePipe) { }

  ngOnInit(): void {
    this.submitted = false;
    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
    const currentDate = new Date();
    this.anioInicial = currentDate.getFullYear();
    this.initForms();
    this.fillAnio();
    this.listplan = this.data.listplan;
    this.planform.get('addplan').setValue(this.listplan);
    this.anioform.get('addanio').setValue(this.listanio);

    this.meses = [
      { id: 1, nombre: 'Enero' },
      { id: 2, nombre: 'Febrero' },
      { id: 3, nombre: 'Marzo' },
      { id: 4, nombre: 'Abril' },
      { id: 5, nombre: 'Mayo' },
      { id: 6, nombre: 'Junio' },
      { id: 7, nombre: 'Julio' },
      { id: 8, nombre: 'Agosto' },
      { id: 9, nombre: 'Septiembre' },
      { id: 10, nombre: 'Octubre' },
      { id: 11, nombre: 'Noviembre' },
      { id: 12, nombre: 'Diciembre' }
    ];
  }

  initForms() {
    this.planform = this._formBuilder.group({
      addplan: ['', Validators.required],
    });
    this.anioform = this._formBuilder.group({
      addanio: ['', Validators.required],
    });
  }

  fillAnio(){
    for (let index = 1; index <= 5; index++) {
      let element = {id: index, anio: (this.anioInicial)}
      this.listanio.push(element);
      this.anioInicial +=1;
    }
  }

  generar(){
    this.submitted = true;

    if (!this.selectedanio || !this.selectedplan) {
      this.message('Complete la Información requerida con *');
      return;
    }

    this.listProcesoFecha = [];

    this.meses.forEach(e => {
      this.procesoFecha = {};
      this.procesoFecha.mes = e.id;
      this.procesoFecha.id_plan = this.selectedplan;
      this.procesoFecha.id_periodo = this.selectedanio;

      var mes = e.id + 1;
      var contAnio = this.selectedanio;
      if (mes === 13) {
        mes = 1;
        contAnio ++;
      }

      let newDate = new Date((mes + "/" + '02' + "/" + contAnio));

      this.procesoFecha.fecha_cierre = this.datePipe.transform(newDate, "dd/MM/yyyy");
      
      this.listProcesoFecha.push(this.procesoFecha);
    });

    this.dataSource = new MatTableDataSource<any>(this.listProcesoFecha);
  }

  guardar(): void{
    this.procesoFechaGuarda = {};
    this.procesoFechaGuarda.id_periodo = this.selectedanio;
    this.procesoFechaGuarda.usuarioCreacion = this.currentUser.username;
    this.procesoFechaGuarda.fechas = this.listProcesoFecha;
    //console.log(this.procesoFechaGuarda);

    this.dataService.saveProcesosFecha(this.procesoFechaGuarda).subscribe(data => {

      if (data.error === 'Error'){
        Swal.fire({
          title: 'Espere.',
          text: data.mensaje,
          icon: 'info',
          toast: false,
          position: 'center',
          showConfirmButton: false,
          timer: 2000,
          timerProgressBar: true,
          onOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer)
            toast.addEventListener('mouseleave', Swal.resumeTimer)
          }
        });
      } else {
        Swal.fire({
          title: 'Buen trabajo.',
          text: 'Guardado correctamente',
          icon: 'success',
          toast: false,
          position: 'center',
          showConfirmButton: false,
          timer: 2000,
          timerProgressBar: true,
          onOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer)
            toast.addEventListener('mouseleave', Swal.resumeTimer)
          }
        });
      }

    }, err => {
      console.log('Error en saveProcesosFecha:   ' + err);
    });
    
  }

  message(msg) {
    Swal.fire({
      title: 'Advertencia.',
      text: msg,
      icon: 'warning',
      toast: false,
      position: 'bottom-end',
      showConfirmButton: false,
      timer: 2000,
      timerProgressBar: true,
      onOpen: (toast) => {
        toast.addEventListener('mouseenter', Swal.stopTimer)
        toast.addEventListener('mouseleave', Swal.resumeTimer)
        
      }
    });
  }
}
