import { Component, OnInit } from '@angular/core';
import { CalendarOptions } from '@fullcalendar/angular';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthenticationService } from '../../../../../../_services/authentication.service';

@Component({
  selector: 'app-agenda',
  templateUrl: './agenda.component.html',
  styleUrls: ['./agenda.component.scss']
})
export class AgendaComponent implements OnInit {

  calendarOptions: CalendarOptions = {
    initialView: 'dayGridMonth'
  };

  citaForm: FormGroup = this.fb.group({
    fecha: [null, [Validators.required]],
    paciente: [null, [Validators.required]],
    motivoConsulta: [null, [Validators.required]]
    }
  );

  currentUser: any;

  agendaDialog: boolean;

  constructor(private fb: FormBuilder, private authenticationService: AuthenticationService) { }

  ngOnInit(): void {
    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
    this.agendaDialog = false;
  }

  guardar(){}

  openNuevaCita(){
    this.citaForm.reset();
    this.agendaDialog = true;
  }

  validarCampo(campo: string) {
    return (
      this.citaForm.controls[campo].errors &&
      this.citaForm.controls[campo].touched
    );
  }

  hideDialog() {
    this.agendaDialog = false;
  }

}
