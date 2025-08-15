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
export class AdminSicService {

    entrada: string;
    currentUser: any;
    constructor(private http: HttpClient) {
        this.entrada = "";
    }

  //******************* CARGOS **************** */

  listCargos() {
    let params = new HttpParams();
    return this.http.get<any>(`${environment.serverGD}/getCargo`, { params: params })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  getSucursales(): Observable<any> {
    let params = new HttpParams();
    return this.http.get<any>(`${environment.serverGD}/getSucursales`, { params: params })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  getProcesosTotal(): Observable<any> {
    let headers = new HttpHeaders();
    let params = new HttpParams();
    //console.log('Obtiene Procesos', `${environment.serverGD}/getProcesosTotal`);
    return this.http.get<any>(`${environment.serverGD}/getProcesosTotal`, { params: params })
        .pipe(mergeMap(data => {
            //console.log(data);
            if (data.error != 'Ok') {
                return throwError(data.responseMessage);
            }
            return of(data);


        }));
  }

  listCargosData() {
    let params = new HttpParams();
    return this.http.get<any>(`${environment.serverGD}/getCargoData`, { params: params })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  listCargosMenu(id_menu: any) {
      let params = new HttpParams();
      params = params.append('id_menu', id_menu);
      return this.http.get<any>(`${environment.serverGD}/getCargosMenu`, { params: params })
          .pipe(mergeMap(data => {
              if (data.error != 'Ok') {
                  return throwError(data.mensaje);
              }
              return of(data);
          }));
  }

  listCargosTemp(id_usuario: any) {
      let params = new HttpParams();
      params = params.append('id_usuario', id_usuario);
      return this.http.get<any>(`${environment.serverGD}/getCargosTemp`, { params: params })
          .pipe(mergeMap(data => {
              if (data.error != 'Ok') {
                  return throwError(data.mensaje);
              }
              return of(data);
          }));
  }

  deleteCargo(data) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    //console.log(data);
    return this.http.post<any>(`${environment.serverGD}/eliminarCargo`, data, { headers })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  copyCargo(data) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    //console.log(params);
    return this.http.post<any>(`${environment.serverGD}/copyCargo`, data, { headers })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  editCargoAtributos(data) {
      let headers = new HttpHeaders();
      headers = headers.append('Content-Type', 'application/json');
      //console.log(params);
      return this.http.post<any>(`${environment.serverGD}/editarAtributosCargo`, data, { headers })
          .pipe(mergeMap(data => {
              if (data.error != 'Ok') {
                  return throwError(data.mensaje);
              }
              return of(data);
          }));
  }

  editCargo(data) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    //console.log(params);
    return this.http.post<any>(`${environment.serverGD}/editarCargo`, data, { headers })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  saveCargo(data) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    //console.log(params);
    return this.http.post<any>(`${environment.serverGD}/almacenarCargo`, data, { headers })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  editEstadoCargo(data) {
    let headers = new HttpHeaders();
    let params = new HttpParams();
    headers = headers.append('Content-Type', 'application/json');
    return this.http.post<any>(`${environment.serverGD}/editarEstadoCargo`, data, { params, headers })
        .pipe(mergeMap(resp => {
            if (resp.error != 'Ok') {
                return throwError(resp.mensaje);
            }
            return of(resp);
        }));
  }

  listUsuariosCargo() {
    let params = new HttpParams();
    return this.http.get<any>(`${environment.serverGD}/getUsuariosCargo`, { params: params })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  } 

  listUsuariosCargoActivados() {
    let params = new HttpParams();
    return this.http.get<any>(`${environment.serverGD}/getUsuariosCargoActivados`, { params: params })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  } 

  listUsuarioCargo(id_usuario: string) {
    let params = new HttpParams();
    params = params.append('id_usuario', id_usuario);
    return this.http.get<any>(`${environment.serverGD}/getUsuarioCargo`, { params: params })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

listUsuarioCargoTemporal(id_usuario: string) {
    let params = new HttpParams();
    params = params.append('id_usuario', id_usuario);
    return this.http.get<any>(`${environment.serverGD}/getUsuarioCargoTemporal`, { params: params })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
}



getReporteConsolidado(data) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    //console.log(params);
    return this.http.post<any>(`${environment.serverGD}/getReporteConsolidado`, data, { headers })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  getReporteConsolidadoAsig(data) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    let url = `${environment.serverGD}/getReporteConsolidadoAsig`;
    return this.http.post<any>(url, data, { headers }).pipe(
      catchError(this.handleError)
    );
  }

  getReporteConsolidadoAsigExcel(data) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json; charset=UTF-8');
    let url = `${environment.serverGD}/getReporteConsolidadoAsigExcel`;
    return this.http.post<any>(url, data, { headers }).pipe(
      catchError(this.handleError)
    );
  }

  getReporteIndividual(data) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json; charset=UTF-8');
    //console.log(params);
    return this.http.post<any>(`${environment.serverGD}/getReporteIndividual`, data, { headers })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  getReporteIndividualAsig(data) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json; charset=UTF-8');
    let url = `${environment.serverGD}/getReporteIndividualAsig`;
    return this.http.post<any>(url, data, { headers }).pipe(
      catchError(this.handleError)
    );
  }

  getReporteIndividualAsigExcel(data) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    let url = `${environment.serverGD}/getReporteIndividualAsigExcel`;
    return this.http.post<any>(url, data, { headers }).pipe(
      catchError(this.handleError)
    );
  }

  getSICUser(id_usuario){
    let url = `${environment.serverGD}/getUserById`;
        return this.http.get<any>(url+ "?id_usuario=" + id_usuario, httpOptions).pipe(
            catchError(this.handleError)
          );
    
  }

  getCargoSIC(id_cargo){
    let url = `${environment.serverGD}/getCargoById`;
        return this.http.get<any>(url+ "?id_cargo=" + id_cargo, httpOptions).pipe(
            catchError(this.handleError)
          );
    
  }

  getAtributoSIC(id_atributo){
    let url = `${environment.serverGD}/getAtributoById`;
        return this.http.get<any>(url+ "?id_atributo=" + id_atributo, httpOptions).pipe(
            catchError(this.handleError)
          );
    
  }

  getADUser(id_usuario){
    let url = `${environment.server}/users/search_user`;
    return this.http.get<any>(url+ "?usuario=" + id_usuario, httpOptions);
  }

  getReferencesAtributo(id_atributo){
    let url = `${environment.serverGD}/getReferencesAtribById`;
        return this.http.get<any>(url+ "?id_atributo=" + id_atributo, httpOptions).pipe(
            catchError(this.handleError)
          );
    
  }

  getReferencesCargo(id_cargo){
    let url = `${environment.serverGD}/getReferencesCargoById`;
        return this.http.get<any>(url+ "?id_cargo=" + id_cargo, httpOptions).pipe(
            catchError(this.handleError)
          );
    
  }

  editUsuario(data) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    //console.log(params);
    return this.http.post<any>(`${environment.serverGD}/editarUsuarioCargo`, data, { headers })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  saveUsuario(data) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    //console.log(params);
    return this.http.post<any>(`${environment.serverGD}/almacenarUsuarioCargo`, data, { headers })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  listUsuarioCargos(id_usuario: string) {
    let params = new HttpParams();
    params = params.append('id_usuario', id_usuario);
    return this.http.get<any>(`${environment.serverGD}/getUsuarioCargos`, { params: params })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }
  
  editUsuarioCargosTemp(data) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    //console.log(params);
    return this.http.post<any>(`${environment.serverGD}/editarUsuarioCargosTemp`, data, { headers })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  editEstadoUsuario(data) {
    let headers = new HttpHeaders();
    let params = new HttpParams();
    headers = headers.append('Content-Type', 'application/json');
    return this.http.post<any>(`${environment.serverGD}/editarEstadoUsuario`, data, { params, headers })
        .pipe(mergeMap(resp => {
            if (resp.error != 'Ok') {
                return throwError(resp.mensaje);
            }
            return of(resp);
        }));
  }

  caducarUsuario(data) {
    let headers = new HttpHeaders();
    let params = new HttpParams();
    headers = headers.append('Content-Type', 'application/json');
    return this.http.post<any>(`${environment.serverGD}/caducarUsuarioCargo`, data, { params, headers })
        .pipe(mergeMap(resp => {
            if (resp.error != 'Ok') {
                return throwError(resp.mensaje);
            }
            return of(resp);
        }));
  }

  //******************* ROLES **************** */

  listTipoAtributos() {
    let params = new HttpParams();
    return this.http.get<any>(`${environment.serverGD}/getTipoAtributo`, { params: params })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  listAtributos() {
    let params = new HttpParams();
    return this.http.get<any>(`${environment.serverGD}/getAtributo`, { params: params })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  deleteAtributo(data) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    //console.log(data);
    return this.http.post<any>(`${environment.serverGD}/eliminarAtributo`, data, { headers })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  listMenus() : Observable<any>  {
    let headers = new HttpHeaders();
    let params = new HttpParams();
    //params =  params.append('prov_representante',proveedor);
    //console.log(proveedor);
    return this.http.get<any>(`${environment.serverGD}/getMenus`, {params : params})
        .pipe(mergeMap(data => {
               //console.log(data);
            if(data.error!='Ok'){
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  listMenu(id_menu_padre: string) {
    let params = new HttpParams();
    params = params.append('id_menu_padre', id_menu_padre + '');
    return this.http.get<any>(`${environment.serverGD}/getMenu`, { params: params })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  listMenuAtributo(id_atributo: string, id_menu_padre: string) {
    let params = new HttpParams();
    params = params.append('id_atributo', id_atributo + '');
    params = params.append('id_menu_padre', id_menu_padre + '');
    return this.http.get<any>(`${environment.serverGD}/getMenuAtributo`, { params: params })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  listSubMenuAtributo(id_rol: string) {
    let params = new HttpParams();
    params = params.append('id_rol', id_rol + '');
    return this.http.get<any>(`${environment.serverGD}/getSubMenuAtributo`, { params: params })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  editAtributo(data) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    //console.log(params);
    return this.http.post<any>(`${environment.serverGD}/editarAtributo`, data, { headers })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  saveAtributo(data) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    //console.log(params);
    return this.http.post<any>(`${environment.serverGD}/almacenarAtributo`, data, { headers })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  editMenuRol(data) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    //console.log(params);
    return this.http.post<any>(`${environment.serverGD}/editarRolMenu`, data, { headers })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  //******************* MENU **************** */
  getMenuPrincipal(): Observable<any> {
    let url = `${environment.serverGD}/getMenuPrincipal`;
    return this.http.get<any>(url, httpOptions).pipe(
        catchError(this.handleError)
    );
  }

  getMenuSecundario(id_menu_padre): Observable<any> {
      let url = `${environment.serverGD}/getMenuSecundario`;
      return this.http.get<any>(url + "?id_menu_padre=" + id_menu_padre, httpOptions).pipe(
          catchError(this.handleError)
      );
  }

  listAtributosByType(clase) {
    let params = new HttpParams();
    params = params.append('clase', clase);
    return this.http.get<any>(`${environment.serverGD}/getAtributosByClase`, { params: params })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  listAtributosCargo(id_cargo: string) {
    let params = new HttpParams();
    params = params.append('id_cargo', id_cargo);
    return this.http.get<any>(`${environment.serverGD}/getAtributosCargo`, { params: params })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  listAtributosCargoMenu(id_menu: string) {
    let params = new HttpParams();
    params = params.append('id_menu', id_menu);
    return this.http.get<any>(`${environment.serverGD}/getAtributosCargoMenu`, { params: params })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  listAtributosUsuariosMenu(id_menu: string) {
    let params = new HttpParams();
    params = params.append('id_menu', id_menu);
        return this.http.get<any>(`${environment.serverGD}/getAtributosUsuariosMenu`, { params: params })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  editMenu(data){
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    //console.log(params);
    return this.http.post<any>(`${environment.serverGD}/editarMenu`, data, { headers })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  saveMenu(data) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    //console.log(params);
    return this.http.post<any>(`${environment.serverGD}/almacenarMenu`, data, { headers })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  editMenuCargos(data) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    //console.log(params);
    return this.http.post<any>(`${environment.serverGD}/editarMenuCargo`, data, { headers })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  editMenuCargoAtributos(data) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    //console.log(params);
    return this.http.post<any>(`${environment.serverGD}/editarMenuCargoAtributos`, data, { headers })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  editMenuUsuarioAtributos(data) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    //console.log(params);
    return this.http.post<any>(`${environment.serverGD}/editarMenuUsuarioAtributos`, data, { headers })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  listUsuariosAtributos() {
    let params = new HttpParams();
    return this.http.get<any>(`${environment.serverGD}/getUsuariosAtributos`, { params: params })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  listAtributosUsuario(id_usuario: any) {
    let params = new HttpParams();
    params = params.append('id_usuario', id_usuario);
    return this.http.get<any>(`${environment.serverGD}/getAtributosUsuario`, { params: params })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  editUsuarioAtributos(data) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    //console.log(params);
    return this.http.post<any>(`${environment.serverGD}/editarAtributosUsuario`, data, { headers })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  copyUsuario(data) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    //console.log(params);
    return this.http.post<any>(`${environment.serverGD}/copyUsuario`, data, { headers })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  copyAtrib(data) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    //console.log(params);
    return this.http.post<any>(`${environment.serverGD}/copyAtrib`, data, { headers })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  listOpcionesMenu(id_cargo) : Observable<any>  {
    let headers = new HttpHeaders();
    let params = new HttpParams();
    params =  params.append('id_cargo',id_cargo);
    //console.log(proveedor);
    return this.http.get<any>(`${environment.serverGD}/getOpcionesMenuCargo`, {params : params})
        .pipe(mergeMap(data => {
               //console.log(data);
            if(data.error!='Ok'){
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  listOpcionesMenuUsuario(id_usuario) : Observable<any>  {
    let headers = new HttpHeaders();
    let params = new HttpParams();
    params =  params.append('id_usuario',id_usuario);
    //console.log(proveedor);
    return this.http.get<any>(`${environment.serverGD}/getOpcionesMenuUsuario`, {params : params})
        .pipe(mergeMap(data => {
               //console.log(data);
            if(data.error!='Ok'){
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  listAtributosUsuarioMenu(id_menu: string, id_usuario: string) {
    let params = new HttpParams();
    params = params.append('id_menu', id_menu);
    params = params.append('id_usuario', id_usuario);
    return this.http.get<any>(`${environment.serverGD}/getAtributosUsuarioMenu`, { params: params })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  editUsuarioAtributosMenu(data) {
    let headers = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    //console.log(params);
    return this.http.post<any>(`${environment.serverGD}/editarAtributosUsuarioMenu`, data, { headers })
        .pipe(mergeMap(data => {
            if (data.error != 'Ok') {
                return throwError(data.mensaje);
            }
            return of(data);
        }));
  }

  /**************************************************************************************** */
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
