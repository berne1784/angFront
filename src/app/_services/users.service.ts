import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { UserI } from '../_models/user';
import { BehaviorSubject } from 'rxjs';
import { environment } from "../../environments/environment";

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  AUTH_SERVER: string = environment.server;
  url_path = '/api/User';
  public usersSubject$ = new BehaviorSubject<UserI[]>([]);

  formData: UserI;

  constructor( private httpClient: HttpClient ) {
    this.refreshList();
   }

  PostUsers(formData: UserI){
    return this.httpClient.post(this.AUTH_SERVER + this.url_path, formData);
  }

 refreshList(){
    this.httpClient.get(this.AUTH_SERVER + this.url_path)
    .subscribe((data:UserI[]) => {
      this.usersSubject$.next(data);
    });
  }

  putUsers(formData: UserI){
    return this.httpClient.put(this.AUTH_SERVER + this.url_path+ '/'+formData.Id, formData);
  }

  deleteUsers(id: number){
    return this.httpClient.delete(this.AUTH_SERVER + this.url_path+"/"+id);
  }
}
