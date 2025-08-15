import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { BehaviorSubject, Observable, Subject, throwError } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { catchError, mergeMap, timeout } from 'rxjs/operators';
import { of } from 'rxjs';
import { promise } from 'protractor';

var httpOptions = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
  }),
  search: new URLSearchParams()
};
@Injectable({
  providedIn: 'root'
})
export class RiskService {

  formData: any[];
  onSearchTextChanged: Subject<any>;
  onformDataChanged: BehaviorSubject<any>;

  searchText: string;

  constructor(
    private _httpClient: HttpClient
  ) {
    this.onSearchTextChanged = new Subject();
    this.onformDataChanged = new BehaviorSubject({});
  }
  postFile(data, url) {
    const formData = new FormData();
    formData.append('file', data);

    this._httpClient.post<any>(url, formData).subscribe(
      (res) => console.log(res),
      (err) => console.log(err)
    );
  }
  getInfoSelec(): Observable<any> {
    let url = `${environment.server}/risks/parametrosIngreso`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }
  getgrupo(): Observable<any> {
    let url = `${environment.server}/risks/getDestinatarios`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }



  getreport() {
    let url = `${environment.server}/risks/getReporte`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );

  }

  getreportFilter(data) {
    let url = `${environment.server}/risks/getReporteFilter`;
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json; charset=UTF-8');
    //console.log('La URL es: ', url)
    return this._httpClient.post<any>(url, data, { headers })
      .pipe(
        catchError(this.handleError)
      );
  }

  getreportmapa() {
    let url = `${environment.server}/risks/getMapa`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );

  }

  getReportRiskSeg(): Observable<any> {
    let url = `${environment.server}/risks/reporteRiskSeg`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      //return this.http.get<any>(url , httpOptions).pipe(
      catchError(this.handleError)
    );
  }


  cambioestado(id, estado): Observable<any> {
    let url = `${environment.server}/risks/cambioEstado1`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url + "?codcabe=" + id + "&estado=" + estado, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  finProceso(id, proceso): Observable<any> {
    let url = `${environment.server}/risks/finProceso`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url + "?codcabe=" + id + "&proceso=" + proceso, httpOptions).pipe(
      catchError(this.handleError)
    );
  }



  cambioestadoUrl(id, estado, urlimg, tiempo): Observable<any> {
    let url = `${environment.server}/risks/cambioEstadoUrl`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url + "?codcabe=" + id + "&estado=" + estado + "&url=" + urlimg + "&atiempo=" + tiempo, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getParamAnalisis(id): Observable<any> {
    let url = `${environment.server}/risks/parametrosAnalisis`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url + "?idcab=" + id, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getDataAnalisis(id): Observable<any> {
    let url = `${environment.server}/risks/tiporiesgo`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url + '?id=' + id, httpOptions).pipe(
      catchError(this.handleError)
    );
  }
  getDetalleLinea(id): Observable<any> {
    let url = `${environment.server}/risks/lineanegocio`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url + '?id=' + id, httpOptions).pipe(
      catchError(this.handleError)
    );
  }
  getlistRisk(user): Observable<any> {
    let url = `${environment.server}/risks/getRiesgo`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url + '?user=' + user, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getlistRiskIngreados(valRisk, cod): Observable<any> {
    let url = `${environment.server}/risks/getRiesgosIngresados`;
    return this._httpClient.get<any>(url + '?valRisk=' + valRisk + '&cod=' + cod, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getCorreoRegistrador(usuario): Observable<any> {
    let url = `${environment.server}/risks/getCorreoRegistrador`;
    return this._httpClient.get<any>(url + '?usuario=' + usuario, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getDatosIdentificacionSubproceso(): Observable<any> {
    let url = `${environment.server}/risks/getDatosIdentificacionSubproceso`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getDatosIdentificacionFactorRiesgo(): Observable<any> {
    let url = `${environment.server}/risks/getDatosIdentificacionFactorRiesgo`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getDatosIdentificacionObjetivosEstrategicos(): Observable<any> {
    let url = `${environment.server}/risks/getDatosIdentificacionObjetivosEstrategicos`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getDatosIdentificacionPartesInteresadas(): Observable<any> {
    let url = `${environment.server}/risks/getDatosIdentificacionPartesInteresadas`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getDatosIdentificacionTipoAfectacion(): Observable<any> {
    let url = `${environment.server}/risks/getDatosIdentificacionTipoAfectacion`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getDatosIdentificacionClasificaion(clasificacion: any): Observable<any> {
    let url = `${environment.server}/risks/getDatosIdentificacionClasificaion`;
    return this._httpClient.post<any>(url, clasificacion, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getDatosAnalisisFrecuencia(): Observable<any> {
    let url = `${environment.server}/risks/getDatosAnalisisFrecuencia`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getDatosAnalisisSeveridad(): Observable<any> {
    let url = `${environment.server}/risks/getDatosAnalisisSeveridad`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getDatosAnalisisMatrizRiesgo(): Observable<any> {
    let url = `${environment.server}/risks/getDatosAnalisisMatrizRiesgo`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getDatosAnalisisMatrizControlesObservaciones(): Observable<any> {
    let url = `${environment.server}/risks/getDatosAnalisisMatrizControlesObservaciones`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getDatosAnalisisResponsable(): Observable<any> {
    let url = `${environment.server}/risks/getDatosAnalisisResponsable`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getDatosAnalisisTratamientoRiesgos(): Observable<any> {
    let url = `${environment.server}/risks/getDatosAnalisisTratamientoRiesgos`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getDatosValoracionClaseAplicacionControl(): Observable<any> {
    let url = `${environment.server}/risks/getDatosValoracionClaseAplicacionControl`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getDatosValoracionTipoAplicacionControl(): Observable<any> {
    let url = `${environment.server}/risks/getDatosValoracionTipoAplicacionControl`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getDatosValoracionFrecuenciaControl(): Observable<any> {
    let url = `${environment.server}/risks/getDatosValoracionFrecuenciaControl`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getDatosValoracionModalidadAplicacionControl(): Observable<any> {
    let url = `${environment.server}/risks/getDatosValoracionModalidadAplicacionControl`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getDatosValoracionMitiga(): Observable<any> {
    let url = `${environment.server}/risks/getDatosValoracionMitiga`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getlistRiskAprobados(valRisk, cod): Observable<any> {
    let url = `${environment.server}/risks/getlistRiskAprobados`;
    return this._httpClient.get<any>(url + '?valRisk=' + valRisk + '&cod=' + cod, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getlistRiskEvidenciados(cod): Observable<any> {
    let url = `${environment.server}/risks/getlistRiskEvidenciadosSeg`;
    return this._httpClient.get<any>(url + '?cod=' + cod, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getlistRiesgosIngresados(valRisk, cod): Observable<any> {
    let url = `${environment.server}/risks/getRiesgosIngresados`;
    return this._httpClient.get<any>(url + '?valRisk=' + valRisk + '&cod=' + cod, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getlistRiesgosAnalizados(valRisk, cod): Observable<any> {
    let url = `${environment.server}/risks/getlistRiesgosAnalizados`;
    return this._httpClient.get<any>(url + '?valRisk=' + valRisk + '&cod=' + cod, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getlistRiesgosFinalizados(valRisk, cod): Observable<any> {
    let url = `${environment.server}/risks/getlistRiesgosFinalizados`;
    return this._httpClient.get<any>(url + '?valRisk=' + valRisk + '&cod=' + cod, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getlistRiesgosReevaluados(valRisk, cod): Observable<any> {
    let url = `${environment.server}/risks/getlistRiesgosReevaluados`;
    return this._httpClient.get<any>(url + '?valRisk=' + valRisk + '&cod=' + cod, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getDetalleAnalizado(idCabecera, condicion): Observable<any> {
    let url = `${environment.server}/risks/getDetalleAnalizado`;
    return this._httpClient.get<any>(url + '?idCabecera=' + idCabecera + '&condicion=' + condicion, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getRiesgoDetalleTratamiento(email): Observable<any> {
    let url = `${environment.server}/risks/getRiesgoDetalleTratamiento`;
    return this._httpClient.get<any>(url + '?email=' + email, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getlistVulnerabilidadesAmenazas(user): Observable<any> {
    let url = `${environment.server}/risks/getlistVulnerabilidadesAmenazas`;
    return this._httpClient.get<any>(url + '?user=' + user, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getTipoRiesgos(): Observable<any> {
    let url = `${environment.server}/risks/getTipoRiesgos`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getlistRiskAna(user): Observable<any> {
    let url = `${environment.server}/risks/getAllRiesgoEstado`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url + "?estado=ING&usuario=" + user, httpOptions).pipe(
      catchError(this.handleError)
    );
  }


  getlistRiskRev(): Observable<any> {
    let url = `${environment.server}/risks/getAllRiesgoEstado`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url + "?estado=REV", httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getAllRiesgoEstadoUser(user): Observable<any> {
    let url = `${environment.server}/risks/getAllRiesgoEstadoUser`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url + "?estado=ANA&user=" + user, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getAllRiesgoEstadoUserINI(user): Observable<any> {
    let url = `${environment.server}/risks/getAllRiesgoEstadoUser`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url + "?estado=INI&user=" + user, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getAllRiesgoEstadoPRE(user): Observable<any> {
    let url = `${environment.server}/risks/getAllRiesgoEstadoPRE`;
    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url + "?estado=PRETRATAMIENTO&user=" + user, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getlistRiskTra(): Observable<any> {
    let url = `${environment.server}/risks/getAllRiesgoEstado`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url + "?estado=ANA", httpOptions).pipe(
      catchError(this.handleError)
    );
  }


  getlistRiskAnaestado(estado): Observable<any> {
    let url = `${environment.server}/risks/getAllRiesgoEstado`;

    console.log('MAOOOOOOOOOOOOOO>>>>>>>>>>>>>>>>>>>>>>>>>> ', url, estado)
    return this._httpClient.get<any>(url + "?estado=" + estado, httpOptions).pipe(
      catchError(this.handleError)
    );
  }


  getlistRiskTratamiento(id): Observable<any> {
    let url = `${environment.server}/risks/getDetalleRiesgo`;
    return this._httpClient.get<any>(url + "?codcabe=" + id, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getlistRiskTratamientoSeg(id): Observable<any> {
    let url = `${environment.server}/risks/getDetalleRiesgoSeg`;
    return this._httpClient.get<any>(url + "?codcabe=" + id, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getRiesgoReporte(tipo): Observable<any> {
    let url = `${environment.server}/risks/getRiesgoReporte`;
    return this._httpClient.get<any>(url + "?tipo=" + tipo, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getRiesgoMapaCalor(tipo): Observable<any> {
    let url = `${environment.server}/risks/getRiesgoMapaCalor`;
    return this._httpClient.get<any>(url + "?tipo=" + tipo, httpOptions).pipe(
      catchError(this.handleError)
    );
  }


  getriskedit(id): Observable<any> {
    let url = `${environment.server}/risks/getDetalleRiesgo`;
    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url + '?codcabe=' + id, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getEstados(user): Observable<any> {
    let url = `${environment.server}/risks/getEstados`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url + "?estado=ANA&user=" + user, httpOptions).pipe(
      catchError(this.handleError)
    );
  }
  getAllRiesgoEstadoUserQry(user, estado): Observable<any> {
    let url = `${environment.server}/risks/getAllRiesgoEstadoUserEspecial`;
    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url + "?estado=" + estado + "&usuario=" + user, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getInventarioSI(data): Observable<any> {
    let url = `${environment.server}/risks/getInventarioSI`;
    return this._httpClient.post<any>(url, data, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  saveInventarioSI(data): Observable<any> {
    let url = `${environment.server}/risks/saveInventarioSI`;
    return this._httpClient.post<any>(url, data, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  sendWhatsapp(data): Observable<any> {
    let url = `${environment.server}/notificaciones/sendMessageWhatsappMari`;
    return this._httpClient.post<any>(url, data, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getCajeros(data): Observable<any> {
    let url = `${environment.server}/risks/getCajeros`;
    return this._httpClient.post<any>(url, data, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getdetalleanexos(id_anexoa): Observable<any> {
    let url = `${environment.server}/risks/getAnexoADetalle`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url + "?id_anexoa=" + id_anexoa, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  savepart1(risk: any): Observable<any> {
    //console.log(risk);
    let url = `${environment.server}/risks/`;
    return this._httpClient.post<any>(url + 'almacenamientoRiesgo', risk, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  savepartX(risk: any): Observable<any> {
    let url = `${environment.server}/risks/`;
    return this._httpClient.post<any>(url + 'guardarRiesgo', risk, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  almacenamientoDetalleTratamiento(risk: any): Observable<any> {
    let url = `${environment.server}/risks/`;
    return this._httpClient.post<any>(url + 'almacenamientoDetalleTratamiento', risk, httpOptions).pipe(
      catchError(this.handleError)
    );
  }


  almacenamientoDetalleTratamientoReevaluado(risk: any): Observable<any> {
    let url = `${environment.server}/risks/`;
    return this._httpClient.post<any>(url + 'almacenamientoDetalleTratamientoReevaluado', risk, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  almacenamientoPlanAccion(risk: any): Observable<any> {
    let url = `${environment.server}/risks/`;
    return this._httpClient.post<any>(url + 'almacenamientoPlanAccion', risk, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  almacenamientoOportunidad(risk: any): Observable<any> {
    let url = `${environment.server}/risks/`;
    return this._httpClient.post<any>(url + 'almacenamientoOportunidad', risk, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  almacenamientoIdentificacion(risk: any): Observable<any> {
    let url = `${environment.server}/risks/`;
    return this._httpClient.post<any>(url + 'almacenamientoIdentificacion', risk, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  almacenamientoVulnerabilidadesAmenazas(data: any): Observable<any> {
    let url = `${environment.server}/risks/`;
    return this._httpClient.post<any>(url + 'almacenamientoVulnerabilidadesAmenazas', data, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  almacenamientoPlantilla(data: any): Observable<any> {
    let url = `${environment.server}/risks/`;
    return this._httpClient.post<any>(url + 'almacenamientoPlantilla', data, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  borrarPlantilla(): Observable<any> {
    let url = `${environment.server}/risks/`;
    return this._httpClient.post<any>(url + 'borrarPlantilla', httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  updateVulnerabilidadAmenaza(data: any): Observable<any> {
    let url = `${environment.server}/risks/`;
    return this._httpClient.post<any>(url + 'updateVulnerabilidadAmenaza', data, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  sendmail(data: any): Observable<any> {
    let url = `${environment.server}/risks/`;
    return this._httpClient.post<any>(url + 'sendmail', data, httpOptions).pipe(
      catchError(this.handleError)
    );
  }



  almacenamientoTratamiento(risk: any): Observable<any> {
    let url = `${environment.server}/risks/`;
    return this._httpClient.post<any>(url + 'almacenamientoTratamiento', risk, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  almacenamientoPreTratamientoSeg(risk: any): Observable<any> {
    let url = `${environment.server}/risks/`;
    return this._httpClient.post<any>(url + 'almacenamientoPreTratamientoSeg', risk, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  almacenamientoTratamientoSeg(risk: any): Observable<any> {
    let url = `${environment.server}/risks/`;
    return this._httpClient.post<any>(url + 'almacenamientoTratamientoSeg', risk, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  savepart2(risk: any): Observable<any> {
    let url = `${environment.server}/risks/`;
    return this._httpClient.post<any>(url + 'almacenamientoAnalisis', risk, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  // PARA LOS SERVICIOS DE QUEJAS****************************
  getComplainPerson(id): Observable<any> {
    let url = `${environment.server}/score/getPerson`;
    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url + "?cedula=" + id, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getCanalQueja(): Observable<any> {
    let url = `${environment.server}/score/getCanalQueja`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getTipoIdentificacionQueja(): Observable<any> {
    let url = `${environment.server}/score/getTipoIdentificacionQueja`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getTipoTransaccionQueja(): Observable<any> {
    let url = `${environment.server}/score/getTipoTransaccionQueja`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getConceptoQueja(): Observable<any> {
    let url = `${environment.server}/score/getConceptoQueja`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getFirmaElectUsuario(id): Observable<any> {
    let url = `${environment.server}/score/getFirmaElectUsuario`;
    return this._httpClient.get<any>(url + "?id_usuario=" + id, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getDescConceptoQueja(id): Observable<any> {
    let url = `${environment.server}/score/getDescConceptoQueja`;
    return this._httpClient.get<any>(url + "?id=" + id, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getComplainServices(): Observable<any> {
    let url = `${environment.server}/score/getServices`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getComplainSucursales(): Observable<any> {
    let url = `${environment.server}/score/getSucursales`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getlistComplains(estado): Observable<any> {
    let url = `${environment.server}/score/getQuejas`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url + "?estado=" + estado, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getQuejasPorAsignar(usu): Observable<any> {
    let url = `${environment.server}/score/getQuejasPorAsignar`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url + '?usuario=' + usu, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getQuejasUsuario(estado, usu): Observable<any> {
    let url = `${environment.server}/score/getQuejasUsuario`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url + "?estado=" + estado + '&usuario=' + usu, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getComplainProceso(): Observable<any> {
    let url = `${environment.server}/score/getProcesses`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getResolucionQueja(): Observable<any> {
    let url = `${environment.server}/score/getResolucionQueja`;
    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getRiskProceso(): Observable<any> {
    let url = `${environment.server}/risks/getProcesses`;

    console.log('La URL es: ', url)
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getRiskEstados(): Observable<any> {
    let url = `${environment.server}/risks/getRiskEstados`;

    console.log('La URL es: ', url)
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getlistComplainsConsultar(finicial, ffinal): Observable<any> {
    let url = `${environment.server}/score/getQuejasFinalizadas`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url + "?desde=" + finicial + "&hasta=" + ffinal, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getQuejasReporteFiltro(data): Observable<any> {
    let url = `${environment.server}/score/getQuejasReporteFiltro`;
    //console.log('La URL es: ', url)
    return this._httpClient.post<any>(url, data, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getRepQuejasExcel(data): Observable<any> {
    let url = `${environment.server}/score/getRepQuejasExcel`;
    return this._httpClient.post<any>(url, data, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  savepart1Complain(complain: any): Observable<any> {
    //console.log(complain);
    let url = `${environment.server}/score/`;
    return this._httpClient.post<any>(url + 'saveScoreS', complain, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  savepart2Complain(complain: any): Observable<any> {
    //console.log(complain);
    let url = `${environment.server}/score/`;
    return this._httpClient.post<any>(url + 'assignResponsible', complain, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  refuseAccion(complain: any): Observable<any> {
    //console.log(complain);
    let url = `${environment.server}/score/`;
    return this._httpClient.post<any>(url + 'refuseAccion', complain, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  reasignarQueja(complain: any): Observable<any> {
    //console.log(complain);
    let url = `${environment.server}/score/`;
    return this._httpClient.post<any>(url + 'reasignarQueja', complain, httpOptions).pipe(
      catchError(this.handleError)
    );
  }


  saveAnalysis(complain: any): Observable<any> {
    //console.log(complain);
    let url = `${environment.server}/score/`;
    return this._httpClient.post<any>(url + 'saveAnalysis', complain, httpOptions).pipe(
      catchError(this.handleError)
    );
  }


  savepart4Complain(data): Observable<any> {
    let url = `${environment.server}/score/`;
    //console.log('La URL es: ', data)
    return this._httpClient.post<any>(url + 'saveSolution', data, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  guardarCumplimiento(data): Observable<any> {
    let url = `${environment.server}/score/`;
    return this._httpClient.post<any>(url + 'guardarCumplimiento', data, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  async savepart4ComplainWait(data): Promise<any> {
    let url = `${environment.server}/score/`;

    //console.log('La URL es: ', data)
    return await this._httpClient.post<any>(url + 'saveSolution', data, httpOptions).toPromise();
  }


  savepart5Complain(complain: any): Observable<any> {
    //console.log(complain);
    let url = `${environment.server}/score/`;
    return this._httpClient.post<any>(url + 'finalizarQueja', complain, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  saverefuseQueja(complain: any): Observable<any> {
    //console.log(complain);
    let url = `${environment.server}/score/`;
    return this._httpClient.post<any>(url + 'refuseQueja', complain, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getQuejasCodigo(id): Observable<any> {
    let url = `${environment.server}/score/getQuejasCodigo`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url + "?codigo=" + id, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getQuejasRespuestas(): Observable<any> {
    let url = `${environment.server}/score/getQuejasRespuestas`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getreportScore(id) {
    let url = `${environment.server}/score/getReporte`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url + "?codigo=" + id, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getMails() {
    let url = `${environment.server}/score/getMails`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getMailProcesos(id, suc) {
    let url = `${environment.server}/score/getMailProcesos`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url + '?id_proceso=' + id + '&sucursal=' + suc, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getMailsNotificacion(id, suc) {
    let url = `${environment.server}/score/getCorreosNotificacion`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url + '?id_proceso=' + id + '&sucursal=' + suc, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  //************************************************************************************** */






  private handleError(error: HttpErrorResponse) {
    if (error.error instanceof ErrorEvent) {
      // A client-side or network error occurred. Handle it accordingly.
      console.error('An error occurred:', error.error.message);
    } else {
      // The backend returned an unsuccessful response code.
      // The response body may contain clues as to what went wrong,
      console.error(error);
    }
    // return an observable with a user-facing error message
    return throwError(
      'Something bad happened; please try again later.');
  }


  /*---Obtencion de cargo por nombre de usuario----*/
  getCargosPorUsuario(usuario: string): Observable<any> {
    let url = `${environment.server}/risks/getCargoPorUsuario`;
    return this._httpClient.get<any>(url + '?usuario=' + usuario, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  /* */
  getQuejasAll(texto_busqueda): Observable<any> {
    let url = `${environment.server}/score/getQuejasAllToAnular`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url + '?texto_busqueda=' + texto_busqueda,  httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  anularQueja(complain: any): Observable<any> {
    //console.log(complain);
    let url = `${environment.server}/score/`;
    return this._httpClient.post<any>(url + 'quejaAnular', complain, httpOptions).pipe(
      catchError(this.handleError)
    );
  }
}
