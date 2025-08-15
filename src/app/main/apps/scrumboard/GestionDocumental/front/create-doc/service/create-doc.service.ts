import { Injectable } from '@angular/core';
import { mergeMap } from 'rxjs/operators';

import { HttpClient,HttpHeaders,HttpParams  } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { of } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CreateDocService {
    listFiles: any[];

}