import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { mergeMap } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { Empleado } from '../interfaces/empleado';

@Injectable({
    providedIn: 'root'
  })
  export class DirectorioService {

    constructor(private http: HttpClient) { }
  
    getEmpleados() {
      return this.http.get<any>(`${environment.serverDIR}/getEmpleados`)
          .pipe(mergeMap(data => {
              if(data.error!='Ok'){
                  return throwError(data.mensaje);
              }
              return of(data);
          }));
    }

    getAgenciasProcesos(){
        return this.http.get<any>(`${environment.serverDIR}/getAgenciasProcesos`)
            .pipe(mergeMap(data => {
                if(data.error!='Ok'){
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    eliminarEmpleado(dataEmpleado: Empleado) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type','application/json');
        return this.http.post<any>(`${environment.serverDIR}/eliminarEmpleado`,dataEmpleado, {headers})
            .pipe(mergeMap(data => {
                if(data.error!='Ok'){
                    return throwError(data.mensaje);
                }
                return of(data);
        }));
    }

    editarEmpleado(dataEmpleado: Empleado) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type','application/json');
        return this.http.post<any>(`${environment.serverDIR}/editarEmpleado`,dataEmpleado, {headers})
            .pipe(mergeMap(data => {
                if(data.error!='Ok'){
                    return throwError(data.mensaje);
                }
                return of(data);
        }));
    }
    ingresarEmpleado(dataEmpleado: Empleado) {
        //debugger;
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type','application/json');
        return this.http.post<any>(`${environment.serverDIR}/ingresarEmpleado`,dataEmpleado, {headers})
            .pipe(mergeMap(data => {
                if(data.error!='Ok'){
                    return throwError(data.mensaje);
                }
                return of(data);
        }));
    }




}