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
export class HoursServicesService {

    entrada: string;
    currentUser: any;

    listFiles: any[];

    constructor(private http: HttpClient) {
        this.entrada = "";
    }

    async uploadHoursFile(file) {
        let headers = new HttpHeaders();
        headers = headers.append('Accept', 'application/json');
        await new Promise(f => setTimeout(f, 500));
        return this.http.post<any>(`${environment.serverGD}/uploadHoursFile`, file, { headers })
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


    usuarioCreacion(idDocumento) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('idDocumento', encodeURIComponent(idDocumento));
        headers = headers.append('Content-Type', 'application/json');

        return this.http.get<any>(`${environment.serverGD}/getUsuarioCreacion`, { params: params })
            .pipe(mergeMap(resp => {
                //console.log("RESPUESTA: ",resp);
                if (resp.error != 'Ok') {
                    return throwError(resp.mensaje);
                }
                return of(resp);
            })).toPromise();
    }

    cambiarEstadoSeguimiento(data) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        //params = params.append('username',encodeURIComponent(username));
        headers = headers.append('Content-Type', 'application/json');

        return this.http.post<any>(`${environment.serverGD}/cambiarEstadoSeguimiento`, data, { params: params })
            .pipe(mergeMap(resp => {
                if (resp.error != 'Ok') {
                    return throwError(resp.mensaje);
                }
                return of(resp);
            })).toPromise();
    }

    enviarRecordatorios(data) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        //params = params.append('username',encodeURIComponent(username));
        headers = headers.append('Content-Type', 'application/json');

        return this.http.post<any>(`${environment.serverGD}/enviarRecordatorios`, data, { params: params })
            .pipe(mergeMap(resp => {
                if (resp.error != 'Ok') {
                    return throwError(resp.mensaje);
                }
                return of(resp);
            })).toPromise();
    }

    getListFiles(num_documento, id_documento, id_version, tipo) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('num_documento', encodeURIComponent(num_documento));
        params = params.append('id_documento', encodeURIComponent(id_documento));
        params = params.append('id_version', encodeURIComponent(id_version));
        params = params.append('tipo', encodeURIComponent(tipo));

        console.log(params);
        headers = headers.append('Content-Type', 'application/json');

        return this.http.get<any>(`${environment.serverGD}/getArchivosDocumentos`, { params: params })
            .pipe(mergeMap(resp => {
                if (resp.error != 'Ok') {
                    return throwError(resp.mensaje);
                }
                return of(resp);
            })).toPromise();
    }

    getPermisosDocumentos(username) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('username', encodeURIComponent(username));
        console.log(params);
        headers = headers.append('Content-Type', 'application/json');

        return this.http.get<any>(`${environment.serverGD}/getPermisosDocumentos`, { params: params })
            .pipe(mergeMap(resp => {
                if (resp.error != 'Ok') {
                    return throwError(resp.mensaje);
                }
                return of(resp);
            })).toPromise();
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

    getReport(): Observable<any> {
        let url = `${environment.serverGD}/reporteHorasPersonal`;
        //return this.http.get<any>(url + '?id_plan=' + id_plan + '&id_periodo=' + id_periodo + '&id_mes=' + id_mes + '&id_clasificacion_actividad=' + id_clasificacion_actividad, httpOptions).pipe(
            return this.http.get<any>(url , httpOptions).pipe(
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

