import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { mergeMap } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { FichaIngreso } from '../interfaces/ficha-ingreso';
import { DatosGenerales } from '../interfaces/datos-generales';
import { MotivoConsulta } from '../interfaces/motivo-consulta';
import { AntecedentesPersonales } from '../interfaces/antecedentes-personales';
import { AntecedentesTrabajo } from '../interfaces/antecedentes-trabajo';
import { ActividadesExtra } from '../interfaces/actividades-extra';
import { EnfermedadActual } from '../interfaces/enfermedad-actual';
import { RecomendacionTratamiento } from '../interfaces/recomendacion-tratamiento';
import { ConstantesVitales } from '../interfaces/constantes-vitales';
import { AntecedentesFamiliares } from '../interfaces/antecedentes-familiares';
import { RevisionOrganos } from '../interfaces/revision-organos';
import { AptitudMedica } from '../interfaces/aptitud-medica';
import { Diagnostico } from '../interfaces/diagnostico';
import { ResultadoExamenes } from '../interfaces/resultado-examenes';
import { ExamenFisico } from '../interfaces/examen-fisico';
import { FactoresRiesgo } from '../interfaces/factores-riesgo';

@Injectable({
  providedIn: 'root'
})
export class MedicinaService {

  constructor(private http: HttpClient) { }

  getPacientes() {
    return this.http.get<any>(`${environment.serverMED}/getPacientes`)
        .pipe(mergeMap(data => {
            if(data.error!='Ok'){
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  getPacientesByCodEmpleado(codEmpleado: string) {
    let params = new HttpParams();
    params =  params.append('codEmpleado',codEmpleado);
    return this.http.get<any>(`${environment.serverMED}/getPacientes/codigoEmpleado`, {params : params})
        .pipe(mergeMap(data => {
            if(data.error!='Ok'){
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  getParametrosSelects() {
    return this.http.get<any>(`${environment.serverMED}/getParametrosSelects`)
    .pipe(mergeMap(data => {
        if(data.error!='Ok'){
            return throwError(data.mensaje);
        }
        return of(data);
    }));
  }

  saveFichaIngreso(fichaIngreso: FichaIngreso) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type','application/json');
    return this.http.post<any>(`${environment.serverMED}/saveFichaIngreso`,fichaIngreso, {headers})
        .pipe(mergeMap(data => {
            if(data.error!='Ok'){
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }
  
  updateMotivoConsulta(motivoConsulta: MotivoConsulta) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type','application/json');
    return this.http.post<any>(`${environment.serverMED}/updateMotivoConsulta`,motivoConsulta, {headers})
        .pipe(mergeMap(data => {
            if(data.error!='Ok'){
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  saveAntPersonales(antPersonales: AntecedentesPersonales) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type','application/json');
    return this.http.post<any>(`${environment.serverMED}/saveAntPersonales`,antPersonales, {headers})
        .pipe(mergeMap(data => {
            if(data.error!='Ok'){
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  saveAntTrabajo(antTrabajo: AntecedentesTrabajo) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type','application/json');
    return this.http.post<any>(`${environment.serverMED}/saveAntTrabajo`,antTrabajo, {headers})
        .pipe(mergeMap(data => {
            if(data.error!='Ok'){
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  updateActividadesExtra(actividadesExtra: ActividadesExtra) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type','application/json');
    return this.http.post<any>(`${environment.serverMED}/updateActividadesExtra`,actividadesExtra, {headers})
        .pipe(mergeMap(data => {
            if(data.error!='Ok'){
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  updateEnfermedadActual(enfermedadActual: EnfermedadActual) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type','application/json');
    return this.http.post<any>(`${environment.serverMED}/updateEnfermedadActual`,enfermedadActual, {headers})
        .pipe(mergeMap(data => {
            if(data.error!='Ok'){
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  updateRecomendacion(recomendacion: RecomendacionTratamiento) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type','application/json');
    return this.http.post<any>(`${environment.serverMED}/updateRecomendacion`,recomendacion, {headers})
        .pipe(mergeMap(data => {
            if(data.error!='Ok'){
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  saveConstantesVitales(constantesVitales: ConstantesVitales) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type','application/json');
    return this.http.post<any>(`${environment.serverMED}/saveConstantesVitales`,constantesVitales, {headers})
        .pipe(mergeMap(data => {
            if(data.error!='Ok'){
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  saveAntFamiliares(antFamiliares: AntecedentesFamiliares) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type','application/json');
    return this.http.post<any>(`${environment.serverMED}/saveAntFamiliares`,antFamiliares, {headers})
        .pipe(mergeMap(data => {
            if(data.error!='Ok'){
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  saveRevOrganos(revOrganos: RevisionOrganos) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type','application/json');
    return this.http.post<any>(`${environment.serverMED}/saveRevOrganos`,revOrganos, {headers})
        .pipe(mergeMap(data => {
            if(data.error!='Ok'){
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  saveAptitudMedica(aptitudMedica: AptitudMedica) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type','application/json');
    return this.http.post<any>(`${environment.serverMED}/saveAptitudMedica`,aptitudMedica, {headers})
        .pipe(mergeMap(data => {
            if(data.error!='Ok'){
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  saveDiagnostico(diagnostico: Diagnostico) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type','application/json');
    return this.http.post<any>(`${environment.serverMED}/saveDiagnostico`,diagnostico, {headers})
        .pipe(mergeMap(data => {
            if(data.error!='Ok'){
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }
  
  saveExamenesRealizados(examenes: ResultadoExamenes) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type','application/json');
    return this.http.post<any>(`${environment.serverMED}/saveExamenesRealizados`,examenes, {headers})
        .pipe(mergeMap(data => {
            if(data.error!='Ok'){
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  saveExamenFisico(examen: ExamenFisico) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type','application/json');
    return this.http.post<any>(`${environment.serverMED}/saveExamenFisico`,examen, {headers})
        .pipe(mergeMap(data => {
            if(data.error!='Ok'){
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  saveFactoresRiesgo(factores: FactoresRiesgo) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type','application/json');
    return this.http.post<any>(`${environment.serverMED}/saveFactoresRiesgo`,factores, {headers})
        .pipe(mergeMap(data => {
            if(data.error!='Ok'){
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  getFichaIngreso(codEmpleado: string) {
    let params = new HttpParams();
    params = params.append('CodigoEmpleado',codEmpleado);
    return this.http.get<any>(`${environment.serverMED}/getFichaIngreso`,{params : params})
        .pipe(mergeMap(data => {
            if(data.error!='Ok'){
                return throwError(data.mensaje);
            }
            return of(data);
        }));
 }
}
