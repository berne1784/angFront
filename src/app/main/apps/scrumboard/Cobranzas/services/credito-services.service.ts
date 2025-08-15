import { Injectable } from '@angular/core';
import { mergeMap } from 'rxjs/operators';

import { HttpClient, HttpHeaders, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { throwError } from 'rxjs';
import { of } from 'rxjs';
import { environment } from 'src/environments/environment';
import {Observable } from 'rxjs';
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
export class CreditoServicesService {

    entrada: string;
    currentUser: any;

    listFiles: any[];

    constructor(private http: HttpClient) {
        this.entrada = "";
    }

    async uploadCreditsFile(file) {
        let headers = new HttpHeaders();
        headers = headers.append('Accept', 'application/json');
        await new Promise(f => setTimeout(f, 500));
        return this.http.post<any>(`${environment.serverGD}/uploadCreditsFile`, file, { headers })
            .pipe(mergeMap(msj => {
                //console.log(msj);
                if (msj.error != "Ok") {
                    console.log("MENSAJE: " + JSON.stringify(msj));
                    return throwError("Error al subir el archivo");
                }
                return of(msj);

            })).toPromise();
    }

    obtenerArchivo(path: string) {
        let params = new HttpParams();
        params = params.set('path', path);
        return this.http.get(`${environment.serverGD}/download`, { params: params, responseType: 'blob' }).toPromise();
    }

    descargarDocumento(path: string) {
        let params = new HttpParams();
        params = params.set('path', path);
        return this.http.get(`${environment.serverGD}/download`, { params: params, responseType: 'blob' });
    }

    saveHoursEmployee(datos, user) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        let body = {usuario_creacion: user, horas: datos};
        return this.http.post<any>(`${environment.serverGD}/grabarHorasEmpleado`, body, { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    saveCreditOperation(datos, user) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        let body = {usuario_creacion: user, operaciones: datos};
        return this.http.post<any>(`${environment.serverGD}/grabarOperacionesCredito`, body, { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    saveGestion(datos, id_gestion, observaciones, user, c_improductiva_actual, valor_total, diasmora_actual, fecha_comp, monto_comp, num_id_ingre, value, nuevoTel, codigoRel) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        let body = {usuario: user, credito: datos, id_gestion: id_gestion, observaciones: observaciones, 
                 c_improductiva_actual:c_improductiva_actual, valor_total:valor_total, diasmora_actual:diasmora_actual,
                 fecha_comp:fecha_comp, monto_comp:monto_comp, num_id_ingre:num_id_ingre, tipo:value, nuevoTel:nuevoTel, codigoRel:codigoRel};
        return this.http.post<any>(`${environment.serverGD}/grabarGestion`, body, { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    getCreditosbyId(identificacion: any): Observable<any> {
        let params = new HttpParams();

        let url = `${environment.serverGD}/getCredbyIdentificacion`;
        return this.http.get<any>(url + '?identificacion=' + identificacion, httpOptions).pipe(
          catchError(this.handleError)
        );
    }

    getInfoCreditos(credito: any): Observable<any> {
        let params = new HttpParams();

        let url = `${environment.serverGD}/getInfoCreditos`;
        return this.http.get<any>(url + '?credito=' + credito, httpOptions).pipe(
          catchError(this.handleError)
        );
    }

    getGestiones(): Observable<any> {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        
        console.log('Obtiene Gestiones', `${environment.serverGD}/getGestiones`);
        return this.http.get<any>(`${environment.serverGD}/getGestiones`, { })
            .pipe(mergeMap(data => {
                //console.log(data);
                if (data.error != 'Ok') {
                    return throwError(data.responseMessage);
                }
                return of(data);
            }));
    }

    getIdsUsuarios(user): Observable<any> {
        let params = new HttpParams();
        let url = `${environment.serverGD}/getIdsUsuarios`;
        return this.http.get<any>(url + '?user=' + user, httpOptions).pipe(
          catchError(this.handleError)
        );
    }

    getReportCredito(finicio, ffin): Observable<any> {
        console.log('finicio2', finicio);
        console.log('ffin2', ffin);
        let url = `${environment.serverGD}/reporteGestionCreditos`;
        return this.http.get<any>(url + '?finicio=' + finicio + '&ffin=' + ffin, httpOptions).pipe(
            //return this.http.get<any>(url , httpOptions).pipe(
          catchError(this.handleError)
        );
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

