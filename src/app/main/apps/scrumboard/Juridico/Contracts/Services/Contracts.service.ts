import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse,HttpParams } from '@angular/common/http';
import { ActivatedRouteSnapshot, Resolve, RouterStateSnapshot } from '@angular/router';
import { BehaviorSubject, Observable, Subject, throwError } from 'rxjs';
import { mergeMap } from 'rxjs/operators';
import { of } from 'rxjs';


import { environment } from '../../../../../../../environments/environment';
import { catchError } from 'rxjs/operators';
var httpOptions = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
  }),
  search: new URLSearchParams()
};
@Injectable({
  providedIn: 'root'
})
export class ContractsService {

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

  getreportSimple() {
    let url = `${environment.server}/contratos/getReporte`;

    //console.log('La URL es: ', url)
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  
  getreport(proceso,proveedor, tipo_contrato, fcontratodesde,fcontratohasta, fvencimientodesde, fvencimientohasta, tipo_rep = "0"): Observable<any> {
    let url = `${environment.server}/contratos/getReporte`;
    return this._httpClient.get<any>(url + '?proceso=' + proceso + '&proveedor=' + proveedor + '&tipo_contrato=' + tipo_contrato + '&fcontratodesde=' + fcontratodesde+ '&fcontratohasta=' + fcontratohasta+ '&fvencimientodesde=' + fvencimientodesde+ '&fvencimientohasta=' + fvencimientohasta + '&tipo_rep=' + tipo_rep, httpOptions).pipe(
      catchError(this.handleError)
    );
  }
  getreportAdendum(proceso,proveedor, fcontratodesde,fcontratohasta): Observable<any> {
    let url = `${environment.server}/contratos/getRepAdendums`;
    return this._httpClient.get<any>(url + '?proceso=' + proceso + '&proveedor=' + proveedor + '&con_sol_fsolicitud_desde=' + fcontratodesde+ '&con_sol_fsolicitud_hasta=' + fcontratohasta, httpOptions).pipe(
      catchError(this.handleError)
    );
  }
  
  getreportFiniquitos(proceso,proveedor, fcontratodesde,fcontratohasta): Observable<any> {
    let url = `${environment.server}/contratos/getRepFiniquitos`;
    return this._httpClient.get<any>(url + '?proceso=' + proceso + '&proveedor=' + proveedor + '&con_sol_fsolicitud_desde=' + fcontratodesde+ '&con_sol_fsolicitud_hasta=' + fcontratohasta, httpOptions).pipe(
      catchError(this.handleError)
    );
  }
  getreporteCovenios(proceso,proveedor, fcontratodesde,fcontratohasta): Observable<any> {
    let url = `${environment.server}/contratos/getRepConvenios`;
    return this._httpClient.get<any>(url + '?proceso=' + proceso + '&proveedor=' + proveedor + '&con_sol_fsolicitud_desde=' + fcontratodesde+ '&con_sol_fsolicitud_hasta=' + fcontratohasta, httpOptions).pipe(
      catchError(this.handleError)
    );
  }
  
  getReporteSolicitudesPeriodo(): Observable<any> {
    let url = `${environment.server}/contratos/getDashboardContracts`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getConSuscriProcesos(): Observable<any> {
    let url = `${environment.server}/contratos/getConSuscriProcesos`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getConSuscriProveedores(): Observable<any> {
    let url = `${environment.server}/contratos/getConSuscriProveedores`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getConSuscriMeses(): Observable<any> {
    let url = `${environment.server}/contratos/getConSuscriMeses`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }
  
  getConSuscriAnios(): Observable<any> {
    let url = `${environment.server}/contratos/getConSuscriAnios`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }
  
  getConSuscriFechas(): Observable<any> {
    let url = `${environment.server}/contratos/getConSuscriFechas`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getReportePlanEstrategicoAnual(data): Observable<any> {

    let url = `${environment.serverBalance}/getReportePlanEstrategicoAnual`;
    return this._httpClient.get<any>(url + "?id_plan=" + data, httpOptions).pipe(
      catchError(this.handleError)
    );
  }
  getRepTiemposAtencion(id_sol_con): Observable<any> {
    let url = `${environment.server}/contratos/getRepTiemposAtencion`;
    //return this._httpClient.get<any>(url, httpOptions).pipe(
      return this._httpClient.get<any>(url + '?con_sol_id=' + id_sol_con, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  verifyContract(con_sol_id : string, tipo : string) {
    let headers = new HttpHeaders();
    let params = new HttpParams();
    params = params.append('CON_SOL_ID',con_sol_id);
    params = params.append('TIPO',tipo);
    //console.log(params);
    return this._httpClient.get<any>(`${environment.server}/contratos/verify`, {params : params})
        .pipe(mergeMap(data => {
          //console.log("LIST RESPONSABLES");
          //console.log(JSON.stringify(data));
            if(data.code!='200'){
                return throwError(data.message);
            }
            return of(data);
        }));
  }
  
  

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
}
