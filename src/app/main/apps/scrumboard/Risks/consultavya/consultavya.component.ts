import { Component, OnInit } from '@angular/core';
import { first } from 'rxjs/operators';
import { Table } from 'primeng/table';
import { RiskService } from "../../../_services/risk.service";

@Component({
  selector: 'app-consultavya',
  templateUrl: './consultavya.component.html',
  styleUrls: ['./consultavya.component.scss']
})
export class ConsultavyaComponent implements OnInit {
  titlePage: string = 'VULNERABILIDADES Y AMENAZAS'
  //listEmpleados: Empleado[] = [];
  totalRecords: number = 0;
  user: any;

  
  listVya: any[];
  
  constructor(
    public riskService: RiskService
  ) {}

  ngOnInit(): void {
    var data = JSON.parse(localStorage.getItem("currentStoreUser"));
    this.user = data.detailUsers[0].username;
    this.getlistVya(this.user);
  }

  getlistVya(user) {      
      this.riskService.getlistVulnerabilidadesAmenazas(user).subscribe(resp => {      
      this.listVya = resp.jsonArray;
    }   
    , err => {
      console.log(err);
    })
  }
  
  clear(table: Table) {
    table.clear();
  }



}
