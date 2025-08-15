import { Injectable } from '@angular/core';
import { catchError, mergeMap, timeout } from 'rxjs/operators';

import { HttpClient, HttpErrorResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { of } from 'rxjs';
import { from, defer } from 'rxjs';
import { environment } from 'src/environments/environment';

var httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',  
    }),
    search: new URLSearchParams()
  };


@Injectable({
  providedIn: 'root'
})
export class SicService {

  entrada: string;
    currentUser: any;
    constructor(private http: HttpClient) {
        this.entrada = "";
    }

    getResponsePDFFile(url,token) {
        let reqHeaders = new HttpHeaders();
        reqHeaders = reqHeaders.append('Authorization', "Bearer " + token);
        const requestOptions: Object = {
            headers: reqHeaders,
            responseType: 'arraybuffer'
            }
        return this.http.get<any>(url, requestOptions)
            .pipe(mergeMap(data => {
                return of(data);
            }));

    }

    getResponseFile(url,token) {
    
        let reqHeaders = new HttpHeaders();
        reqHeaders = reqHeaders.append('Authorization', "Bearer " + token);
        const requestOptions: Object = {
            headers: reqHeaders,
            responseType: 'blob'
            }
        return this.http.get<any>(url, requestOptions)
            .pipe(mergeMap(data => {
                return of(data);
            }));

    }

}
