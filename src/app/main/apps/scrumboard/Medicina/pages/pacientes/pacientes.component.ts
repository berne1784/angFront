import { Component, OnInit } from '@angular/core';
import { MedicinaService } from '../../services/medicina.service';
import { first } from 'rxjs/operators';
import { Paciente } from '../../interfaces/paciente';

@Component({
  selector: 'app-pacientes',
  templateUrl: './pacientes.component.html',
  styleUrls: ['./pacientes.component.scss']
})
export class PacientesComponent implements OnInit {

  titlePage: string = 'PACIENTES'

  listPacientes: Paciente[] = [];

  blocked: boolean;
  loading: boolean;

  totalRecords: number = 0;

  constructor(private serviceMedicina:MedicinaService) { }

  ngOnInit(): void {
    this.initList();
  }

  initList(){
    this.loading = true;
    this.getPacientes();
  }

  getPacientes(){
    this.blocked = true;
    this.listPacientes = null;
    this.serviceMedicina.getPacientes()
      .pipe(first())
      .subscribe(
          data => {
              this.listPacientes = data.data;
              this.blocked = false;
              this.loading=false;
          },
          error => {
            this.listPacientes = [];
            this.blocked = false;
            this.loading=false;
            console.log("ERROOOOOOORRRRRRR: "+error);
          });
  }


}
