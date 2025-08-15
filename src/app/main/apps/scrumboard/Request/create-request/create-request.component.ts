import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { DataBalanceService } from '../../databalance/Services/dataBalance.service';
import Swal from 'sweetalert2';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { MatDatepickerInputEvent } from '@angular/material/datepicker';
import { MatTableDataSource } from '@angular/material/table';
import { SelectionModel } from '@angular/cdk/collections';
import { PeriodicElement } from '../../Complaints/List-Complains/listcomplaints.component';
import { MatPaginator } from '@angular/material/paginator';
import { MatDialog } from '@angular/material/dialog';
import { DiaDetCauAccComponent } from '../dia-det-cau-acc/dia-det-cau-acc.component';
import { ToolsComponent } from '../../../tools/tools.component';
import { environment } from 'src/environments/environment';


var ELEMENT_DATA: PeriodicElement[] = [];
var $: any;
@Component({
  selector: 'app-create-request',
  templateUrl: './create-request.component.html',
  styleUrls: ['./create-request.component.scss']
})
export class CreateRequestComponent implements OnInit {

  @ViewChild(MatPaginator) paginator: MatPaginator;

  displayedColumns: string[] = ['id', 'finicio', 'fentrega', 'unidadSolicitnte', 'unidadSolicitada', 'tipo', 'fuente', 'descripcion', 'recomendacion', 'estrategia', 'entregable', 'estado'];
  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
  selection = new SelectionModel<PeriodicElement>(true, []);
  user: any;
  listact: any[];
  bloquearboton: boolean = false;
  muestracargando: boolean = false;
  cargo: any;

  ingresoForm: FormGroup;
  startDate = new FormControl();
  dataGuardar: {};
  img1: any;
  jsonObj: any;
  constructor(private _formBuilder: FormBuilder,
    public dataService: DataBalanceService,
    private datePipe: DatePipe,
    public router: Router,
    public dialog: MatDialog,
    public tools: ToolsComponent,
  ) { }
  fecha_entrega = new FormControl();

  fecha_inicio = new FormControl();

  dateIC: Date;
  dateFC: Date;
  eshallazgo: boolean = false;
  esSisGestion: boolean = false;


  tiposolicitudSelected: String = '0';
  listTipoSolicitud: any;

  fuenteSelected: String = '0';
  listFuente: any;
  id_requerimiento_save: any;


  tipoAccionSelected: String = '0';
  listTipoAccion: any;

  ifoHallazgo: String;

  naturalezaSelected: String = '0';
  listNaturaleza: any;

  tipoHallazgoSelected: String = '0';
  listTipoHallazgo: any;


  areaSelected: String = '';
  listArea: any;

  cumplimientoSelected: String = '0';
  listCumplimiento: any;

  unidad_solicitante: any;

  imgList: any = [];
  img2: any = '';
  fileToUpload: File = null;
  uploading: boolean;
  respUpload: any;

  datafromlocal: string;
  data: any;
  panel1: boolean;
  panel2: boolean;

  tipoAccionList: any;
  tipoAreaList: any;

  correo_negocio: string = "";

  convertedObj: any = "";
  convert(objArray) {
    console.log(objArray);
    this.convertedObj = JSON.stringify(objArray, null, 2);

    this.jsonObj = JSON.parse(this.convertedObj);
    console.log('ESTE ES EL JSON ARRAY:::::::::::::::::::::', this.jsonObj)
  }

  onError(err) {
    this.convertedObj = err
    console.log(err);
  }

  ngOnInit(): void {
    this.panel1 = true;
    this.panel2 = false;
    var all = document.getElementById('csv');
    document.getElementById('csv').classList.remove("form-control")

    document.getElementById('csv').style.opacity = '1';
    document.getElementById('csv').style.display = 'none';
    document.getElementById('btncancel').style.display = 'none';
    document.getElementById('btncancel2').style.display = 'none';
    document.getElementById('btncancel3').style.display = 'none';
    //document.getElementById('significado').style.display='none';

    document.getElementById('csv').style.position = 'initial';
    document.getElementById('csv').style.backgroundImage = 'url(../../../../../../assets/images/backgrounds/addjj.png);'


    console.log('este es el componenteeeee: ', document.getElementById('csv').style)

    this.datafromlocal = localStorage.getItem('currentStoreUser');
    this.data = JSON.parse(this.datafromlocal);
    this.user = this.data.detailUsers[0].username
    this.cargo = this.data.detailUsers[0].cargo

    let newDate = new Date();
    this.startDate = new FormControl(newDate);
    this.fecha_inicio = new FormControl(newDate);
    this.fecha_entrega = new FormControl(newDate);

    this.dateFC = new Date();
    this.dateIC = new Date();

    this.initForms();
    this.fillSelects();
  }

  applyFilter(filterValue: string) {
    filterValue = filterValue.trim(); // Remove whitespace
    filterValue = filterValue.toLowerCase(); // Datasource defaults to lowercase matches
    this.dataSource.filter = filterValue;
  }

  showtext(idHallazgo, tooltip) {
    console.log(tooltip);
    console.log('El id es:' + idHallazgo);
    if (idHallazgo == '1') {
      this.ifoHallazgo = 'Acción que permite eliminar la causa de una no conformidad y evitar que vuelva a ocurrir.';
    } else if (idHallazgo == '4') {
      this.ifoHallazgo = 'Acción que permite eliminar la no conformidad detectada.';
    } else if (idHallazgo == '2') {
      this.ifoHallazgo = 'Acción tomada para eliminar la causa de una no conformidad potencial u otra situación potencial no deseables.';
    } else {
      this.ifoHallazgo = 'Actividad para aumentar el desempeño.';
    }
  }

  fillSelects() {
    this.dataService.getdataHallazgo().subscribe(resp => {
      console.log('esta es la respuesta:: ', resp)
      if (resp.error = 'Ok') {

        this.listFuente = resp.data.fuente;
        this.listTipoAccion = resp.data.tipoAccion;
        this.listNaturaleza = resp.data.naturalezaNoAccion;
        this.listTipoHallazgo = resp.data.tipoHallazgo;
        this.listCumplimiento = resp.data.cumplimientoNormativo;
        this.listArea = resp.data.areaSolicitada;

        this.dataService.getDataPre(this.user).subscribe(async resp1 => {
          if (resp1.error = 'Ok') {
            console.log('Data>>>>>>>', resp1);

            var listPH = resp1.data.tipo_solicitud.split(',');
            var auxPH = false;
            resp1.data.proceso.forEach(element => {
              this.unidad_solicitante = element.id;
              this.ingresoForm.get('unidad_solicitante').setValue(element.nombre);

              listPH.forEach(elementP => {

                if (element.id == elementP) {
                  auxPH = true;
                  console.log('ELEMENTOS: ' + elementP);
                }

              });

            });

            if (auxPH) {
              this.listTipoSolicitud = resp.data.tipoSolicitud;
            } else {
              this.listTipoSolicitud = resp.data.tipoSolicitud.filter(t => t.visualizar == "1");
            }
          } else {
            console.log('error')
          }
        }, err => {

        });

      } else {
        console.log('errorrr')
      }
    }, err => {

    });

    this.dataService.getRequeRRC(this.user).subscribe(resp => {
      console.log('esta es  maoooo:: ', resp)
      if (resp.error = 'Ok') {

        this.listact = resp.data;
        ELEMENT_DATA = this.listact;
        this.dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
        this.dataSource.paginator = this.paginator;

      } else {
        console.log('errorrr')
      }
    }, err => {

    });

    this.dataService.getMailProcesos("NRG").subscribe(resp => {
      console.log('Correo Negocio', resp)
      if (resp.error = 'Ok') {
        this.correo_negocio = resp.data.correos;
      } else {
        console.log('errorrr')
      }
    }, err => {
    });
  }

  initForms() {
    this.ingresoForm = this._formBuilder.group({
      unidad_solicitante: ['', Validators.required],
      tipo_solicitud: ['', Validators.required],
      criterio: ['', ''],
      cumplimiento_normativo: ['', Validators.required],
      area_solicitada: ['', Validators.required],
      codigo_norma: ['', ''],
      anexo: ['', ''],
      fuente: ['', Validators.required],
      descripcion: ['', Validators.required],
      id: ['', '']

    });
  }

  agregahallazgo() {
    this.ingresoForm.addControl('numero_hallazgo', new FormControl('', Validators.required));
    //this.ingresoForm.addControl('fuente' , new FormControl(''));
    this.ingresoForm.addControl('tipo_accion', new FormControl('', Validators.required));
    this.ingresoForm.addControl('naturaleza', new FormControl('', Validators.required));
    this.ingresoForm.addControl('tipo_hallazgo', new FormControl('', Validators.required));
    this.ingresoForm.addControl('recomendacion', new FormControl('', Validators.required));
    this.ingresoForm.addControl('estrategia', new FormControl('', Validators.required));
    this.ingresoForm.addControl('entregable', new FormControl('', Validators.required));

    console.log('entra a ragregar los controles')

  }

  deletehallazgo() {
    this.ingresoForm.removeControl('numero_hallazgo');
    // this.ingresoForm.removeControl('fuente' );
    this.ingresoForm.removeControl('tipo_accion');
    this.ingresoForm.removeControl('naturaleza');
    this.ingresoForm.removeControl('tipo_hallazgo');
    this.ingresoForm.removeControl('recomendacion');
    this.ingresoForm.removeControl('estrategia');
    this.ingresoForm.removeControl('entregable');

    console.log('entra a remover los controles')
  }

  changeTipoSolicitud(e) {
    console.log('Entra en el cambio de solicitud:   ', e)

    if (e.value == 1) {
      this.agregahallazgo();
      this.eshallazgo = true;
    } else {
      this.deletehallazgo();
      this.eshallazgo = false;
    }
  }

  changeTipoHallazgo(e) {
    console.log('Entra en el cambio de hallazgo:   ', e)
    if (e.value == 4) {
      //  this.agregahallazgo();
      this.esSisGestion = true;
    } else {
      //  this.deletehallazgo();
      this.esSisGestion = false;
    }
  }

  save() {
    //console.log('ESTE ES EL FORM:   ', this.ingresoForm);
    if (this.ingresoForm.invalid) {
      this.tools.msjAlert('error', "Por favor ingresa los campos requeridos");
      return;
    } else {
      if (this.dateFC < this.dateIC) {
        this.tools.msjAlert('error', "La Fecha de Entrega debe ser mayor o igual a la Fecha de Inicio");
        return;
      } else {
        this.tipoAccionList = this.tipoAccionSelected;
        this.tipoAreaList = this.areaSelected;
        console.log(this.tipoAreaList.nombre);
        console.log(this.tipoAccionList);
        this.bloquearboton = true;
        this.dataGuardar = {
          id_requerimiento: this.ingresoForm.get('id').value,
          fecha_registro: this.datePipe.transform(this.startDate.value, "dd-MM-yyyy"),
          unidad_solicitante: this.unidad_solicitante, //SOLICITANTE
          fecha_inicio: this.datePipe.transform(this.fecha_inicio.value, "dd-MM-yyyy"),
          fecha_entrega: this.datePipe.transform(this.fecha_entrega.value, "dd-MM-yyyy"),
          tipo_solicitud: this.tiposolicitudSelected,
          criterio: this.ingresoForm.get('criterio') == undefined ? '' : this.ingresoForm.get('criterio').value,
          numero_hallazgo: this.ingresoForm.get('numero_hallazgo') == undefined ? '' : this.ingresoForm.get('numero_hallazgo').value,
          codigo_norma: this.ingresoForm.get('codigo_norma') == undefined ? '' : this.ingresoForm.get('codigo_norma').value,
          tipo_accion: this.tipoAccionList.id,
          fuente: this.fuenteSelected,
          tipo_hallazgo: this.tipoHallazgoSelected,
          naturaleza: this.naturalezaSelected,
          cumplimiento: this.cumplimientoSelected,
          area_solicitada: this.tipoAreaList.id, //SOLICITADO
          descripcion: this.ingresoForm.get('descripcion') == undefined ? '' : this.ingresoForm.get('descripcion').value,
          recomendacion: this.ingresoForm.get('recomendacion') == undefined ? '' : this.ingresoForm.get('recomendacion').value,
          estrategia: this.ingresoForm.get('estrategia') == undefined ? '' : this.ingresoForm.get('estrategia').value,
          entregable: this.ingresoForm.get('entregable') == undefined ? '' : this.ingresoForm.get('entregable').value,
          anexo: this.img2,
          usuario_creacion: this.user
        }

        console.log('Estos son los datos para guardar:  ', this.dataGuardar)

        console.log('Valor del id', this.ingresoForm.get('id').value)
        console.log(this.ingresoForm.get('id').value)

        if (this.ingresoForm.get('id').value == null || this.ingresoForm.get('id').value == undefined || this.ingresoForm.get('id').value == '') {          
            if (this.cargo === 'AUDITOR INTERNO' && this.fuenteSelected != '0' && this.tipoHallazgoSelected === '4' && this.tiposolicitudSelected === '1') {          
            this.saveReqAudi();
          } else {
            this.saveReq();
          }
        } else if (this.cargo === 'AUDITOR INTERNO' && this.fuenteSelected != '0' && this.tipoHallazgoSelected === '4' && this.tiposolicitudSelected === '1') {
          this.updateReqAudi();
        } else {
          this.updateReq();
        }
      }

    }
  }

  abrirPopUp() {
    this.tipoAccionList = this.tipoAccionSelected;
    this.tipoAreaList = this.areaSelected;

    this.dataGuardar = {
      id_requerimiento: this.ingresoForm.get('id').value,
      fecha_registro: this.datePipe.transform(this.startDate.value, "dd-MM-yyyy"),
      unidad_solicitante: this.unidad_solicitante,
      fecha_inicio: this.datePipe.transform(this.fecha_inicio.value, "dd-MM-yyyy"),
      fecha_entrega: this.datePipe.transform(this.fecha_entrega.value, "dd-MM-yyyy"),
      tipo_solicitud: this.tiposolicitudSelected,
      criterio: this.ingresoForm.get('criterio') == undefined ? '' : this.ingresoForm.get('criterio').value,
      numero_hallazgo: this.ingresoForm.get('numero_hallazgo') == undefined ? '' : this.ingresoForm.get('numero_hallazgo').value,
      codigo_norma: this.ingresoForm.get('codigo_norma') == undefined ? '' : this.ingresoForm.get('codigo_norma').value,
      tipo_accion: this.tipoAccionList.id,
      fuente: this.fuenteSelected,
      tipo_hallazgo: this.tipoHallazgoSelected,
      naturaleza: this.naturalezaSelected,
      cumplimiento: this.cumplimientoSelected,
      area_solicitada: this.tipoAreaList.id,
      descripcion: this.ingresoForm.get('descripcion') == undefined ? '' : this.ingresoForm.get('descripcion').value,
      recomendacion: this.ingresoForm.get('recomendacion') == undefined ? '' : this.ingresoForm.get('recomendacion').value,
      estrategia: this.ingresoForm.get('estrategia') == undefined ? '' : this.ingresoForm.get('estrategia').value,
      entregable: this.ingresoForm.get('entregable') == undefined ? '' : this.ingresoForm.get('entregable').value,
      anexo: this.img2,
      usuario_creacion: this.data.detailUsers[0].username,
      nombre_tipo_accion: this.tipoAccionList.nombre,
      nombre_area_solicitada: this.tipoAreaList.nombre,
      fecha_entrega_auditoria: this.fecha_entrega.value,
      id_requerimiento_guardado: this.id_requerimiento_save
    }
    const dialogRef = this.dialog.open(DiaDetCauAccComponent, {
      width: '850px',
      data: this.dataGuardar
    });
  }

  saveReqAudi() {
    this.dataService.saveR(this.dataGuardar).subscribe(resp => {
      this.bloquearboton = false;
      if (resp.error != "Error") {
        console.log('respuesta despues de guardar', resp);
        this.ingresoForm.get('id').setValue(resp.data);
        this.id_requerimiento_save = resp.data;
        this.abrirPopUp();
      } else {
        this.tools.msjAlert('error', 'Ha ocurrido un error al almacenar:   ' + resp.mensaje);
      }
    }, err => {
      this.tools.msjAlert('error', 'Ha ocurrido un error al almacenar:   ' + err);
    });
  }

  saveReq() {
    this.dataService.saveR(this.dataGuardar).subscribe(resp => {
      this.bloquearboton = false;
      if (resp.error != "Error") {
        this.tools.msjAlert('ok', "Requerimiento/Hallazgo cargado con éxito");
        if (this.unidad_solicitante == "SCLI"){
          this.enviarCorreoQueja();
        }
      } else {
        this.tools.msjAlert('error', 'Ha ocurrido un error al almacenar:   ' + resp.mensaje);
      }
      this.router.navigate(['boards/' + localStorage.getItem('idproceso')]);
    }, err => {
      this.tools.msjAlert('error', 'Ha ocurrido un error al almacenar:   ' + err);
    });
  }

  updateReq() {
    this.dataService.updateRequerimiento(this.dataGuardar).subscribe(resp => {
      this.bloquearboton = false;
      if (resp.error != "Error") {
        this.tools.msjAlert('ok', 'Requerimiento/Hallazgo Actualizado con éxito');
      } else {
        this.tools.msjAlert('error',  'Ha ocurrido un error al almacenar:   ' + resp.mensaje);
      }
      this.router.navigate(['boards/' + localStorage.getItem('idproceso')]);
    }, err => {
      this.tools.msjAlert('error',  'Ha ocurrido un error al almacenar:   ' + err);
    });
  }

  updateReqAudi() {
    this.dataService.updateRequerimiento(this.dataGuardar).subscribe(resp => {
      this.bloquearboton = false;
      if (resp.error != "Error") {
        this.abrirPopUp();
      } else {
        this.tools.msjAlert('error',  'Ha ocurrido un error al almacenar:   ' + resp.mensaje);
      }
    }, err => {
      this.tools.msjAlert('error',  'Ha ocurrido un error al almacenar:   ' + err);
    });
  }

  delete(element) {
    console.log("DELETE");
  }

  clickInputFile2() {
    let input = document.getElementById("imageQuestfa");
    input.click();
  }

  async renderImage2(e) {
    //console.log('entra aqui', 0)
    let reader = new FileReader();
    this.imgList[0] = e.target.files[0];
    reader.readAsDataURL(e.target.files[0]);
    this.fileToUpload = this.imgList[0];
    await this.pushimagen(this.imgList[0], 0);
    this.img2 = null;
    this.muestracargando = true;
    setTimeout(() => {
      let img = <HTMLDivElement>document.querySelector(".img-defaultfa");
      console.log('result:    ', this.fileToUpload.type.substring(0, 5));

      if (this.respUpload != null) {
        this.img2 = this.respUpload.data;
        if (this.fileToUpload.type.substring(0, 5) == 'image') {
          img.style.backgroundImage = `url(${reader.result})`
        } else {
          img.style.backgroundImage = `url('../../assets/images/backgrounds/adj.png')`
        }
      } else {
        this.img2 = null;
        img.style.backgroundImage = `url('../../assets/images/backgrounds/addjj.png')`;
      }
    }, 500);

  }

  async pushimagen(data, index = 0) {
    this.muestracargando = true;
    this.uploading = true;
    this.respUpload = null;

    await this.dataService.upload(data).subscribe(resp => {
      console.log('ESTA ES LA RESPUESTA::::.     ', resp);
      this.img2 = resp.data;
      this.respUpload = resp;

      this.muestracargando = false;
    }, err => {
      this.tools.msjAlert('error',  'Ha ocurrido un error al almacenar el archivo:   ' + err);
      console.log('ESTA ES LA EROOOOOORRR::::.     ', err);
      this.respUpload = null;
      this.muestracargando = false;
    });

  }

  addEventI(type: string, event: MatDatepickerInputEvent<Date>) {
    //console.log(`${type}: ${event.value}`);
    this.dateIC = new Date(`${event.value}`);
    console.info(this.dateIC);
    if (this.dateFC < this.dateIC) {
      this.tools.msjAlert('error',  'La Fecha de Entrega debe ser mayor o igual a la Fecha de Inicio');
      return;
    }
  }

  addEventF(type: string, event: MatDatepickerInputEvent<Date>) {
    //console.log(`${type}: ${event.value}`);
    this.dateFC = new Date(`${event.value}`);

    if (this.dateFC < this.dateIC) {
      this.tools.msjAlert('error',  'La Fecha de Entrega debe ser mayor o igual a la Fecha de Inicio');
      return;
    }
  }

  editar(element) {

    this.dataService.getRequerimientosRiesgos(element.id).subscribe(resp => {

      if (resp.error = 'Ok') {
        console.log("Data>>>>>>>>>>>>>.....", resp);

        this.tiposolicitudSelected = resp.data.tipoSolicitud;
        this.ingresoForm.get('tipo_solicitud').setValue(this.tiposolicitudSelected);

        if (this.tiposolicitudSelected == '1') {

          this.agregahallazgo();
          this.eshallazgo = true;

          this.ingresoForm.get('recomendacion').setValue(resp.data.recomendacion);
          this.ingresoForm.get('estrategia').setValue(resp.data.estrategia);
          this.ingresoForm.get('entregable').setValue(resp.data.entregable);
          this.ingresoForm.get('numero_hallazgo').setValue(resp.data.nroHallazgo);
          this.tipoAccionSelected = resp.data.tipoAccion
          this.ingresoForm.get('tipo_accion').setValue(this.tipoAccionSelected);
          this.tipoHallazgoSelected = resp.data.tipoHallazgo
          this.ingresoForm.get('tipo_hallazgo').setValue(this.tipoHallazgoSelected);
          this.naturalezaSelected = resp.data.naturaleza;
          this.ingresoForm.get('naturaleza').setValue(this.naturalezaSelected);
        } else {

          this.deletehallazgo();
          this.eshallazgo = false;
        }
        console.log('fecha para edita', resp.data.fentrega);
        let newDate = new Date(resp.data.fregistro);
        let newDateFI = new Date(resp.data.finicio);
        let newDateFE = new Date(resp.data.fentrega);
        this.startDate = new FormControl(newDate);
        this.fecha_inicio = new FormControl(newDateFI);
        this.fecha_entrega = new FormControl(newDateFE);

        this.areaSelected = this.listArea.filter(t => t.id == resp.data.area)[0];
        this.img2 = resp.data.anexo;
        this.ingresoForm.get('area_solicitada').setValue(this.areaSelected);
        this.ingresoForm.get('id').setValue(element.id);
        this.cumplimientoSelected = resp.data.cumplimiento;
        this.ingresoForm.get('cumplimiento_normativo').setValue(this.cumplimientoSelected);
        this.ingresoForm.get('unidad_solicitante').setValue(resp.data.unidad);
        this.ingresoForm.get('criterio').setValue(resp.data.criterio);
        this.ingresoForm.get('codigo_norma').setValue(resp.data.norma);

        this.fuenteSelected = resp.data.fuente;
        this.ingresoForm.get('fuente').setValue(this.fuenteSelected);
        this.ingresoForm.get('descripcion').setValue(resp.data.descripcion);

      }
    }, err => {

    });

  }

  eliminar(element) {

    this.dataGuardar = {
      id_requerimiento: element.id
    }

    Swal.fire({
      title: 'Finalizar',
      text: "¿Esta seguro de Eliminar el Requerimiento #" + element.id + ".?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Si, estoy seguro',
      cancelButtonText: 'No, cancelar'
    }).then((result) => {

      this.bloquearboton = true;

      if (result.value) {
        this.dataService.caducarRequerimiento(this.dataGuardar).subscribe(resp => {
          if (resp.error != "Error") {
            Swal.fire({
              title: 'Buen trabajo',
              text: 'Se ha completado.   ',
              timer: 5000,
              timerProgressBar: true,
              onOpen: (toast) => {
                toast.addEventListener('mouseenter', Swal.stopTimer)
                toast.addEventListener('mouseleave', Swal.resumeTimer)
                var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
                zippi.play();
              }
            });

            this.router.navigate(['boards/' + localStorage.getItem('idproceso')]);

          } else {
            Swal.fire({
              title: 'Error',
              text: 'Ocurrio un problema   ' + resp.mensaje,
              timer: 5000,
              timerProgressBar: true,
              position: 'bottom-end',
              onOpen: (toast) => {
                toast.addEventListener('mouseenter', Swal.stopTimer)
                toast.addEventListener('mouseleave', Swal.resumeTimer)
                var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
                zippi.play();
              }
            })
          }

          this.bloquearboton = false;

        }), err => {
          Swal.fire({
            title: 'OH NO!',
            text: 'Ha ocurrido un error' + err,
            timer: 5000,
            timerProgressBar: true,
            position: 'bottom-end',
            onOpen: (toast) => {
              toast.addEventListener('mouseenter', Swal.stopTimer)
              toast.addEventListener('mouseleave', Swal.resumeTimer)
              var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
              zippi.play();
            }
          })

          this.bloquearboton = false;
        }
      } else {
        Swal.fire({
          title: 'OK',
          text: 'Cancelado   ',
          timer: 5000,
          timerProgressBar: true,
          position: 'bottom-end',
          onOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer)
            toast.addEventListener('mouseleave', Swal.resumeTimer)
            var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
            zippi.play();
          }
        });

        this.bloquearboton = false;
      }
    });
  }

  up() {
    document.getElementById('csv').style.display = 'block';
    document.getElementById('btncancel').style.display = 'block';
    document.getElementById('btncancel2').style.display = 'block';
    document.getElementById('btncancel3').style.display = 'block';
    this.panel1 = !this.panel1;


  }

  cancel() {
    document.getElementById('csv').style.display = 'none';
    document.getElementById('btncancel').style.display = 'none';
    document.getElementById('btncancel2').style.display = 'none';
    document.getElementById('btncancel3').style.display = 'none';

    this.panel1 = !this.panel1;


  }

  bulksave() {
    console.log('entra a guardar')
    if (this.jsonObj) {

      console.log('entra en el if')
      this.dataService.saveRequerimientoExcel(this.jsonObj).subscribe(resp => {

        this.bloquearboton = false;
        if (resp.error != "Error") {


          Swal.fire({
            icon: 'success',
            title: 'BUEN TRABAJO',
            text: 'Requerimiento/Hallazgo cargado con éxito',
            timer: 4000,
            onOpen: (toast) => {
              toast.addEventListener('mouseenter', Swal.stopTimer)
              toast.addEventListener('mouseleave', Swal.resumeTimer)
              var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
              zippi.play();
            }

            //footer: '<a href>Why do I have this issue?</a>'
          });
        } else {
          Swal.fire({
            title: 'Error',
            text: 'Ha ocurrido un error al almacenar:   ' + resp.mensaje,
            position: 'bottom-end',
            showConfirmButton: false,
            timer: 2000,
            timerProgressBar: true,
            onOpen: (toast) => {
              toast.addEventListener('mouseenter', Swal.stopTimer)
              toast.addEventListener('mouseleave', Swal.resumeTimer)
              var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
              zippi.play();
            }
          })
        }
        this.router.navigate(['boards/' + localStorage.getItem('idproceso')]);
        /* this.router.navigate(['boards/']); */
        //this.router.navigate(['boards/'+localStorage.getItem('idproceso')]);
      }, err => {
        Swal.fire({
          title: 'Error',
          text: 'Ha ocurrido un error al almacenar:   ' + err,
          position: 'bottom-end',
          showConfirmButton: false,
          timer: 2000,
          timerProgressBar: true,
          onOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer)
            toast.addEventListener('mouseleave', Swal.resumeTimer)
            var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
            zippi.play();
          }
        })
        //console.log('error:   ' + err);

      });
    }
  }

  enviarCorreoQueja() {
    //console.log('ENTRA A ENVIAR NOTIFICACIONES')
    var solicitud =  this.listTipoSolicitud.filter(t =>  t.id ==this.tiposolicitudSelected)[0]["nombre"];
    var descripcion = this.ingresoForm.get('descripcion') == undefined ? '' : this.ingresoForm.get('descripcion').value;
    var unidadSolicitante = this.ingresoForm.get('unidad_solicitante').value;
    var fecha_entrega = this.datePipe.transform(this.fecha_entrega.value, "dd-MM-yyyy");
    var correo_area = this.tipoAreaList.email;

    var body = "Estimado compa\u00f1ero, </p> <p> </p> <p>"
    + " Se le ha asignado un : " + solicitud + "</p> <p>"
    + " Descripci\u00d3n: " + descripcion + "</p> <p>"
    + " Solicitante: " + unidadSolicitante + "</p> <p>"
    + " Fecha de entrega: " + fecha_entrega + "</p> <p> </p> <p>"
    + " Por favor ingrese al SIC para darle seguimiento al mismo. </p> <p> </p> <p>"
    + " Saludos cordiales ";

    var to = this.correo_negocio + "," + correo_area;
    if(!environment.production) to="jsolano@crea.fin.ec";

    var datamail = {
      asunto: 'NOTIFICACION DE CREACION DE REQUERIMEINTO DE QUEJAS',
      bodymail: body,
      from_mail: '',
      to_mail: to,
      imagen_encabezado: '',
      titulo: 'SIC: Requerimiento - Quejas',
      nombreempresa: '',
      paginaweb: '',
      emailcon: '',
      adjunto: ''
    };
    this.tools.sendMail(datamail);
  }
}