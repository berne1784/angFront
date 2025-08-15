import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { MedicinaService } from '../../services/medicina.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MenuItem, MessageService } from 'primeng/api';
import { Options } from '../../interfaces/options';
import Swal from 'sweetalert2';
import { finalize, first } from 'rxjs/operators';
import { PacienteInfoBasica } from '../../interfaces/paciente-info-basica';
import { DatosGenerales } from '../../interfaces/datos-generales';
import { AntecedentesPersonales } from '../../interfaces/antecedentes-personales';
import { AntecedentesTrabajo } from '../../interfaces/antecedentes-trabajo';
import { AntecedentesFamiliares } from '../../interfaces/antecedentes-familiares';
import { FactoresRiesgo } from '../../interfaces/factores-riesgo';
import { RevisionOrganos } from '../../interfaces/revision-organos';
import { ConstantesVitales } from '../../interfaces/constantes-vitales';
import { ExamenFisico } from '../../interfaces/examen-fisico';
import { ResultadoExamenes } from '../../interfaces/resultado-examenes';
import { Diagnostico } from '../../interfaces/diagnostico';
import { MotivoConsulta } from '../../interfaces/motivo-consulta';
import { ActividadesExtra } from '../../interfaces/actividades-extra';
import { EnfermedadActual } from '../../interfaces/enfermedad-actual';
import { RecomendacionTratamiento } from '../../interfaces/recomendacion-tratamiento';
import { AptitudMedica } from '../../interfaces/aptitud-medica';
import { FichaIngreso } from '../../interfaces/ficha-ingreso';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { SicService } from 'src/app/_services/sic.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-nuevo-ingreso',
  templateUrl: './nuevo-ingreso.component.html',
  styleUrls: ['./nuevo-ingreso.component.scss'],
  providers: [MessageService]
})
export class NuevoIngresoComponent implements OnInit {

  items: MenuItem[];
  
  options: Options[] = [
    {label: 'SI', value: 'S'},
    {label: 'NO', value: 'N'}
  ];

  diagnostico: Options[] = [
    {label: 'Presuntivo', value: 'PRE'},
    {label: 'Definitivo', value: 'DEF'}
  ];

  antecedentesFamiliares: any[] = [
    {name: '1.Cardio-Vascular', key: 'A1'},
    {name: '2.Metabólica', key: 'A2'},
    {name: '3.Neurológica', key: 'A3'},
    {name: '4.Oncológica', key: 'A4'},
    {name: '5.Infecciosa', key: 'A5'},
    {name: '6.Hereditaria', key: 'A6'},
    {name: '7.Discapacidades', key: 'A7'},
    {name: '8.Otros', key: 'A8'},
  ];

  revisionOrganos: any[] = [
    {name: '1.Piel-Anexos', key: 'R1'},
    {name: '2.Órganos de los sentidos', key: 'R2'},
    {name: '3.Respiratorio', key: 'R3'},
    {name: '4.Cardio - Vascular', key: 'R4'},
    {name: '5.Digestivo', key: 'R5'},
    {name: '6.Genito - Urinario', key: 'R6'},
    {name: '7.Músculo esquelético', key: 'R7'},
    {name: '8.Endocrino', key: 'R8'},
    {name: '9.Hemo linfático', key: 'R9'},
    {name: '10.Nervioso', key: 'R10'},
  ];

  datosGenForm: FormGroup = this.fb.group({
    NombreEmpresa: [null],
    Ruc: [null],
    Ciiu: [null],
    EstablecimientoSalud: [null],
    NumeroHC: [null],
    NumeroArchivo: [null],
    PrimerApellido: [null, [Validators.required]],
    SegundoApellido: [null, [Validators.required]],
    PrimerNombre: [null, [Validators.required]],
    SegundoNombre: [null, [Validators.required]],
    Sexo: [null],
    Edad: [null],
    Religion: [null],
    GrupoSanguineo: [null],
    Lateralidad: [null],
    OrientacionSexual: [null],
    IdentidadGenero: [null],
    Discapacidad: [null],
    TipoDiscapacidad: [null],
    Porcentaje: [null],
    FechaIngreso: [null],
    PuestoTrabajo: [null],
    AreaTrabajo: [null],
    ActividadesTrabajo: [null]
  });
  
  motivoConForm: FormGroup = this.fb.group({
    Descripcion: [null, Validators.required],
  });

  antecedentesPerForm: FormGroup = this.fb.group({
    DescripcionAntCliQui: [null],
    Menarquia: [null],
    Ciclos: [null],
    FechaUltMestruacion: [null],
    Gestas: [null],
    Partos: [null],
    Cesareas: [null],
    Abortos: [null],
    HijosVivosF: [null],
    HijosMuertosF: [null],
    VidaSexualActiva: [null],
    MetodoPlanificacionF: [null],
    TipoPlanificacionF: [null],
    Papanicolaou: [null],
    PapanicolaouTiempo: [null],
    PapanicolaouResultado: [null],
    Colposcopia: [null],
    ColposcopiaTiempo: [null],
    ColposcopiaResultado: [null],
    EcoMamario: [null],
    EcoMamarioTiempo: [null],
    EcoMamarioResultado: [null],
    Mamografia: [null],
    MamografiaTiempo: [null],
    MamografiaResultado: [null],
    AntigenoProstatico: [null],
    AntigenoProstaticoTiempo: [null],
    AntigenoProstaticoResultado: [null],
    EcoProstatico: [null],
    EcoProstaticoTiempo: [null],
    EcoProstaticoResultado: [null],
    MetodoPlanificacionM: [null],
    TipoPlanificacionM: [null],
    HijosVivosM: [null],
    HijosMuertosM: [null],
    Tabaco: [null],
    TabacoTiempoConsumo: [null],
    TabacoCantidad: [null],
    TabacoExConsumidor: [null],
    TabacoTiempoAbstinencia: [null],
    Alcohol: [null],
    AlcoholTiempoConsumo: [null],
    AlcoholCantidad: [null],
    AlcoholExConsumidor: [null],
    AlcoholTiempoAbstinencia: [null],
    OtrasDrogas: [null],
    OtrasDrogasTiempoConsumo: [null],
    OtrasDrogasCantidad: [null],
    OtrasDrogasExConsumidor: [null],
    OtrasDrogasTiempoAbstinencia: [null],
    ActividadFisica: [null],
    ActividadFisicaTipo: [null],
    ActividadFisicaTiempo: [null],
    MedicacionHabitual: [null],
    MedicacionHabitualTipo1: [null],
    MedicacionHabitualCantidad1: [null],
    MedicacionHabitualTipo2: [null],
    MedicacionHabitualCantidad2: [null],
    MedicacionHabitualTipo3: [null],
    MedicacionHabitualCantidad3: [null],
  });
  
  antecedentesTrabForm: FormGroup = this.fb.group({
    NombreEmpresa1: [null],
    PuestoTrabajoEmpresa1: [null],
    ActividadesEmpresa1: [null],
    TiempoEmpresa1: [null],
    RiesgoEmpresa1: [null],
    ObservacionesEmpresa1: [null],
    NombreEmpresa2: [null],
    PuestoTrabajoEmpresa2: [null],
    ActividadesEmpresa2: [null],
    TiempoEmpresa2: [null],
    RiesgoEmpresa2: [null],
    ObservacionesEmpresa2: [null],
    NombreEmpresa3: [null],
    PuestoTrabajoEmpresa3: [null],
    ActividadesEmpresa3: [null],
    TiempoEmpresa3: [null],
    RiesgoEmpresa3: [null],
    ObservacionesEmpresa3: [null],
    AccidenteTrabajo: [null],
    AccidenteTrabajoFecha: [null],
    AccidenteTrabajoObser: [null],
    EnfermedadProfesional: [null],
    EnfermedadProfesionalFecha: [null],
    EnfermedadProfesionalObser: [null],
  });

  antecedentesFamiForm: FormGroup = this.fb.group({
    Enfermedad: [null],
    Descripcion: [null],
  });

  factoresRiesgoForm: FormGroup = this.fb.group({
    PuestoTrabajo: [null, Validators.required],
    PuestoActividades: [null],
    RiesgoFisico: [null],
    RiesgoMecanico: [null],
    RiesgoQuimico: [null],
    RiesgoBiologico: [null],
    RiesgoErgonomico: [null],
    RiesgoPsicosocial: [null],
    MedidasPreventivas: [null],
  });

  actividadesExtraForm: FormGroup = this.fb.group({
    Descripcion: [null],
  });

  enfermedadActualForm: FormGroup = this.fb.group({
    Descripcion: [null],
  });

  revisionOrganosForm: FormGroup = this.fb.group({
    Organos: [null],
    Descripcion: [null],
  });

  constantesVitalesForm: FormGroup = this.fb.group({
    PresionArterial: [null, Validators.required],
    Temperatura: [null, Validators.required],
    FrecuenciaCardiaca: [null, Validators.required],
    SaturacionOxigeno: [null, Validators.required],
    FrecuenciaRespiratoria: [null, Validators.required],
    Peso: [null, Validators.required],
    Talla: [null, Validators.required],
    Imc: [null, Validators.required],
    PerimetroAbdominal: [null],
  });

  examenFisicoForm: FormGroup = this.fb.group({
    Piel: [null],
    Ojos: [null],
    Oido: [null],
    Orofaringe: [null],
    Nariz: [null],
    Cuello: [null],
    Torax: [null],
    Abdomen: [null],
    Columna: [null],
    Pelvis: [null],
    Extremidades: [null],
    Neurologico: [null],
    Observaciones: [null],
  });

  resultadoExamenesForm: FormGroup = this.fb.group({
    Examen: [null],
    Fecha: [null],
    Resultados: [null],
    Observaciones: [null],
  });

  diagnosticoForm: FormGroup = this.fb.group({
    Descripcion: [null],
    Cie: [null],
    TipoDiagnostico: [null],
  });

  aptitudMedicaForm: FormGroup = this.fb.group({
    Aptitud: [null],
    Observacion: [null],
    Limitacion: [null]
  });

  recomendacionForm: FormGroup = this.fb.group({
    Descripcion: [null],
  });

  

  listSexo: Options[] = [];
  listReligion: Options[] = [];
  listGrupoSanguineo: Options[] = [];
  listLateralidad: Options[] = [];
  listOrientacionSexual: Options[] = [];
  listIdentidadGenero: Options[] = [];
  listTipoDiscapacidad: Options[] = [];
  listAptitud: Options[] = [];
  listRFisico: Options[] = [];
  listRMecanico: Options[] = [];
  listRQuimico: Options[] = [];
  listRBiologico: Options[] = [];
  listRErgonomico: Options[] = [];
  listRPsicosocial: Options[] = [];
  listRiesgo: Options[] = [];
  listRPiel: Options[] = [];
  listROjos: Options[] = [];
  listROido: Options[] = [];
  listROroFaringe: Options[] = [];
  listRNariz: Options[] = [];
  listRCuello: Options[] = [];
  listRTorax: Options[] = [];
  listRAbdomen: Options[] = [];
  listRColumna: Options[] = [];
  listRPelvis: Options[] = [];
  listRExtremidades: Options[] = [];
  listRNeurologico: Options[] = [];
  listAntPersonales: Options[] = [];
  listRevOrganos: Options[] = [];
  
  paciente: PacienteInfoBasica;
  datosGenerales: DatosGenerales;
  antecedentesPersonales: AntecedentesPersonales;
  antecedentesTrabajo: AntecedentesTrabajo;
  antecedentesFami: AntecedentesFamiliares;
  factoresRiesgo: FactoresRiesgo;
  revisionOrga: RevisionOrganos;
  constantesVitales: ConstantesVitales;
  examenFisico: ExamenFisico;
  resultadoExamenes: ResultadoExamenes;
  diagnosticoModel: Diagnostico;
  motivoConsulta: MotivoConsulta;
  actividadesExtra: ActividadesExtra;
  enfermedadActual: EnfermedadActual;
  recomendacionTratamiento: RecomendacionTratamiento;
  aptitudMedica: AptitudMedica;
  fichaIngreso: FichaIngreso;

  activeIndex: number = 0;
  idFichaIngreso: number = 0;
  codUsuario: string = '0';

  currentUser: any;

  blocked: boolean;

  constructor(private rutaActiva: ActivatedRoute,
              private router: Router,
              private medicinaService: MedicinaService,
              private authenticationService: AuthenticationService,
              public SicService: SicService,
              private fb: FormBuilder,
              private datePipe: DatePipe,
              private messageService: MessageService
  ) { }

  ngOnInit(): void {
    this.rutaActiva.params.subscribe(
      (params: Params) => {
        this.codUsuario = params.id;
        console.log('COD SOCIO: ', params.id);
      }
    );

    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0].username;

    this.getPaciente(this.codUsuario);

    this.items = [
      {label: 'DG', tabindex:'0'},
      {label: 'MC', tabindex:'1'},
      {label: 'AP', tabindex:'2'},
      {label: 'AT', tabindex:'3'},
      {label: 'AF', tabindex:'4'},
      {label: 'FR', tabindex:'5'},
      {label: 'AE', tabindex:'6'},
      {label: 'EA', tabindex:'7'},
      {label: 'RA', tabindex:'8'},
      {label: 'CV', tabindex:'9'},
      {label: 'EF', tabindex:'10'},
      {label: 'RE', tabindex:'11'},
      {label: 'D', tabindex:'12'},
      {label: 'AM', tabindex:'13'},
      {label: 'RT', tabindex:'14'},
    ];
  }

  getPaciente(codEmpleado: string){
    this.blocked = true;
    this.paciente = null;
    this.medicinaService.getPacientesByCodEmpleado(codEmpleado)
      .pipe(
        finalize(() => {
          this.loadDatosForms();
        })
      )
      .subscribe(
          data => {
              this.paciente = data.data[0];
              this.fillSelects();
              console.log('PACIENTE: ', this.paciente);
              
          },
          error => {
            this.paciente = null;
            this.blocked = false;
            console.log("ERROOOOOOORRRRRRR: "+error);
          });
  }

  loadDatosForms(){
    
    this.datosGenForm.reset({
      PrimerApellido: this.paciente.ApellidoPaterno,
      SegundoApellido: this.paciente.ApellidoMaterno,
      PuestoTrabajo: this.paciente.Cargo,
      AreaTrabajo: this.paciente.Departamento, 
      PrimerNombre: this.paciente.PrimerNombre,
      SegundoNombre: this.paciente.SegundoNombre,
      FechaIngreso: this.paciente.FechaIngreso,
      Edad: this.calculateAge(this.paciente.FechaNacimiento),
      NombreEmpresa: 'CREA Ltda.',
      Ruc: '0190158977001',
      Discapacidad: 'N',
    });

    this.antecedentesPerForm.reset({
      VidaSexualActiva: 'N',
      MetodoPlanificacionF: 'N',
      Papanicolaou: 'N',
      Colposcopia: 'N',
      EcoMamario: 'N',
      Mamografia: 'N',
      AntigenoProstatico: 'N',
      EcoProstatico: 'N',
      MetodoPlanificacionM: 'N',
      Tabaco: 'N',
      TabacoExConsumidor: 'N',
      Alcohol: 'N',
      AlcoholExConsumidor: 'N',
      OtrasDrogas: 'N',
      OtrasDrogasExConsumidor: 'N',
      ActividadFisica: 'N',
      MedicacionHabitual: 'N',
    });


    this.antecedentesTrabForm.reset({
      AccidenteTrabajo: 'N',
      EnfermedadProfesional: 'N',
    });

    this.factoresRiesgoForm.reset({
      PuestoTrabajo: this.paciente.Cargo
    });

    this.diagnosticoForm.reset({
      TipoDiagnostico: 'PRE'
    });
  }

  fillSelects(){
    //this.blocked = true;
    this.listGrupoSanguineo = null;
    this.listIdentidadGenero = null;
    this.listLateralidad = null;
    this.listOrientacionSexual = null;
    this.listReligion = null;
    this.listSexo = null;
    this.listTipoDiscapacidad = null;
    this.listAptitud = null;
    this.listRFisico = null;
    this.listRMecanico = null;
    this.listRQuimico = null;
    this.listRBiologico = null;
    this.listRErgonomico = null;
    this.listRPsicosocial = null;
    this.listRiesgo = null;
    this.listRPiel = null;
    this.listROjos = null;
    this.listROido = null;
    this.listROroFaringe = null;
    this.listRNariz = null;
    this.listRCuello = null;
    this.listRTorax = null;
    this.listRAbdomen = null;
    this.listRColumna = null;
    this.listRPelvis = null;
    this.listRExtremidades = null;
    this.listRNeurologico = null;
    this.listAntPersonales = null;
    this.listRevOrganos = null;

    this.medicinaService.getParametrosSelects()
      .pipe(
        finalize(() => {
          this.blocked = false;
      })
      )
      .subscribe(
          data => {
              console.log(data.data);
              this.listGrupoSanguineo = data.data.grupoSanguineo;
              this.listIdentidadGenero = data.data.identidadGenero;
              this.listLateralidad = data.data.lateralidad;
              this.listOrientacionSexual = data.data.orientacionSexual;
              this.listReligion = data.data.religion;
              this.listSexo = data.data.sexo;
              this.listTipoDiscapacidad = data.data.tipoDiscapacidad;
              this.listAptitud = data.data.aptitud;
              this.listRFisico = data.data.rFisico;
              this.listRMecanico = data.data.rMecanico;
              this.listRQuimico = data.data.rQuimico;
              this.listRBiologico = data.data.rBiologico;
              this.listRErgonomico = data.data.rErgonomico;
              this.listRPsicosocial = data.data.rPsicosocial;
              this.listRiesgo = data.data.riesgo;
              this.listRPiel = data.data.piel;
              this.listROjos = data.data.ojos;
              this.listROido = data.data.oido;
              this.listROroFaringe = data.data.oroFaringe;
              this.listRNariz = data.data.nariz;
              this.listRCuello = data.data.cuello;
              this.listRTorax = data.data.torax;
              this.listRAbdomen = data.data.abdomen;
              this.listRColumna = data.data.columna;
              this.listRPelvis = data.data.pelvis;
              this.listRExtremidades = data.data.extremidades;
              this.listRNeurologico = data.data.neurologico;
              this.listAntPersonales = data.data.antFamiliares;
              this.listRevOrganos = data.data.revOrganos;
          },
          error => {
            this.blocked = false;
            console.log("ERROOOOOOORRRRRRR: "+error);
          });
  }


  guardarA() {
    
    if (this.datosGenForm.invalid) {
      this.datosGenForm.markAllAsTouched();
      this.messageService.add({severity:'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000});
      return;
    }

    this.datosGenerales = this.datosGenForm.value;

    this.fichaIngreso = {
      codigoEmpresa: '1',
      codigoEmpleado: this.paciente.CodigoEmpleado,
      motivoconsulta: '',
      actividadesExtra: '',
      enfermedadActual: '',
      recomendacion: '',
      usuarioCreacion: this.currentUser,
      NombreEmpresa: this.datosGenerales.NombreEmpresa,
      Ruc: this.datosGenerales.Ruc,
      Ciiu: this.datosGenerales.Ciiu,
      EstablecimientoSalud: this.datosGenerales.EstablecimientoSalud,
      NumeroHC: this.datosGenerales.NumeroHC,
      NumeroArchivo: this.datosGenerales.NumeroArchivo,
      PrimerApellido: this.datosGenerales.PrimerApellido,
      SegundoApellido: this.datosGenerales.SegundoApellido,
      PrimerNombre: this.datosGenerales.PrimerNombre,
      SegundoNombre: this.datosGenerales.SegundoNombre,
      Sexo: this.datosGenerales.Sexo,
      Edad: this.datosGenerales.Edad,
      Religion: this.datosGenerales.Religion,
      GrupoSanguineo: this.datosGenerales.GrupoSanguineo,
      Lateralidad: this.datosGenerales.Lateralidad,
      OrientacionSexual: this.datosGenerales.OrientacionSexual,
      IdentidadGenero: this.datosGenerales.IdentidadGenero,
      Discapacidad: this.datosGenerales.Discapacidad,
      TipoDiscapacidad: this.datosGenerales.TipoDiscapacidad,
      Porcentaje: this.datosGenerales.Porcentaje,
      FechaIngreso: this.datePipe.transform(this.datosGenerales.FechaIngreso, "dd/MM/yyyy"),
      PuestoTrabajo: this.datosGenerales.PuestoTrabajo,
      AreaTrabajo: this.datosGenerales.AreaTrabajo,
      ActividadesTrabajo:this.datosGenerales.ActividadesTrabajo,
    };

    //console.log(this.fichaIngreso);

    this.blocked = true;
    this.medicinaService.saveFichaIngreso(this.fichaIngreso)
      .pipe(
        finalize(() => {
          this.blocked = false;
        })
      )
      .subscribe(
          data => {
              this.idFichaIngreso = data.data;
              this.activeIndex += 1;
          },
          error => {
            this.blocked = false;
            console.log("ERROOOOOOORRRRRRR: "+error);
            Swal.fire({
              icon: 'error',
              title: 'Oops...',
              text: 'Error al guardar los datos generales',
            })
          });
  }

  guardarB() {

    if (this.motivoConForm.invalid) {
      this.motivoConForm.markAllAsTouched();
      this.messageService.add({severity:'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000});
      return;
    }

    this.motivoConsulta = this.motivoConForm.value;
    this.motivoConsulta.CodigoEmpresa = '1';
    this.motivoConsulta.CodigoEmpleado = this.paciente.CodigoEmpleado;
    this.motivoConsulta.IdFichaIngreso = this.idFichaIngreso;
    
    //console.log(this.motivoConsulta);

    this.blocked = true;
    this.medicinaService.updateMotivoConsulta(this.motivoConsulta)
      .pipe(
        finalize(() => {
          this.blocked = false;
        })
      )
      .subscribe(
          data => {
              this.activeIndex += 1;
          },
          error => {
            this.blocked = false;
            console.log("ERROOOOOOORRRRRRR: "+error);
            Swal.fire({
              icon: 'error',
              title: 'Oops...',
              text: 'Error al actualizar motivo consulta',
            })
          });
  }

  guardarC() {
   
    if (this.antecedentesPerForm.invalid) {
      this.antecedentesPerForm.markAllAsTouched();
      this.messageService.add({severity:'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000});
      return;
    }

    this.antecedentesPersonales = this.antecedentesPerForm.value;
    this.antecedentesPersonales.IdFichaIngreso = this.idFichaIngreso;
    this.antecedentesPersonales.UsuarioCreacion = this.currentUser;
    this.antecedentesPersonales.FechaUltMestruacion = this.datePipe.transform(this.antecedentesPersonales.FechaUltMestruacion, "dd/MM/yyyy");
    //console.log(this.antecedentesPersonales);

    this.blocked = true;
    this.medicinaService.saveAntPersonales(this.antecedentesPersonales)
      .pipe(
        finalize(() => {
          this.blocked = false;
        })
      )
      .subscribe(
          data => {
              this.activeIndex += 1;
          },
          error => {
            this.blocked = false;
            console.log("ERROOOOOOORRRRRRR: "+error);
            Swal.fire({
              icon: 'error',
              title: 'Oops...',
              text: 'Error al guardar antecedentes personales',
            })
          });
  }

  guardarD() {

    if (this.antecedentesTrabForm.invalid) {
      this.antecedentesTrabForm.markAllAsTouched();
      this.messageService.add({severity:'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000});
      return;
    }

    this.antecedentesTrabajo = this.antecedentesTrabForm.value;
    this.antecedentesTrabajo.IdFichaIngreso = this.idFichaIngreso;
    this.antecedentesTrabajo.UsuarioCreacion = this.currentUser;
    this.antecedentesTrabajo.AccidenteTrabajoFecha = this.datePipe.transform(this.antecedentesTrabajo.AccidenteTrabajoFecha, "dd/MM/yyyy");;
    this.antecedentesTrabajo.EnfermedadProfesionalFecha = this.datePipe.transform(this.antecedentesTrabajo.EnfermedadProfesionalFecha, "dd/MM/yyyy");;
    //console.log(this.antecedentesTrabajo);

    this.blocked = true;
    this.medicinaService.saveAntTrabajo(this.antecedentesTrabajo)
      .pipe(
        finalize(() => {
          this.blocked = false;
        })
      )
      .subscribe(
          data => {
              this.activeIndex += 1;
          },
          error => {
            this.blocked = false;
            console.log("ERROOOOOOORRRRRRR: "+error);
            Swal.fire({
              icon: 'error',
              title: 'Oops...',
              text: 'Error al guardar antecedentes de trabajo',
            })
          });
  }

  guardarE() {
    
    if (this.antecedentesFamiForm.invalid) {
      this.antecedentesFamiForm.markAllAsTouched();
      this.messageService.add({severity:'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000});
      return;
    }

    this.antecedentesFami = this.antecedentesFamiForm.value;
    this.antecedentesFami.IdFichaIngreso = this.idFichaIngreso;
    this.antecedentesFami.UsuarioCreacion = this.currentUser;
    //console.log(this.antecedentesFami);

    this.blocked = true;
    this.medicinaService.saveAntFamiliares(this.antecedentesFami)
      .pipe(
        finalize(() => {
          this.blocked = false;
        })
      )
      .subscribe(
          data => {
              this.activeIndex += 1;
          },
          error => {
            this.blocked = false;
            console.log("ERROOOOOOORRRRRRR: "+error);
            Swal.fire({
              icon: 'error',
              title: 'Oops...',
              text: 'Error al guardar antecedentes familiares',
            })
          });

  }

  guardarF() {
    
    if (this.factoresRiesgoForm.invalid) {
      this.factoresRiesgoForm.markAllAsTouched();
      this.messageService.add({severity:'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000});
      return;
    }

    this.factoresRiesgo = this.factoresRiesgoForm.value;
    this.factoresRiesgo.IdFichaIngreso = this.idFichaIngreso;
    this.factoresRiesgo.UsuarioCreacion = this.currentUser;
    //console.log(this.factoresRiesgo);

    this.blocked = true;
    this.medicinaService.saveFactoresRiesgo(this.factoresRiesgo)
      .pipe(
        finalize(() => {
          this.blocked = false;
        })
      )
      .subscribe(
          data => {
              this.activeIndex += 1;
          },
          error => {
            this.blocked = false;
            console.log("ERROOOOOOORRRRRRR: "+error);
            Swal.fire({
              icon: 'error',
              title: 'Oops...',
              text: 'Error al guardar factores riesgo',
            })
          });
  }

  guardarG() {
    
    if (this.actividadesExtraForm.invalid) {
      this.actividadesExtraForm.markAllAsTouched();
      this.messageService.add({severity:'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000});
      return;
    }
    
    this.actividadesExtra = this.actividadesExtraForm.value;
    //console.log(this.actividadesExtra);
    this.actividadesExtra.CodigoEmpresa = '1';
    this.actividadesExtra.CodigoEmpleado = this.paciente.CodigoEmpleado;
    this.actividadesExtra.IdFichaIngreso = this.idFichaIngreso;

    this.blocked = true;
    this.medicinaService.updateActividadesExtra(this.actividadesExtra)
      .pipe(
        finalize(() => {
          this.blocked = false;
        })
      )
      .subscribe(
          data => {
              this.activeIndex += 1;
          },
          error => {
            this.blocked = false;
            console.log("ERROOOOOOORRRRRRR: "+error);
            Swal.fire({
              icon: 'error',
              title: 'Oops...',
              text: 'Error al guardar actividades extra',
            })
          });
  }

  guardarH() {
    
    if (this.enfermedadActualForm.invalid) {
      this.enfermedadActualForm.markAllAsTouched();
      this.messageService.add({severity:'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000});
      return;
    }

    this.enfermedadActual = this.enfermedadActualForm.value;
    //console.log(this.enfermedadActual);

    this.enfermedadActual.CodigoEmpresa = '1';
    this.enfermedadActual.CodigoEmpleado = this.paciente.CodigoEmpleado;
    this.enfermedadActual.IdFichaIngreso = this.idFichaIngreso;

    this.blocked = true;
    this.medicinaService.updateEnfermedadActual(this.enfermedadActual)
      .pipe(
        finalize(() => {
          this.blocked = false;
        })
      )
      .subscribe(
          data => {
              this.activeIndex += 1;
          },
          error => {
            this.blocked = false;
            console.log("ERROOOOOOORRRRRRR: "+error);
            Swal.fire({
              icon: 'error',
              title: 'Oops...',
              text: 'Error al guardar enfermedad actual',
            })
          });

  }

  guardarI() {
    
    if (this.revisionOrganosForm.invalid) {
      this.revisionOrganosForm.markAllAsTouched();
      this.messageService.add({severity:'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000});
      return;
    }

    this.revisionOrga = this.revisionOrganosForm.value;
    this.revisionOrga.IdFichaIngreso = this.idFichaIngreso;
    this.revisionOrga.UsuarioCreacion = this.currentUser;
    //console.log(this.revisionOrga);

    this.blocked = true;
    this.medicinaService.saveRevOrganos(this.revisionOrga)
      .pipe(
        finalize(() => {
          this.blocked = false;
        })
      )
      .subscribe(
          data => {
              this.activeIndex += 1;
          },
          error => {
            this.blocked = false;
            console.log("ERROOOOOOORRRRRRR: "+error);
            Swal.fire({
              icon: 'error',
              title: 'Oops...',
              text: 'Error al guardar revión de organos',
            })
          });
  }

  guardarJ() {
   
    if (this.constantesVitalesForm.invalid) {
      this.constantesVitalesForm.markAllAsTouched();
      this.messageService.add({severity:'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000});
      return;
    }

    this.constantesVitales = this.constantesVitalesForm.value;
    //console.log(this.constantesVitales);

    this.constantesVitales.IdFichaIngreso = this.idFichaIngreso;
    this.constantesVitales.UsuarioCreacion = this.currentUser;

    this.blocked = true;
    this.medicinaService.saveConstantesVitales(this.constantesVitales)
      .pipe(
        finalize(() => {
          this.blocked = false;
        })
      )
      .subscribe(
          data => {
              this.activeIndex += 1;
          },
          error => {
            this.blocked = false;
            console.log("ERROOOOOOORRRRRRR: "+error);
            Swal.fire({
              icon: 'error',
              title: 'Oops...',
              text: 'Error al guardar constantes vitales',
            })
          });
  }

  guardarK() {
    
    if (this.examenFisicoForm.invalid) {
      this.examenFisicoForm.markAllAsTouched();
      this.messageService.add({severity:'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000});
      return;
    }

    this.examenFisico = this.examenFisicoForm.value;
    this.examenFisico.IdFichaIngreso = this.idFichaIngreso;
    this.examenFisico.UsuarioCreacion = this.currentUser;
    console.log(this.examenFisico);

    this.blocked = true;
    this.medicinaService.saveExamenFisico(this.examenFisico)
      .pipe(
        finalize(() => {
          this.blocked = false;
        })
      )
      .subscribe(
          data => {
              this.activeIndex += 1;
          },
          error => {
            this.blocked = false;
            console.log("ERROOOOOOORRRRRRR: "+error);
            Swal.fire({
              icon: 'error',
              title: 'Oops...',
              text: 'Error al guardar examen fisico',
            })
          });
  }

  guardarL() {
    
    if (this.resultadoExamenesForm.invalid) {
      this.resultadoExamenesForm.markAllAsTouched();
      this.messageService.add({severity:'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000});
      return;
    }

    this.resultadoExamenes = this.resultadoExamenesForm.value;
    this.resultadoExamenes.Fecha = this.datePipe.transform(this.resultadoExamenes.Fecha, "dd/MM/yyyy");;;
    this.resultadoExamenes.IdFichaIngreso = this.idFichaIngreso;
    this.resultadoExamenes.UsuarioCreacion = this.currentUser;
    //console.log(this.resultadoExamenes);

    this.blocked = true;
    this.medicinaService.saveExamenesRealizados(this.resultadoExamenes)
      .pipe(
        finalize(() => {
          this.blocked = false;
        })
      )
      .subscribe(
          data => {
              this.activeIndex += 1;
          },
          error => {
            this.blocked = false;
            console.log("ERROOOOOOORRRRRRR: "+error);
            Swal.fire({
              icon: 'error',
              title: 'Oops...',
              text: 'Error al guardar revisión de examanes',
            })
          });
  }

  guardarM() {
    
    if (this.diagnosticoForm.invalid) {
      this.diagnosticoForm.markAllAsTouched();
      this.messageService.add({severity:'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000});
      return;
    }

    this.diagnosticoModel = this.diagnosticoForm.value;
    this.diagnosticoModel.IdFichaIngreso = this.idFichaIngreso;
    this.diagnosticoModel.UsuarioCreacion = this.currentUser;
    //console.log(this.diagnosticoModel);

    this.blocked = true;
    this.medicinaService.saveDiagnostico(this.diagnosticoModel)
      .pipe(
        finalize(() => {
          this.blocked = false;
        })
      )
      .subscribe(
          data => {
              this.activeIndex += 1;
          },
          error => {
            this.blocked = false;
            console.log("ERROOOOOOORRRRRRR: "+error);
            Swal.fire({
              icon: 'error',
              title: 'Oops...',
              text: 'Error al guardar diagnostico',
            })
          });

  }

  guardarN() {
    
    if (this.aptitudMedicaForm.invalid) {
      this.aptitudMedicaForm.markAllAsTouched();
      this.messageService.add({severity:'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000});
      return;
    }

    this.aptitudMedica = this.aptitudMedicaForm.value;
    this.aptitudMedica.IdFichaIngreso = this.idFichaIngreso;
    this.aptitudMedica.UsuarioCreacion = this.currentUser;
    //console.log(this.aptitudMedica);

    this.blocked = true;
    this.medicinaService.saveAptitudMedica(this.aptitudMedica)
      .pipe(
        finalize(() => {
          this.blocked = false;
        })
      )
      .subscribe(
          data => {
              this.activeIndex += 1;
          },
          error => {
            this.blocked = false;
            console.log("ERROOOOOOORRRRRRR: "+error);
            Swal.fire({
              icon: 'error',
              title: 'Oops...',
              text: 'Error al guardar aptitud medica',
            })
          });
  }

  guardarO() {

    if (this.recomendacionForm.invalid) {
      this.recomendacionForm.markAllAsTouched();
      this.messageService.add({severity:'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000});
      return;
    }

    this.recomendacionTratamiento = this.recomendacionForm.value;
    //console.log(this.recomendacionTratamiento);

    this.recomendacionTratamiento.CodigoEmpresa = '1';
    this.recomendacionTratamiento.CodigoEmpleado = this.paciente.CodigoEmpleado;
    this.recomendacionTratamiento.IdFichaIngreso = this.idFichaIngreso;

    this.blocked = true;
    this.medicinaService.updateRecomendacion(this.recomendacionTratamiento)
      .pipe(
        finalize(() => {
          this.blocked = false;
        })
      )
      .subscribe(
          data => {
            Swal.fire({
              title: 'Ficha de Ingreso guardada con éxito',
              text: "¿Desea imprimir la ficha?",
              icon: 'success',
              showCancelButton: true,
              cancelButtonText: 'Cancelar',
              confirmButtonText: 'Imprimir'
            }).then((result) => {
              /* Read more about isConfirmed, isDenied below */
              if (result.isConfirmed) {
                //Swal.fire('Imprime', '', 'success')
                this.descargarFichaIngreso();
                this.router.navigate(['/boards/60/pacientes/historia',this.codUsuario]);
              } else {
                this.router.navigate(['/boards/60/pacientes/historia',this.codUsuario]);
              }
            })
          },
          error => {
            this.blocked = false;
            console.log("ERROOOOOOORRRRRRR: "+error);
            Swal.fire({
              icon: 'error',
              title: 'Oops...',
              text: 'Error al guardar recomendacion',
            })
          });
  }

  async descargarFichaIngreso() {
    await this.medicinaService.getFichaIngreso(this.paciente.CodigoEmpleado)
      .pipe(first())
      .subscribe(
        async data => {
          this.blocked = false;
          //window.open(data.data,  '_blank');
          var curUser = this.authenticationService.currentUserValue;
          this.SicService.getResponsePDFFile(data.data,curUser.token).subscribe(respFile => {
            //console.log("Response File",respFile);
            var filename = data.data.substring(data.data.lastIndexOf('/')+1);
            let file = new File([respFile], filename, {type: "application/pdf"});
            //console.log("File",file);
            let fileurl = URL.createObjectURL(file);
            //console.log("File URL",fileurl);
            window.open(fileurl,"_blank");
          });
        }
        ,
        error => {
          this.blocked = false;
          console.log("ERROR AL DESCARGAR REPORTE FICHA INGRESO: " + error);
        });
  }

  calculateAge(fechaNacimiento: string): number {  
    if (fechaNacimiento) {
        let timeDiff = Math.abs(Date.now() - <any>Date.parse(fechaNacimiento));
        
        return Math.floor((timeDiff / (1000 * 3600 * 24)) / 365);
    } else {
        return 0;
    }
  }

  validarCampoDatosGenForm(campo: string) {
    return (
      this.datosGenForm.controls[campo].errors &&
      this.datosGenForm.controls[campo].touched
    );
  }
  
  validarCampoMotivoConForm(campo: string) {
    return (
      this.motivoConForm.controls[campo].errors &&
      this.motivoConForm.controls[campo].touched
    );
  }

  validarCampoAntecedentesPerForm(campo: string) {
    return (
      this.antecedentesPerForm.controls[campo].errors &&
      this.antecedentesPerForm.controls[campo].touched
    );
  }
  
  validarCampoAntecedentesTrabForm(campo: string) {
    return (
      this.antecedentesTrabForm.controls[campo].errors &&
      this.antecedentesTrabForm.controls[campo].touched
    );
  }

  validarCampoAntecedentesFamiForm(campo: string) {
    return (
      this.antecedentesFamiForm.controls[campo].errors &&
      this.antecedentesFamiForm.controls[campo].touched
    );
  }
  
  validarCampoFactoresRiesgoForm(campo: string) {
    return (
      this.factoresRiesgoForm.controls[campo].errors &&
      this.factoresRiesgoForm.controls[campo].touched
    );
  }
  
  validarCampoActividadesExtraForm(campo: string) {
    return (
      this.actividadesExtraForm.controls[campo].errors &&
      this.actividadesExtraForm.controls[campo].touched
    );
  }
  
  validarCampoEnfermedadActualForm(campo: string) {
    return (
      this.enfermedadActualForm.controls[campo].errors &&
      this.enfermedadActualForm.controls[campo].touched
    );
  }
  
  validarCampoRevisionOrganosForm(campo: string) {
    return (
      this.revisionOrganosForm.controls[campo].errors &&
      this.revisionOrganosForm.controls[campo].touched
    );
  }
  
  validarCampoConstantesVitalesForm(campo: string) {
    return (
      this.constantesVitalesForm.controls[campo].errors &&
      this.constantesVitalesForm.controls[campo].touched
    );
  }
  
  validarCampoExamenFisicoForm(campo: string) {
    return (
      this.examenFisicoForm.controls[campo].errors &&
      this.examenFisicoForm.controls[campo].touched
    );
  }
  
  validarCampoResultadoExamenesForm(campo: string) {
    return (
      this.resultadoExamenesForm.controls[campo].errors &&
      this.resultadoExamenesForm.controls[campo].touched
    );
  }
  
  validarCampoDiagnosticoForm(campo: string) {
    return (
      this.diagnosticoForm.controls[campo].errors &&
      this.diagnosticoForm.controls[campo].touched
    );
  }

  validarCampoAptitudMedicaForm(campo: string) {
    return (
      this.aptitudMedicaForm.controls[campo].errors &&
      this.aptitudMedicaForm.controls[campo].touched
    );
  }
  
  validarCampoRecomendacionForm(campo: string) {
    return (
      this.recomendacionForm.controls[campo].errors &&
      this.recomendacionForm.controls[campo].touched
    );
  }
}
