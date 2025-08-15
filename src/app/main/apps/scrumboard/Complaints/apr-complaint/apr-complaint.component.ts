import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, Validators, FormBuilder, FormControl } from '@angular/forms';
import { Subject } from 'rxjs';
import { RiskService } from '../../../_services/risk.service';
import Swal from "sweetalert2";
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { DatePipe } from '@angular/common';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { ToolsComponent } from '../../../tools/tools.component';
import { DateAdapter } from '@angular/material/core';
import { first } from 'rxjs/operators';
export interface PeriodicElement {

}
var ELEMENT_DATA: PeriodicElement[] = [

];
@Component({
  selector: 'apr-add-complaint',
  templateUrl: './apr-complaint.component.html',
  styleUrls: ['./apr-complaint.component.scss']
})
export class AprComplaintComponent implements OnInit {
  displayedColumns: string[] = ['Responsable', 'tipo', 'Evento', 'Estado', 'Riesgo', /*'edit'*/];

  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
  elements: any = [

  ];

  elements2: any = [

  ];

  panelOpenState = false;
  headElements = ['Actividad', 'Responsable', 'Método Verificación', 'Fecha'];
  headElements2 = ['Id', 'Causa'];
  datafromlocal: any;
  datafromlocalU: any;
  ingresoForm: FormGroup;
  tipoid: any = [];
  tipoidselected: string;
  dataperson: any;
  datasend: {};
  queja: any = {}
  correoprincipal: any;

  nombreCli: string;
  cedula: string;
  celular: string;
  correoCli: string;

  bool_dev_valores: boolean = false;
  bloquearboton: boolean = false;
  bool_mostrar_verificado: boolean = false;

  listResolucion: any;
  resolucionSelect: any;
  user_tiene_firma_electronica: boolean = false;

  datamail: { asunto: string; bodymail: string; from_mail: string; to_mail: any; imagen_encabezado: string; titulo: string; nombreempresa: string; paginaweb: string; emailcon: string; adjunto: string; };
  @ViewChild(MatPaginator) paginator: MatPaginator;
  public pageSize = 10;
  public currentPage = 0;
  public totalSize = 0;
  array: any;
  datasend2: {};
  bloqboton: boolean = true;
  correoproceso: any;
  listQueRec: any[] = [
    { val: '1', des: 'Reclamo' },
    { val: '2', des: 'Queja' },
  ];
  tipoQuejaReclamo: string;  
  descripcion01 : string;

  constructor(private _formBuilder: FormBuilder, 
              public riskService: RiskService, 
              public router: Router, 
              private datePipe: DatePipe,
              public tools: ToolsComponent,
              private dateAdapter: DateAdapter<Date>) {
    this.bloquearboton = false;
    this.dateAdapter.setLocale('es-ES'); //dd/MM/yyyy
  }

  formdynamico = new FormGroup({});
  ngOnInit(): void {
    //this.getMails();
    this.ingresoForm = this._formBuilder.group({
      tipo_trx: [''],
      verificador: ['', Validators.required],
      fecha_verificacion: [new Date(), Validators.required],
      obs: ['', Validators.required],
      dev_valores: [''],
      monto_queja: [''],
      interes_queja: [''],
      total_queja: [''],
      concepto_queja: [''],
      det_concepto_queja: ['']
    });

    const data = localStorage.getItem('complain4');
    this.datafromlocal = JSON.parse(data);
    const datauser = localStorage.getItem('currentStoreUser');
    this.datafromlocalU = JSON.parse(datauser);

    this.nombreCli = localStorage.getItem('nombre');
    this.celular = localStorage.getItem('celular');
    this.correoCli = localStorage.getItem('correo');
    
    this.fillselects();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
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

  fillselects() {
    this.riskService.getQuejasCodigo(this.datafromlocal.id_queja_cabecera).subscribe(resp => {
      console.log('Datos queja:', resp);

      if (this.queja.estado=="VER")
        {
          this.bool_mostrar_verificado = true;
        }


      if (resp.responseCode == "Ok"){
        this.queja = resp.json.data[0];
        this.elements = resp.json.accion;
        this.elements2 = resp.json.causa;

        /* Llena datos referentes a la queja*/
        this.ingresoForm.get('tipo_trx').setValue(this.queja.tipo_queja);
        this.ingresoForm.get('dev_valores').setValue(this.queja.devolucion_valores);
        this.ingresoForm.get('monto_queja').setValue(this.queja.valor_queja);
        this.ingresoForm.get('interes_queja').setValue(this.queja.valor_interes);

        this.ingresoForm.get('verificador').setValue(this.queja.verificado_por);
        this.ingresoForm.get('fecha_verificacion').setValue(this.queja.fecha_verificacion);

        if (this.queja.devolucion_valores == "S"){
           this.bool_dev_valores = true;
           var valores = (this.queja.valor_queja * 1) + (this.queja.valor_interes * 1);
           this.ingresoForm.get('total_queja').setValue(valores);
        }

        var lst_concepto = resp.json.lst_concepto;
        if (lst_concepto.length > 0){
          lst_concepto = lst_concepto[0];
          this.ingresoForm.get('concepto_queja').setValue(lst_concepto.concepto);
          this.ingresoForm.get('det_concepto_queja').setValue(lst_concepto.concepto_det);
        }
        else{
          this.ingresoForm.get('concepto_queja').setValue("No Aplica");
          this.ingresoForm.get('det_concepto_queja').setValue("No Aplica");
        }

        
        //this.ingresoForm.get('tipoQuejaReclamo')?.setValue(this.queja.tipo_incidente);
        
        if (this.queja.estado === 'APR') {
          this.descripcion01 = this.queja.tipo_incidente=='1' ? 'RECLAMO' : this.queja.tipo_incidente=='2' ? 'QUEJA' : 'S/A';
          this.ingresoForm.get('tipo_incidiente')?.setValue(this.descripcion01); // para input readonly          
          this.tipoQuejaReclamo = this.queja.tipo_incidente; // para select
        } else if (this.queja.estado === 'VER') {
          this.tipoQuejaReclamo = this.queja.tipo_incidente; // para select
        }
        //alert(this.descripcion01);
        
        ELEMENT_DATA = this.elements;
        this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);

        this.dataSource.paginator = this.paginator;

        if (this.queja.estado == "APR"){
          this.bool_mostrar_verificado = true; console.log('Dataaa', this.bool_mostrar_verificado);          
          
          this.riskService.getResolucionQueja().subscribe(resp => {
            if (resp.responseCode == 'Ok') {
              this.listResolucion = resp.jsonArray
            }
          }, err => {
            console.log('error:   ' + err);      
          })
        }

        /** Verifica que el usuario tenga firma electronica cargada en el sistema */
        this.riskService.getFirmaElectUsuario(this.datafromlocalU.detailUsers[0].username).subscribe(resp => {
          if (resp.responseCode == 'Ok'){
            if (resp.json.tiene_firma == "SI")
              this.user_tiene_firma_electronica = true;
          } 
          else this.tools.msjAlert("warning", "Para grabar el cumplimiento de acciones debe tener una firma electronica registrada en el sistema");
        }, err => {
          console.log('error:   ' + err);
        });
      }
      else{
        console.log('error al obtener queja:', resp);
      }
    }, err => {
      console.log('error:   ' + err);
    })
  }

  guardar() {
    try{
      if (!this.user_tiene_firma_electronica){
        this.tools.msjAlert('warning', "Usted no posee una firma electronica registrada en el SIC");
        return;
      }
      
      this.bloquearboton = true;

      /*if (this.queja.estado == "APR" && (this.ingresoForm.get('verificador').value == "" || this.ingresoForm.get('fecha_verificacion').value == "")) {
        this.tools.msjAlert('error', "Debe ingresar toda la información");
        this.bloquearboton = false;
        return;
      }*/
  
      if (this.queja.estado == "APR" && (this.resolucionSelect == "" || this.resolucionSelect == null)){
        this.tools.msjAlert('error', "Debe ingresar una resolución para la queja");
        this.bloquearboton = false;
        return;
      }
  
      if (this.queja.estado == "APR" && (this.ingresoForm.get('obs').value == "" || this.ingresoForm.get('obs').value == null)){
        this.tools.msjAlert('error', "Debe ingresar una observación para la queja");
        this.bloquearboton = false;
        return;
      }
      if (this.queja.estado === 'VER') {
        if (this.tipoQuejaReclamo == null || this.tipoQuejaReclamo == "") {
        this.tools.msjAlert('error', 'Por favor debe seleccionar un tipo de incidente');
        this.bloquearboton = false;
        return;
    }
      }

    
  
      var estadoNew = this.queja.estado == "APR"? "FIN": "APR";
      this.datasend = {
        id_queja_cabecera: this.datafromlocal.id_queja_cabecera,
        verificador: this.datafromlocalU.detailUsers[0].fullName,
        fecha_verificacion: this.datePipe.transform(new Date(), "dd-MM-yyyy"),
        obs: "." + this.ingresoForm.get('obs').value,
        estado: estadoNew,
        resolucion: this.resolucionSelect,
        emailCliente: this.datafromlocal.email,
        tipo_queja : this.tipoQuejaReclamo
      };
  
      this.riskService.savepart5Complain(this.datasend).subscribe(resp => {
        if (resp.responseCode == "Ok"){
          this.tools.msjAlert('ok', "Queja cargada con éxito");      
          this.router.navigate(['boards/' + localStorage.getItem('idproceso')]);
        }
        else{
          this.tools.msjAlert('error', resp.responseMessage);
          this.bloquearboton = false;    
        }
      }, err => {
        this.tools.msjAlert('error', 'Ha ocurrido un error al almacenar:   ' + err); 
        this.bloquearboton = false;           
      });
    }
    catch{
      this.tools.msjAlert('error', 'Ha ocurrido un error al grabar'); 
      this.bloquearboton = false;
    }
  }

  getMails() {
    this.riskService.getMails().pipe(first()).subscribe(resp => {
      if (resp.responseCode == 'Ok') {

        console.log('Datos:', resp);
        this.correoprincipal = environment.production? resp.json.correos:"rvelastegui@crea.fin.ec";
        /*    */
      } else {


        /*  */
      }
    }, err => {

      //console.log('error:   ' + err);

    })
  }

  enviarNotificacionRechazo() {  
    var body = 'Estimad@:  ' + this.queja.usuario_nom_modificacion;
    body += '\n\nMediante la presente comunicamos que los sustentos cargados para la queja:';
    body += '\n\nNum. queja: ' + this.datafromlocal.id_queja_cabecera;
    body += '\nDesc. queja: ' + this.queja.descripcion_queja;
    body += '\n\nHa sido rechazada. Por favor regularizar los mismos.';

    var to = this.queja.usuario_modificacion + "@crea.fin.ec";
    if (!environment.production) to = "rvelastegui@crea.fin.ec";

    this.datamail = {
      asunto: 'NOTIFICACION DE RECHAZO DE QUEJA',
      bodymail: body,
      from_mail: '',
      to_mail: to,
      imagen_encabezado: '',
      titulo: 'SIC: Quejas',
      nombreempresa: '',
      paginaweb: '',
      emailcon: '',
      adjunto: ''
    };

    this.riskService.sendmail(this.datamail).subscribe(resp => {
      if (resp.responseMessage == 'Ok') {
        this.tools.msjAlert('ok', "notificacion de rechazo enviada");
      } else {
      }
    }, err => {
      //console.log('error:   ' + err);
    })
  }

  rechazar() {
    try{
      this.bloquearboton = true;
      var estadoNew = this.queja.estado == "VER"? "ANA": "VER";
  
      var obs = this.ingresoForm.get('obs').value;
      if (obs == null || obs == ""){
        this.tools.msjAlert('error', "Debe ingresar una observacion");
        this.bloquearboton = false;
        return;    
      }
  
      this.datasend = {
        id_queja_cabecera: this.datafromlocal.id_queja_cabecera,
        id_estado: estadoNew,
        observacion: "Rechazado, estado: (" + this.queja.estado + ") Obs: " + this.ingresoForm.get('obs').value
      };
  
      this.riskService.saverefuseQueja(this.datasend).subscribe(resp => {
        if (resp.responseCode == "Ok"){
          this.tools.msjAlert('ok', "Queja rechazada con éxito");
          this.enviarNotificacionRechazo();
          this.router.navigate(['boards/' + localStorage.getItem('idproceso')]);
        }
        else{
          this.tools.msjAlert('error', resp.responseMessage);
        }      
      }, err => {
        this.tools.msjAlert('error', err);
      });
    }
    catch
    {
      this.bloquearboton = false;
      this.tools.msjAlert('error', "Ha ocurrido un error al rechazar queja");
    }
  }
}
