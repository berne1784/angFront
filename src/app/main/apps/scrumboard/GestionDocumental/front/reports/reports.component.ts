import { Component, OnInit } from '@angular/core';
import { first } from 'rxjs/operators';
import { fuseAnimations } from 'src/@fuse/animations';
import { ListDocsService } from '../../servicios/list-docs.service';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.scss'],
  animations   : fuseAnimations,
})
export class ReportsComponent implements OnInit {

  padre: any;

  blocked: boolean;

  constructor(private docService: ListDocsService) { }

  ngOnInit(): void {

    this.padre = [{
      icon: "people",
      id: "RURC",
      idPadre: "0",
      image: "",
      name: "Reporte de Usuarios, Roles y Cargos",
      orden: "1",
      uri:0
    }];

  }

  cambio(e){
    if (e.id == 'RURC'){
      this.blocked = true;
      this.descargarRURC();
    }
  }


  async descargarRURC() {
    await this.docService.getReporteUsuariosRolesCargos()
      .pipe(first())
      .subscribe(
        async data => {
          this.blocked = false;
          window.open(data.data,  '_blank');
        }
        ,
        error => {
          this.blocked = false;
          console.log("ERROR AL DESCARGAR REPORTE URC: " + error);
        });
  }

}
