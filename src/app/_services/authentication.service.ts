import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Router } from '@angular/router';
import Swal from "sweetalert2";
import { AesCriptography } from '../security/aes-criptography';

import { environment } from '../../environments/environment';
import { UserI } from '../_models/user';

@Injectable({ providedIn: 'root' })
export class AuthenticationService {
    private currentUserSubject: BehaviorSubject<UserI>;
    public currentUser: Observable<UserI>;

    constructor(private http: HttpClient, private router: Router) {
        this.currentUserSubject = new BehaviorSubject<UserI>(JSON.parse(localStorage.getItem('currentStoreUser')));
        this.currentUser = this.currentUserSubject.asObservable();
    }

    public get currentUserValue(): any {
        return this.currentUserSubject.value;
    }

    login(username: string, password: string) {

        var criptography = new AesCriptography();
        var parametro1 = criptography.encrypt(username);
        var parametro2 = criptography.encrypt(password);
        return this.http.post<any>(`${environment.server}/users/login?user=${encodeURIComponent(parametro1)}&password=${encodeURIComponent(parametro2)}`, { parametro1, parametro2 })
        //return this.http.post<any>(`${environment.server}/Account/CreateToken`, { username, password })
            .pipe(map(user => {
                console.log('USETRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRR   ',user)
                // store user details and jwt token in local storage to keep user logged in between page refreshes
                if(user.detailUsers==null){
                    user.detailUsers={
                        address: "Anonimo",
                        photo: "Anonimo",
                        username: 'Anonimo',
                        fullName: 'Anonimo',
                        email: 'Anonimo',
                        telephone: 'Anonimo'
                    }                        
                }
                localStorage.setItem('currentStoreUser', JSON.stringify(user));
                this.currentUserSubject.next(user);
                return user;
            }));
    }

    logout() {
        // remove user from local storage to log user out
        localStorage.removeItem('currentStoreUser');
        localStorage.clear();
        this.currentUserSubject.next(null);
        this.router.navigate(['/login']);
    }

    loginSIC(username: string, password: string) {

        var criptography = new AesCriptography();
        var http_parametros = {
            user:criptography.encrypt(username),
            password:criptography.encrypt(password)
        };
        
        return this.http.post<any>(`${environment.serverCREA}/users/loginSIC`, http_parametros)
        //return this.http.post<any>(`${environment.server}/Account/CreateToken`, { username, password })
            .pipe(map(user => {
                console.log('USETRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRR   ',user)
                // store user details and jwt token in local storage to keep user logged in between page refreshes
                var userClone = Object.assign({},user);
                if(userClone.detailUsers==null){
                    userClone.detailUsers={
                        address: "Anonimo",
                        photo: "Anonimo",
                        username: 'Anonimo',
                        fullName: 'Anonimo',
                        email: 'Anonimo',
                        telephone: 'Anonimo'
                    }                    
                    localStorage.setItem('currentStoreUser', JSON.stringify(userClone));    
                }else{ //Suplantar usuario

                    if (userClone.detailUsers[0].username=="rvelastegui"){
                        //userClone.detailUsers[0]["address"]= "C de la Quebrada y Av. de la Independencia"
                        //userClone.detailUsers[0]["username"]= "jzamora";
                        //userClone.detailUsers[0]["fullName"]= "Juan Zamora";
                        //userClone.detailUsers[0]["username"]= "emosquera";
                        //userClone.detailUsers[0]["fullName"]= "Edgar Mosquera";
                        //userClone.detailUsers[0]["username"]= "jguzman";
                        //userClone.detailUsers[0]["fullName"]= "Jessica Guzman";
                        //userClone.detailUsers[0]["username"]= "pvintimilla";
                        //userClone.detailUsers[0]["fullName"]= "Patricio Vintimilla";
                        //userClone.detailUsers[0]["username"]= "drodriguez";
                        //userClone.detailUsers[0]["fullName"]= "Diego Rodriguez";
                        //userClone.detailUsers[0]["username"]= "mbarzallo";
                        //userClone.detailUsers[0]["fullName"]= "Patricio Barzallo";
                        //userClone.detailUsers[0]["username"]= "jmeza";
                        //userClone.detailUsers[0]["fullName"]= "Jhuliana Meza";
                        //user.detailUsers[0]["email"]= "asistente@.fin.ec";
                        //userClone.detailUsers[0]["idUsuario"]= "647";
                    }
                    localStorage.setItem('currentStoreUser', JSON.stringify(userClone));
                }
                //alert(JSON.stringify(userClone));
                this.currentUserSubject.next(userClone);
                return userClone;
            }));
    }

}