import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';
import { MedicinaService } from '../../services/medicina.service';
import { PacienteInfoBasica } from '../../interfaces/paciente-info-basica';
import { finalize, first } from 'rxjs/operators';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-historia-clinica',
  templateUrl: './historia-clinica.component.html',
  styleUrls: ['./historia-clinica.component.scss']
})
export class HistoriaClinicaComponent implements OnInit {

  paciente: PacienteInfoBasica;
  blocked: boolean;

  datosGenForm: FormGroup = this.fb.group({
    NumeroIdentificacion: [null],
    Apellidos: [null],
    Nombres: [null],
    EstadoCivil: [null],
    Genero: [null],
    LugarNacimiento: [null],
    Nacionalidad: [null],
    FechaNacimiento: [null],
    Departamento: [null],
    Cargo: [null],
    TipoSangre: [null],
    FechaIngreso: [null],
    LugarResidencia: [null],
    CallePrincipal: [null],
    CalleSecundaria: [null],
    NumeroCasa: [null],
    Sector: [null],
    Barrio: [null],
    Referencia: [null],
    Convencional: [null],
    Celular: [null],
    Celular2: [null],
    Email: [null],
    TipoDiscapacidad: [null],
    PorcentajeDiscapacidad: [null],
    NroCarnetConadis: [null],
  });

  constructor(private rutaActiva: ActivatedRoute,
              private medicinaService: MedicinaService,
              private fb: FormBuilder) { }

  ngOnInit(): void {
    this.rutaActiva.params.subscribe(
      (params: Params) => {
        this.getPaciente(params.id)
      }
    );
  }


  getPaciente(codEmpleado: string){
    this.blocked = true;
    this.paciente = null;
    this.medicinaService.getPacientesByCodEmpleado(codEmpleado)
      .pipe(
        finalize(() => {
          this.loadDatosGeneralesForm();
          this.blocked = false;
        })
      )
      .subscribe(
          data => {
              this.paciente = data.data[0];
          },
          error => {
            this.paciente = null;
            this.blocked = false;
            console.log("ERROOOOOOORRRRRRR: "+error);
          });
  }

  loadDatosGeneralesForm(){
    this.datosGenForm.reset({
      NumeroIdentificacion: this.paciente.NumeroIdentificacion,
      Apellidos: this.paciente.Apellidos,
      Nombres: this.paciente.Nombres,
      EstadoCivil: this.paciente.EstadoCivil,
      Genero: this.paciente.Genero,
      LugarNacimiento: this.paciente.LugarNacimiento,
      Nacionalidad: this.paciente.Nacionalidad,
      FechaNacimiento: this.paciente.FechaNacimiento,
      Departamento: this.paciente.Departamento,
      Cargo: this.paciente.Cargo,
      TipoSangre: this.paciente.TipoSangre,
      FechaIngreso: this.paciente.FechaIngreso,
      LugarResidencia: this.paciente.LugarResidencia,
      CallePrincipal: this.paciente.CallePrincipal,
      CalleSecundaria: this.paciente.CalleSecundaria,
      NumeroCasa: this.paciente.NumeroCasa,
      Sector: this.paciente.Sector,
      Barrio: this.paciente.Barrio,
      Referencia: this.paciente.Referencia,
      Convencional: this.paciente.Convencional,
      Celular: this.paciente.Celular,
      Celular2: this.paciente.Celular2,
      Email: this.paciente.Email,
      TipoDiscapacidad: this.paciente.TipoDiscapacidad,
      PorcentajeDiscapacidad: this.paciente.PorcentajeDiscapacidad,
      NroCarnetConadis: this.paciente.NroCarnetConadis
    });
  }

  
}
