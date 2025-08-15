import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { AuthenticationService } from '../_services/authentication.service';

@Injectable()
export class JwtInterceptor implements HttpInterceptor {
    constructor(private authenticationService: AuthenticationService) { }

    intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        // add auth header with jwt if user is logged in and request is to the api url
        const currentUser = this.authenticationService.currentUserValue;
        const isLoggedIn = currentUser && currentUser.token;
        const isApiUrl = request.url.startsWith(environment.server);
        const isApiUrlGD = request.url.startsWith(environment.serverGD);
        const isApiUrlGLPI = request.url.startsWith(environment.serverGlpi);
        const isApiUrlAdmGD = request.url.startsWith(environment.serverAdmGdc);
        const isApiUrlDB = request.url.startsWith(environment.serverBalance);
        const isApiUrlMED = request.url.startsWith(environment.serverMED);
        const isApiUrlDIR = request.url.startsWith(environment.serverDIR);
        console.log();
        if (isLoggedIn && (isApiUrl || isApiUrlDB || isApiUrlGD || isApiUrlGLPI || isApiUrlAdmGD || isApiUrlMED || isApiUrlDIR)) {
            request = request.clone({
                setHeaders: {
                    Authorization: `Bearer ${currentUser.token}`,
                }
            });
        }

        return next.handle(request);
    }
}