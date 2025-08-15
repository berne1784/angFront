import { Component, OnInit } from '@angular/core';
import { Empleado } from '../interfaces/empleado';
import { DirectorioService } from '../services/directorio.service';
import { first } from 'rxjs/operators';
import { Table } from 'primeng/table';

@Component({
  selector: 'app-consulta',
  templateUrl: './consulta.component.html',
  styleUrls: ['./consulta.component.scss']
})
export class ConsultaComponent implements OnInit {

  titlePage: string = 'DIRECTORIO TELEFONICO'
  listEmpleados: Empleado[] = [];
  blocked: boolean;
  loading: boolean;
  totalRecords: number = 0;

  documents: any[];
  documentsAux: any[];
  selectedDocuments: any[];
  

  constructor(private serviceDirectorio:DirectorioService) { }

  ngOnInit(): void {
    this.initList();
  }

  initList(){
    this.blocked = false;
    //this.getEmpleados();
    this.listarEmpleados();
  }

  listarEmpleados() {
    //console.log(id_cargo);//ANAUD
    this.documents = null;
    this.serviceDirectorio.getEmpleados()
      .pipe(first())
      .subscribe(
        data => {
          console.log('DATOSEMP: ' + data.data);
          //this.documentsAux = data.data;
          this.documents = data.data;
          this.loading = false;
          console.log('IF: ' + localStorage.getItem('statefilter-local')  );
          if(localStorage.getItem('statefilter-local') !== undefined && localStorage.getItem('statefilter-local')){
            //this.verificarFiltros(localStorage.getItem('statefilter-local'));
          }
        },
        error => {
          this.loading = false;
          //console.log("ERROOOORRRRR listUltimaVersionDocumento: ", error);
        });

  }


  verificarFiltros(filtros: any){
    var filters = JSON.parse(filtros);
    console.log(filters);
    if (filters.filters.nombre.value != null || filters.filters.agenciaproceso.value != null ||
      filters.filters.extension.value != null || filters.filters.cargo.value != null) {
        //console.log('ENTRAAAAAAA');
        //this.SetDocuments();
    }
  }


  SetDocuments() {
    debugger;
//    console.log('VALOR: ' + value);
    //this.documents = this.documentsAux;
    console.log("SET DOCUMENTOS: ",this.documents);
  }

  clear(table: Table) {
    table.clear();
    localStorage.removeItem('statefilter-local');
    //this.documents = [];
  }


}
