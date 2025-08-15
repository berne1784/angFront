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
export class BuzonServicesService {

    entrada: string;
    currentUser: any;

    listFiles: any[];

    constructor(private http: HttpClient) {
        this.entrada = "";
    }

    getReport(): Observable<any> {
        let url = `${environment.serverGD}/reporteBuzonSugerencias`;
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

