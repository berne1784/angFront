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
export class TcServicesService {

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

    saveTCOperation(datos, user) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        let body = {usuario_creacion: user, operaciones: datos};
        return this.http.post<any>(`${environment.serverGD}/grabarOperacionesTC`, body, { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    saveGestionTC(datos, id_gestion, observaciones, user, fecha_comp, monto_comp, num_id_ingre, value) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        let body = {usuario: user, tc: datos, id_gestion: id_gestion, observaciones: observaciones, 
                 fecha_comp:fecha_comp, monto_comp:monto_comp, num_id_ingre:num_id_ingre, tipo:value};
        return this.http.post<any>(`${environment.serverGD}/grabarGestionTC`, body, { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    getTCsbyId(identificacion: any): Observable<any> {
        let params = new HttpParams();

        let url = `${environment.serverGD}/getTCbyIdentificacion`;
        return this.http.get<any>(url + '?identificacion=' + identificacion, httpOptions).pipe(
          catchError(this.handleError)
        );
    }

    getInfoTC(tc: any, codigo_socio: any): Observable<any> {
        let params = new HttpParams();

        let url = `${environment.serverGD}/getInfoTC`;
        return this.http.get<any>(url + '?tc=' + tc + '&codigo_socio=' + codigo_socio , httpOptions).pipe(
          catchError(this.handleError)
        );
    }

    getGestionesTC(): Observable<any> {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        
        console.log('Obtiene Gestiones', `${environment.serverGD}/getGestionesTC`);
        return this.http.get<any>(`${environment.serverGD}/getGestionesTC`, { })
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
        let url = `${environment.serverGD}/getIdsUsuariosTC`;
        return this.http.get<any>(url + '?user=' + user, httpOptions).pipe(
          catchError(this.handleError)
        );
    }

    getReportTC(finicio, ffin): Observable<any> {
        console.log('finicio2', finicio);
        console.log('ffin2', ffin);
        let url = `${environment.serverGD}/reporteGestionTC`;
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

