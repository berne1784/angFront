import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { ActivatedRouteSnapshot, Resolve, RouterStateSnapshot } from '@angular/router';
import { BehaviorSubject, Observable, Subject, throwError } from 'rxjs';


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
export class FIniquitosService {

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
  getProcesses(): Observable<any> {
    let url = `${environment.serverBalance}/getProcesses`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }
  getInfo(): Observable<any> {
    let url = `${environment.serverBalance}/getInfo`;
    return this._httpClient.get<any>(url, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

    upload(data): Observable<any> {
    const formData = new FormData();
    formData.append('file', data);
    let url = `${environment.serverBalance}/upload`;
    return this._httpClient.post<any>(url, formData).pipe(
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
