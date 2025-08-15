import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';
import { MedicinaService } from '../../services/medicina.service';
import { FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-nueva-consulta',
  templateUrl: './nueva-consulta.component.html',
  styleUrls: ['./nueva-consulta.component.scss']
})
export class NuevaConsultaComponent implements OnInit {

  constructor(private rutaActiva: ActivatedRoute,
              private medicinaService: MedicinaService,
              private fb: FormBuilder) { }

  ngOnInit(): void {
    this.rutaActiva.params.subscribe(
      (params: Params) => {
        console.log(params.id);
      }
    );
  }

}
