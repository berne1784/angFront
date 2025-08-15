import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpHeaders, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { method } from 'lodash';

@Injectable()
export class CacheInterceptor implements HttpInterceptor {

  intercept(req: HttpRequest<any>, next: HttpHandler) {
    /*httpClone.headers.append('Cache-Control',  'no-cache, no-store, must-revalidate, post-check=0, pre-check=0');
    httpClone.headers.append('Pragma',  'no-cache');
    httpClone.headers.append('Expires',  'Sat, 01 Jan 2000 00:00:00 GMT');*/
    //console.log("INTERCEPTOOOOR2: ",req);
    return next.handle(req);
  }
}