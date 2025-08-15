import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { ActivatedRouteSnapshot, Resolve, RouterStateSnapshot } from '@angular/router';
import { BehaviorSubject, Observable, Subject, throwError } from 'rxjs';


import { environment } from '../../../../../../environments/environment';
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
export class GlpiService {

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
  getIncidentesPorDia(): Observable<any> {
    let url = `${environment.serverGlpi}/getIncidentesPorDia`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getTicketsProcesos(): Observable<any> {
    let url = `${environment.serverGlpi}/getTicketsProcesos`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  getTicketsEstados(): Observable<any> {
    let url = `${environment.serverGlpi}/getTicketsEstados`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }
  

  getTiempoRes(): Observable<any> {
    let url = `${environment.serverGlpi}/getTiempoRes`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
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
