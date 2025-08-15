import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-reportes-db',
  templateUrl: './reportes-db.component.html',
  styleUrls: ['./reportes-db.component.scss']
})
export class ReportesDbComponent implements OnInit {

  constructor(public router: Router) { }

  ngOnInit(): void {
  }

  reporteConsolidadoMensual(){
    this.router.navigate(['boards/data12/rptConMen']);
  }

  reporteActividades(){
    this.router.navigate(['boards/data13/rptPorAct']);
  }

  reportePresupuesto(){
    this.router.navigate(['boards/data13/rptPre']);
  }

  reporteCausasAcciones(){
    this.router.navigate(['boards/data14/rptCauAcc']);
  }

  reporteCumplimientoProceso(){
    this.router.navigate(['boards/data14/rptCumPro']);
  }

  reporteExcesoGasto(){
    this.router.navigate(['boards/data15/rptActExcGas']);
  }

}
