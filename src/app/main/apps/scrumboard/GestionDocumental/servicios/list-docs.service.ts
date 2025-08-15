import { Injectable } from '@angular/core';
import { catchError, delay, finalize, mergeMap, timeout } from 'rxjs/operators';

import { HttpClient, HttpErrorResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { AsyncSubject, Observable, ReplaySubject, throwError } from 'rxjs';
import { of } from 'rxjs';
import { environment } from 'src/environments/environment';

var httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',  
    }),
    search: new URLSearchParams()
  };

export interface SelectedFiles {
    name: string;
    file: any;
    base64?: string;
}

@Injectable({
    providedIn: 'root'
})
export class ListDocsService {

    entrada: string;
    currentUser: any;
    constructor(private http: HttpClient) {
        this.entrada = "";
    }

    listContracts(estado: string, tipo: number, lider: string, page: string, rows: string, filtros: string) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('estado', estado + '');
        params = params.append('tipo', tipo + '');
        params = params.append('lider', lider);
        params = params.append('page', page == null ? '0' : page);
        params = params.append('rows', rows == null ? '10000' : rows);
        params = params.append('filtros', filtros == null ? '' : filtros);

        return this.http.get<any>(`${environment.server}/contratos/getContratos`, { params: params })
            .pipe(mergeMap(data => {
                //console.log("LIST CONTRATOS");
                //console.log(JSON.stringify(data));
                if (data.responseCode != 'Ok') {
                    return throwError(data.responseMessage);
                }
                return of(data);


            }));
    }

    getProveedores(proveedor: string) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('prov_representante', proveedor);
        //console.log(proveedor);
        return this.http.get<any>(`${environment.server}/contratos/getProveedores`, { params: params })
            .pipe(mergeMap(data => {
                if (data.responseCode != 'Ok') {
                    return throwError(data.responseMessage);
                }
                return of(data);


            }));
    }

    getProcesos(user: string): Observable<any> {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('user', user);
        console.log('Obtiene Procesos', `${environment.serverGD}/getProcesses`);
        return this.http.get<any>(`${environment.serverGD}/getProcesses`, { params: params })
            .pipe(mergeMap(data => {
                //console.log(data);
                if (data.error != 'Ok') {
                    return throwError(data.responseMessage);
                }
                return of(data);


            }));
    }

    getProcesosUsuario(user: string): Observable<any> {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('user', user);
        //console.log('Obtiene Procesos', `${environment.serverGD}/getProcesosUsuario`);
        return this.http.get<any>(`${environment.serverGD}/getProcesosUsuario`, { params: params })
            .pipe(mergeMap(data => {
                //console.log(data);
                if (data.error != 'Ok') {
                    return throwError(data.responseMessage);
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




    getSubProcesos(user: string, id_proceso: string): Observable<any> {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('user', user);
        params = params.append('id_proceso', id_proceso);
        console.log('entraaaaaaaaaaaaaaaaaa', `${environment.serverGD}/getSubProcesses`);
        return this.http.get<any>(`${environment.serverGD}/getSubProcesses`, { params: params })
            .pipe(mergeMap(data => {
                //console.log(data);
                if (data.error != 'Ok') {
                    return throwError(data.responseMessage);
                }
                return of(data);


            }));
    }

    getAdminMenu(user: string) {
        let headers = new HttpHeaders();
        let params = new HttpParams();

        params = params.append('user', user);
        return this.http.get<any>(`${environment.serverGD}/getAdminMenu`, { params: params })
            .pipe(mergeMap(data => {
                //console.log("LIST PROCESOS");
                // console.log(JSON.stringify(data));
                if (data.error != 'Ok') {
                    return throwError(data.responseMessage);
                }
                return of(data);
            }));
    }


    getArchivosContrato(con_sol_id: string) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('con_sol_id', con_sol_id);
        //console.log(con_sol_id);
        return this.http.get<any>(`${environment.server}/contratos/getListaArchivos`, { params: params })
            .pipe(mergeMap(data => {
                //console.log("LIST ARCHIVOS");
                //console.log(JSON.stringify(data));
                if (data.responseCode != 'Ok') {
                    return throwError(data.responseMessage);
                }
                return of(data);


            }));
    }

    getObsevacionesSol(con_sol_id: string) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('con_sol_id', con_sol_id);
        console.log(con_sol_id);
        return this.http.get<any>(`${environment.server}/contratos/getObservaciones`, { params: params })
            .pipe(mergeMap(data => {
                //console.log("LIST ARCHIVOS");
                //console.log(JSON.stringify(data));
                if (data.responseCode != 'Ok') {
                    return throwError(data.responseMessage);
                }
                return of(data);


            }));
    }

    getOficinas(proceso: string) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('proceso', proceso);
        console.log(params);
        return this.http.get<any>(`${environment.serverGD}/getOficinasByProceso`, { params: params })
            .pipe(mergeMap(data => {
                console.log(data);
                //console.log(JSON.stringify(data));
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);


            }));
    }

    getAgenciasGdc() {
        return this.http.get<any>(`${environment.serverGD}/getAgenciasGdc`)
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    setEstado(data: any, estado: string, codigo: string) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('estado', estado);
        params = params.append('codigo', codigo);
        headers = headers.append('Content-Type', 'application/json');
        //console.log(params);
        return this.http.post<any>(`${environment.server}/contratos/setEstado`, data, { params, headers })
            .pipe(mergeMap(data => {
                if (data.code != '200') {
                    return throwError(data.message);
                }
                return of(data);


            }));
    }

    async uploadDocumentos(file) {
        let headers = new HttpHeaders();
        headers = headers.append('Accept', 'application/json');
        await new Promise(f => setTimeout(f, 500));
        return this.http.post<any>(`${environment.serverGD}/upload`, file, { headers })
            .pipe(mergeMap(msj => {
                //console.log(msj);
                if (msj.error != "Ok") {
                    console.log("MENSAJE: " + JSON.stringify(msj));
                    return throwError("Error al subir el archivo");
                }
                return of(msj);

            })).toPromise();
    }

    async saveUploadDocumentos(file) {
        let headers = new HttpHeaders();
        headers = headers.append('Accept', 'application/json');
        //await new Promise(f => setTimeout(f, 500));
        return await this.http.post<any>(`${environment.serverGD}/saveUploadFile`, file, { headers })
            .pipe(delay(500),
                  mergeMap(msj => {
                //console.log(msj);
                if (msj.error != "Ok") {
                    console.log("MENSAJE: " + JSON.stringify(msj));
                    return throwError("Error al subir el archivo");
                }
                return of(msj);

            })).toPromise();
    }

    async signDocumentos(file) {
        let headers = new HttpHeaders();
        headers = headers.append('Accept', 'application/json');
        return this.http.post<any>(`${environment.serverGD}/signDocument`, file, { headers })
            .pipe(mergeMap(msj => {
                //console.log(msj);
                if (msj.error != "Ok") {
                    console.log("MENSAJE: " + JSON.stringify(msj));
                    return throwError("Error al subir el archivo");
                }
                return of(msj);

            })).toPromise();
    }


    //---------*****************************************************


    saveTypeDoc(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        //console.log(params);
        return this.http.post<any>(`${environment.serverGD}/almacenarTipoDocumento`, data, { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);


            }));
    }

    editTypeDoc(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        //console.log(params);
        return this.http.post<any>(`${environment.serverGD}/editarTipoDocumento`, data, { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);


            }));
    }

    deleteTypeDoc(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        console.log(data);
        return this.http.post<any>(`${environment.serverGD}/eliminarTipoDocumento`, data, { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);


            }));
    }

    listTypeDoc(es_registro): Observable<any> {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('registro', encodeURIComponent(es_registro));
        //console.log(proveedor);
        return this.http.get<any>(`${environment.serverGD}/getTiposDocumento`, { params: params })
            .pipe(mergeMap(data => {
                //console.log(data);
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);


            }));
    }

    //*******************DOCUMENTOS ESPECIFICOS**************** */

    saveDocEsp(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        //console.log(params);
        return this.http.post<any>(`${environment.serverGD}/almacenarDocEspecificos`, data, { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);


            }));
    }

    editDocEsp(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        //console.log(params);
        return this.http.post<any>(`${environment.serverGD}/editarDocEspecificos`, data, { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);


            }));
    }

    deleteDocEsp(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        console.log(data);
        return this.http.post<any>(`${environment.serverGD}/eliminarDocEspecificos`, data, { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);


            }));
    }

    listDocEsp(): Observable<any> {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        //params =  params.append('prov_representante',proveedor);
        //console.log(proveedor);
        return this.http.get<any>(`${environment.serverGD}/getDocEspecificos`, { params: params })
            .pipe(mergeMap(data => {
                //console.log(data);
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);


            }));
    }

    //*******************PERMISOS**************** */

    savePermiso(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        //console.log(params);
        return this.http.post<any>(`${environment.serverGD}/almacenarPermisos`, data, { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);


            }));
    }

    editPermiso(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        //console.log(params);
        return this.http.post<any>(`${environment.serverGD}/editarPermisos`, data, { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);


            }));
    }

    deletePermiso(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        //console.log(data);
        return this.http.post<any>(`${environment.serverGD}/eliminarPermisos`, data, { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);


            }));
    }

    listPermisos(): Observable<any> {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        //params =  params.append('prov_representante',proveedor);
        //console.log(proveedor);
        return this.http.get<any>(`${environment.serverGD}/getPermisos`, { params: params })
            .pipe(mergeMap(data => {
                //console.log(data);
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    listAtributos() : Observable<any>  {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        //params =  params.append('prov_representante',proveedor);
        //console.log(proveedor);
        return this.http.get<any>(`${environment.serverGD}/getAtributos`, {params : params})
            .pipe(mergeMap(data => {
                   //console.log(data);
                if(data.error!='Ok'){
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
      }

      

      

    //*******************TEMAS**************** */

    saveTema(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        //console.log(params);
        return this.http.post<any>(`${environment.serverGD}/almacenarTema`, data, { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);


            }));
    }

    editTema(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        //console.log(params);
        return this.http.post<any>(`${environment.serverGD}/editarTema`, data, { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);


            }));
    }

    deleteTema(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        //console.log(data);
        return this.http.post<any>(`${environment.serverGD}/eliminarTema`, data, { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);


            }));
    }

    listTemas(): Observable<any> {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        //params =  params.append('nombre',proveedor);
        //console.log(proveedor);
        return this.http.get<any>(`${environment.serverGD}/getTemas`, { params: params })
            .pipe(mergeMap(data => {
                //console.log(data);
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);


            }));
    }

    searchTemas(nombre: string) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('nombre', encodeURIComponent(nombre));
        //console.log(proveedor);
        return this.http.get<any>(`${environment.serverGD}/getNumeroDocumento`, { params: params })
            .pipe(mergeMap(data => {
                //console.log(data);
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);


            }));
    }

    //*******************TEMAS**************** */

    saveProTipDocEsp(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        console.log(JSON.stringify(data));
        return this.http.post<any>(`${environment.serverGD}/almacenarProTipoDocEspe`, data, { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);


            }));
    }

    deleteProTipDocEsp(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        console.log(JSON.stringify(data));
        return this.http.post<any>(`${environment.serverGD}/eliminarProTipoDocEspe`, data, { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);


            }));
    }

    listProTipDocEsp(ID_PROCESO: string, ID_TIPODOCUMENTO: string, ID_DOC_ESPECIFICO: string) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('id_proceso', ID_PROCESO);
        params = params.append('id_tipodocumento', ID_TIPODOCUMENTO);
        params = params.append('id_doc_especifico', ID_DOC_ESPECIFICO);
        console.log(`${environment.serverGD}` + "/getProTipoDocEspe");
        return this.http.get<any>(`${environment.serverGD}/getProTipoDocEspe`, { params: params })
            .pipe(mergeMap(data => {
                console.log(data);
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);


            }));
    }

    //******************* ROLES **************** */

    listRoles() {
        let params = new HttpParams();
        return this.http.get<any>(`${environment.serverGD}/getRol`, { params: params })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    listRolesMenu(id_menu: any) {
        let params = new HttpParams();
        params = params.append('id_menu', id_menu);
        return this.http.get<any>(`${environment.serverGD}/getRolesMenu`, { params: params })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    saveRole(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        //console.log(params);
        return this.http.post<any>(`${environment.serverGD}/almacenarRol`, data, { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    editRole(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        //console.log(params);
        return this.http.post<any>(`${environment.serverGD}/editarRol`, data, { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    deleteRole(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        //console.log(data);
        return this.http.post<any>(`${environment.serverGD}/eliminarRol`, data, { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }


    //******************* USUARIOS **************** */

    listUsuarios() {
        let params = new HttpParams();
        return this.http.get<any>(`${environment.serverGD}/getUsuarioRol`, { params: params })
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
        return this.http.post<any>(`${environment.serverGD}/almacenarUsuarioRol`, data, { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    editUsuario(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        //console.log(params);
        return this.http.post<any>(`${environment.serverGD}/editarUsuarioRol`, data, { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    editRolesUsuario(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        //console.log(params);
        return this.http.post<any>(`${environment.serverGD}/editarRolesUsuario`, data, { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    editProcesosUsuario(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        //console.log(params);
        return this.http.post<any>(`${environment.serverGD}/editarProcesosUsuario`, data, { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    deleteUsuario(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        //console.log(data);
        return this.http.post<any>(`${environment.serverGD}/eliminarUsuarioRolCargo`, data, { headers })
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

    listMenuRol(id_rol: string, id_menu_padre: string) {
        let params = new HttpParams();
        params = params.append('id_rol', id_rol + '');
        params = params.append('id_menu_padre', id_menu_padre + '');
        return this.http.get<any>(`${environment.serverGD}/getMenuRol`, { params: params })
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

    getUsuarioResolutions(id_usuario: string) {
        let params = new HttpParams();
        params = params.append('usuario', id_usuario);
        return this.http.get<any>(`${environment.serverGD}/getUsuarioResoluciones`, { params: params });
    }

    //*******************DOCUMENTOS**************** */

    save(data: any, action: string) {
        //console.log(data);
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('action', action);
        headers = headers.append('Content-Type', 'application/json');
        return this.http.post<any>(`${environment.serverGD}/almacenarDocumento`, data, { params, headers })
            .pipe(mergeMap(resp => {

                if (resp.error != 'Ok') {
                    return throwError(resp.mensaje);
                }
                return of(resp);
            }));
    }

   

    async saveUploadDocs(data: any, action: string, files: File[]) {
        //console.log(data);
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('action', action);
        headers = headers.append('Content-Type', 'application/json');
        data["files"]= files;
        console.log("saveUploadData",data);
        await new Promise(f => setTimeout(f, 500));
        return this.http.post<any>(`${environment.serverGD}/saveUpload`, data, { params, headers })
            .pipe(mergeMap(resp => {
                if (resp.error != 'Ok') {
                    return throwError(resp.mensaje);
                }
                return of(resp);
            })).toPromise();
    }

    getDocumentByNumero(numero_documento: string, estado: string) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('numero_documento', numero_documento);
        params = params.append('estado', estado);
        return this.http.get<any>(`${environment.serverGD}/getDocByNum`, { params: params })
            .pipe(mergeMap(resp => {
                console.log(resp);
                if (resp.error != 'Ok') {
                    return throwError(resp.mensaje);
                }
                return of(resp);

            })).toPromise();
    }

    listUltimaVersionDocumentos(id_usuario: string, id_cargo: string) {
        console.log(id_usuario);
        console.log(id_cargo);
        let params = new HttpParams();
        params = params.append('id_usuario', id_usuario);
        params = params.append('id_cargo', id_cargo);
        return this.http.get<any>(`${environment.serverGD}/getDocumentos`, { params: params })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    getTotalUltVerDocCargos(id_usuario: string, id_cargo: string) {
        console.log(id_usuario);
        console.log(id_cargo);
        let params = new HttpParams();
        params = params.append('id_usuario', id_usuario);
        params = params.append('id_cargo', id_cargo);

        return this.http.get<any>(`${environment.serverGD}/getTotalDocumentosCargos`, { params: params })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    listUltimaVersionDocumentosCargos(id_usuario: string, id_cargo: string) {
        console.log(id_usuario);
        console.log(id_cargo);
        let params = new HttpParams();
        params = params.append('id_usuario', id_usuario);
        params = params.append('id_cargo', id_cargo);

        return this.http.get<any>(`${environment.serverGD}/getDocumentosCargos`, { params: params })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    listUltimaVersionDocumentosCargosPag(id_usuario: string, id_cargo: string, row_ini: string, row_fin: string) {
        console.log(id_usuario);
        console.log(id_cargo);
        let params = new HttpParams();
        params = params.append('id_usuario', id_usuario);
        params = params.append('id_cargo', id_cargo);
        params = params.append('row_ini', row_ini);
        params = params.append('row_fin', row_fin);

        return this.http.get<any>(`${environment.serverGD}/getDocumentosCargosPag`, { params: params })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    listUltimaVersionDocumentosJSON(id_usuario: string, id_cargo: string) {
        //console.log(id_usuario);
        //console.log(id_cargo);
        let params = new HttpParams();
        params = params.append('id_usuario', id_usuario);
        params = params.append('id_cargo', id_cargo);
        return this.http.get<any>(`${environment.serverGD}/getDocumentosJSON`,{ params: params })
            .pipe(timeout(360000), finalize(() => { console.log('finilize') }),mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    
    }

    listVersionesDocumento(id_documento: string, cargo: string) {
        let params = new HttpParams();
        params = params.append('id_documento', id_documento);
        params = params.append('cargo', cargo);
        return this.http.get<any>(`${environment.serverGD}/getVersionDocumento`, { params: params })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    listVersionesDocumentoCargos(id_documento: string, cargo: string) {
        let params = new HttpParams();
        params = params.append('id_documento', id_documento);
        params = params.append('cargo', cargo);
        return this.http.get<any>(`${environment.serverGD}/getVersionDocumentoCargos`, { params: params })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    listVersionesEstado(estado: string) {
        let params = new HttpParams();
        params = params.append('estado', estado);
        return this.http.get<any>(`${environment.serverGD}/getVersionesEstado`, { params: params })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    listDocumentosUsuario(usuario: string) {
        let params = new HttpParams();
        params = params.append('usuario', usuario);
        return this.http.get<any>(`${environment.serverGD}/getDocumentosUsuario`, { params: params })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    listDocumentosUsuarioJSON(usuario: string) {
        let params = new HttpParams();
        params = params.append('usuario', usuario);
        return this.http.get<any>(`${environment.serverGD}/getDocumentosUsuarioJSON`, { params: params })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    listResolucionesUsuario(usuario: string) {
        let params = new HttpParams();
        params = params.append('usuario', usuario);
        return this.http.get<any>(`${environment.serverGD}/getResolucionesUsuario`, { params: params })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    obtenerArchivo(path: string) {
        let params = new HttpParams();
        params = params.set('path', path);
        return this.http.get(`${environment.serverGD}/download`, { params: params, responseType: 'blob' }).toPromise();
    }

    descargarDocumento(path: string) {
        let params = new HttpParams();
        params = params.set('path', path);
        return this.http.get(`${environment.serverGD}/download`, { params: params, responseType: 'blob' });
    }

    editEstadoDocumento(data: any) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        headers = headers.append('Content-Type', 'application/json');
        return this.http.post<any>(`${environment.serverGD}/editarEstadoDoc`, data, { params, headers })
            .pipe(mergeMap(resp => {
                if (resp.error != 'Ok') {
                    return throwError(resp.mensaje);
                }
                return of(resp);
            }));
    }

    listAuditoriaDoc(id_documento: string) {
        let params = new HttpParams();
        params = params.append('id_documento', id_documento);
        return this.http.get<any>(`${environment.serverGD}/getAuditoriaDoc`, { params: params })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    //*******************PERMISOS DOCUMENTOS**************** */

    listUsuarioPermisos(id_usuario: string) {
        let params = new HttpParams();
        params = params.append('id_usuario', id_usuario);
        return this.http.get<any>(`${environment.serverGD}/getUsuarioPermisos`, { params: params })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    listPermisosCargo(id_cargo: string) {
        let params = new HttpParams();
        params = params.append('id_cargo', id_cargo);
        return this.http.get<any>(`${environment.serverGD}/getPermisosCargo`, { params: params })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    editPermisoCargo(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        //console.log(params);
        return this.http.post<any>(`${environment.serverGD}/editarPermisosCargo`, data, { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }


    //*******************VERSION**************** */

    saveVersion(data: any, action: string) {
        //console.log(data);
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('action', action);
        headers = headers.append('Content-Type', 'application/json');
        return this.http.post<any>(`${environment.serverGD}/almacenarVersion`, data, { params, headers })
            .pipe(mergeMap(resp => {

                if (resp.error != 'Ok') {
                    return throwError(resp.mensaje);
                }
                return of(resp);
            }));
    }

    async saveUploadVersion(data: any, action: string) {
        //console.log(data);
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('action', action);
        headers = headers.append('Accept', 'application/json');
        return await this.http.post<any>(`${environment.serverGD}/saveUploadVersion`, data, { params, headers })
            .pipe(delay(500),
                mergeMap(resp => {
                    if (resp.error != 'Ok') {
                        return throwError(resp.mensaje);
                    }
                    return of(resp);
            })).toPromise();
    }

    //*******************APROBACION**************** */

    aprobar(data: any) {
        //console.log(data);
        let headers = new HttpHeaders();
        let params = new HttpParams();
        headers = headers.append('Content-Type', 'application/json');
        return this.http.post<any>(`${environment.serverGD}/aprobacion`, data, { params, headers })
            .pipe(mergeMap(resp => {

                if (resp.error != 'Ok') {
                    return throwError(resp.mensaje);
                }
                return of(resp);
            }));
    }

    //*******************VARIOS**************** */
    getSecuencia(id_tipodocumento: string, id_proceso: string, tipo: string, anio: string) {
        let params = new HttpParams();
        params = params.append('id_tipodocumento', id_tipodocumento);
        params = params.append('id_proceso', id_proceso);
        params = params.append('tipo', tipo);
        params = params.append('anio', anio);
        return this.http.get<any>(`${environment.serverGD}/getSecuencia`, { params: params })
            .pipe(mergeMap(data => {
                console.log(data);
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            })).toPromise();
    }

    getSecuenciaNueva(PlatillaSecuencia: string, anio: string) {
        let params = new HttpParams();
        params = params.append('seq', PlatillaSecuencia.replace('?', ''));
        params = params.append('anio', anio);
        return this.http.get<any>(`${environment.serverGD}/getSecuenciaNueva`, { params: params })
            .pipe(mergeMap(data => {
                console.log(data);
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            })).toPromise();
    }


    //*******************REPORTES**************** */
    getReporteUsuariosRolesCargos() {
        return this.http.get<any>(`${environment.serverGD}/reporteUsuarioRolCargo`)
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }


    getReporteDocumentos(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        //console.log(params);
        return this.http.post<any>(`${environment.serverGD}/reporteDocumentos`, JSON.stringify(data), { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    getReporteDocumentosExcel(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        //console.log(params);
        return this.http.post<any>(`${environment.serverGD}/reporteDocumentosExcel`, data, { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    getReporteResoluciones(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        //console.log(params);
        return this.http.post<any>(`${environment.serverGD}/reporteResoluciones`, JSON.stringify(data), { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    getReporteResolucionesExcel(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        //console.log(params);
        return this.http.post<any>(`${environment.serverGD}/reporteResolucionesExcel`, data, { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    //*******************FLUJO****************** */
    getFlujoTipoDocumento(id_tipo_documento, tipo, username) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        headers = headers.append('Content-Type', 'application/json');

        return this.http.post<any>(`${environment.serverGD}/getFlujoTipoDocumento`, { id_tipo_documento: id_tipo_documento, tipo: tipo, username: username }, { params, headers })
            .pipe(mergeMap(resp => {

                if (resp.error != 'Ok') {
                    return throwError(resp.mensaje);
                }
                return of(resp);
            })).toPromise();
    }

    getFlujoEspecial(id_proceso,id_flujo_cab) {
        let url = `${environment.serverGD}/getFlujoEspecial`;
        return this.http.get<any>(url+ "?id_proceso=" + id_proceso + "&id_flujo_cab=" + id_flujo_cab, httpOptions);
    }

    //*******************DOCUMENTO SEGUIMIENTO****************** */
    getFlujoByNumDocumento(numDocumento) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('numDocumento', numDocumento);
        headers = headers.append('Content-Type', 'application/json');

        return this.http.get<any>(`${environment.serverGD}/getFlujoByNumDocumento`, { params: params })
            .pipe(mergeMap(resp => {
                //console.log("RESPUESTA: ",resp);
                if (resp.error != 'Ok') {
                    return throwError(resp.mensaje);
                }
                return of(resp);
            })).toPromise();
    }

    getFlujoIdDocumento(id_documento, tipo, username) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        headers = headers.append('Content-Type', 'application/json');

        return this.http.post<any>(`${environment.serverGD}/getFlujoIdDocumento`, { id_documento: id_documento, tipo: tipo, username: username }, { params, headers })
            .pipe(mergeMap(resp => {

                if (resp.error != 'Ok') {
                    return throwError(resp.mensaje);
                }
                return of(resp);
            })).toPromise();
    }

    //*******************USUARIOS****************** */
    getUserByUsername(username) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('username', encodeURIComponent(username));
        headers = headers.append('Content-Type', 'application/json');

        return this.http.get<any>(`${environment.serverGD}/getUsersByUsername`, { params: params })
            .pipe(mergeMap(resp => {
                if (resp.error != 'Ok') {
                    return throwError(resp.mensaje);
                }
                return of(resp);
            })).toPromise();
    }

    //*******************DOCUMENTO SEGUIMIENTO****************** */
    listarDocumentosSeguimiento(username) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('username', encodeURIComponent(username));
        headers = headers.append('Content-Type', 'application/json');

        return this.http.get<any>(`${environment.serverGD}/getDocumentosSeguimiento`, { params: params })
            .pipe(mergeMap(resp => {
                //console.log("RESPUESTA: ",resp);
                if (resp.error != 'Ok') {
                    return throwError(resp.mensaje);
                }
                return of(resp);
            })).toPromise();
    }

    usuarioCreacion(idDocumento) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('idDocumento', encodeURIComponent(idDocumento));
        headers = headers.append('Content-Type', 'application/json');

        return this.http.get<any>(`${environment.serverGD}/getUsuarioCreacion`, { params: params })
            .pipe(mergeMap(resp => {
                //console.log("RESPUESTA: ",resp);
                if (resp.error != 'Ok') {
                    return throwError(resp.mensaje);
                }
                return of(resp);
            })).toPromise();
    }

    cambiarEstadoSeguimiento(data) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        //params = params.append('username',encodeURIComponent(username));
        headers = headers.append('Content-Type', 'application/json');

        return this.http.post<any>(`${environment.serverGD}/cambiarEstadoSeguimiento`, data, { params: params })
            .pipe(mergeMap(resp => {
                if (resp.error != 'Ok') {
                    return throwError(resp.mensaje);
                }
                return of(resp);
            })).toPromise();
    }

    enviarRecordatorios(data) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        //params = params.append('username',encodeURIComponent(username));
        headers = headers.append('Content-Type', 'application/json');

        return this.http.post<any>(`${environment.serverGD}/enviarRecordatorios`, data, { params: params })
            .pipe(mergeMap(resp => {
                if (resp.error != 'Ok') {
                    return throwError(resp.mensaje);
                }
                return of(resp);
            })).toPromise();
    }

    getListFiles(num_documento, id_documento, id_version, tipo) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('num_documento', encodeURIComponent(num_documento));
        params = params.append('id_documento', encodeURIComponent(id_documento));
        params = params.append('id_version', encodeURIComponent(id_version));
        params = params.append('tipo', encodeURIComponent(tipo));

        console.log(params);
        headers = headers.append('Content-Type', 'application/json');

        return this.http.get<any>(`${environment.serverGD}/getArchivosDocumentos`, { params: params })
            .pipe(mergeMap(resp => {
                if (resp.error != 'Ok') {
                    return throwError(resp.mensaje);
                }
                return of(resp);
            })).toPromise();
    }

    getPermisosDocumentos(username) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('username', encodeURIComponent(username));
        console.log(params);
        headers = headers.append('Content-Type', 'application/json');

        return this.http.get<any>(`${environment.serverGD}/getPermisosDocumentos`, { params: params })
            .pipe(mergeMap(resp => {
                if (resp.error != 'Ok') {
                    return throwError(resp.mensaje);
                }
                return of(resp);
            })).toPromise();
    }

    /*  listDocEsp() : Observable<any>  {
          let headers = new HttpHeaders();
          let params = new HttpParams();
          //params =  params.append('prov_representante',proveedor);
          //console.log(proveedor);
          return this.http.get<any>(`${environment.serverGD}/getDocEspecificos`, {params : params})
              .pipe(mergeMap(data => {
                //console.log(data);
                  if(data.error!='Ok'){
                      return throwError(data.mensaje);
                  }
                  return of(data);
                 
        
              }));
        }    */
    /************************** ADMINISTRACION DE FLUJOS ****************************************/
    getFlujosCreados(activo: string): Observable<any> {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('activo', activo);
        //console.log(proveedor);
        return this.http.get<any>(`${environment.serverAdmGdc}/flujos/getFlujos`, { params })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    saveFlujo(data: any, action: string) {
        //console.log(data);
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('action', action);
        headers = headers.append('Content-Type', 'application/json');
        return this.http.post<any>(`${environment.serverAdmGdc}/flujos/grabaFlujo`, data, { params, headers })
            .pipe(mergeMap(resp => {

                if (resp.error != 'Ok') {
                    return throwError(resp.mensaje);
                }
                return of(resp);
            }));
    }

    deleteFlujo(data: any, action: string) {
        let headers = new HttpHeaders();
        //let params = new HttpParams();
        headers = headers.append('Content-Type', 'application/json');
        //params = params.append('action',action);
        console.log(data);
        return this.http.post<any>(`${environment.serverAdmGdc}/flujos/borraFlujo`, data)
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    listarFlujo(idFLujo) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('idFlujo', idFLujo);
        headers = headers.append('Content-Type', 'application/json');

        return this.http.get<any>(`${environment.serverAdmGdc}/flujos/getFlujo`, { params: params })
            .pipe(mergeMap(data => {
                console.log(data);
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    listarAnexos(idDocumento: string) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('idDocumento', idDocumento);
        headers = headers.append('Content-Type', 'application/json');

        return this.http.get<any>(`${environment.serverGD}/getAnexos`, { params: params })
            .pipe(mergeMap(data => {
                console.log(data);
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    saveUsuarioFlujo(data: any) {
        //console.log(data);
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        return this.http.post<any>(`${environment.serverAdmGdc}/flujos/grabaFlujoUsuario`, data, { headers })
            .pipe(mergeMap(resp => {

                if (resp.error != 'Ok') {
                    return throwError(resp.mensaje);
                }
                return of(resp);
            }));
    }

    getUsuariosProceso(idProceso: string) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        headers = headers.append('Content-Type', 'application/json');
        params = params.append('idProceso', idProceso);
        return this.http.get<any>(`${environment.serverAdmGdc}/flujos/getPersonasProceso`, { params, headers })
            .pipe(mergeMap(resp => {
                if (resp.error != 'Ok') {
                    return throwError(resp.mensaje);
                }
                return of(resp);
            }));
    }

    getPersonaProceso(user: string) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        headers = headers.append('Content-Type', 'application/json');
        params = params.append('idUsuario', user);
        return this.http.get<any>(`${environment.serverGD}/getPersonaProceso`, { params, headers })
            .pipe(mergeMap(resp => {
                if (resp.error != 'Ok') {
                    return throwError(resp.mensaje);
                }
                return of(resp);
            }));
    }

    delUsuariosProceso(idProceso: string) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        headers = headers.append('Content-Type', 'application/json');
        params = params.append('idProceso', idProceso);
        return this.http.get<any>(`${environment.serverAdmGdc}/flujos/delPersonasProceso`, { params, headers })
            .pipe(mergeMap(resp => {
                if (resp.error != 'Ok') {
                    return throwError(resp.mensaje);
                }
                return of(resp);
            }));
    }

    delFlujoUsuario(AutFlujo: any) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        return this.http.post<any>(`${environment.serverAdmGdc}/flujos/borraFlujoUsuario`, AutFlujo, {headers})
            .pipe(mergeMap(resp => {
                if (resp.error != 'Ok') {
                    return throwError(resp.mensaje);
                }
                return of(resp);
            }));
    }

    listDocAprobados(): Observable<any> {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        //console.log(proveedor);
        return this.http.get<any>(`${environment.serverAdmGdc}/flujos/getDocumentosAprobados`, { headers })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }


    /***********get de flujos para la creación de documentos**************/
    getFlujosParaDocumentos() {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        headers = headers.append('Content-Type', 'application/json');

        return this.http.get<any>(`${environment.serverAdmGdc}/flujos/getFlujosParaDocumentos`, { params, headers })
            .pipe(mergeMap(resp => {

                if (resp.error != 'Ok') {
                    return throwError(resp.mensaje);
                }
                return of(resp);
            })).toPromise();
    }

    getUsuariosFlujo(idCabecera: string) {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        params = params.append('idFlujoCabecera', idCabecera);
        headers = headers.append('Content-Type', 'application/json');

        return this.http.get<any>(`${environment.serverAdmGdc}/Flujos/getUsuariosFlujo`, { params: params })
            .pipe(mergeMap(resp => {
                if (resp.error != 'Ok') {
                    return throwError(resp.mensaje);
                }
                return of(resp);
            })).toPromise();
    }



    getUsuarioParam() {
        let headers = new HttpHeaders();
        let params = new HttpParams();
        headers = headers.append('Content-Type', 'application/json');

        return this.http.get<any>(`${environment.serverAdmGdc}/Usuarios/getUsuarios`, { params: params })
            .pipe(mergeMap(data => {
                console.log(data);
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

      listCargosByVersionDocumentos(documento:any, version:any, versionMenor:any, revision:any) {
        let params = new HttpParams();
        params = params.append('documento', documento);
        params = params.append('version', version);
        params = params.append('versionMenor', versionMenor);
        params = params.append('revision', revision);
        return this.http.get<any>(`${environment.serverGD}/getCargosByVersionDocumento`, { params: params })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }
    
    /**********************     modificación de documentos   *********************************************************/

    saveModificacionDocumento(usuario_actualiza: any, num_documento: any, asunto_documento : any,  id_documento:any, version:any, versionMenor:any, 
                            revision:any, fecha_documento: any, id_permiso:any, id_version:any, fecha_version:any, listaUsrAccesoEspecial: any,
                            listaAccesoCargoNivelAcceso: any) {
        let headers = new HttpHeaders(); 
        
        const data = {
            num_documento:num_documento,
            usuario_actualiza:usuario_actualiza,
            id_documento:id_documento,
            version: version,
            versionMenor: versionMenor,
            revision: revision,
            fecha_documento:fecha_documento,/*fecha_documento.toString("dd/MM/yyyy"),*/
            id_permiso: id_permiso,
            listaCargoSeleccionado : listaAccesoCargoNivelAcceso,
            listaUsr: listaUsrAccesoEspecial,
            id_version : id_version,
            fecha_version : fecha_version,
            asunto : asunto_documento
        };

        headers = headers.append('Content-Type', 'application/json');
        //console.log('id_documentosw'+id_documento,', versionsw: '+version);
        return this.http.post<any>(`${environment.serverGD}/actualizaVersionDocumento`, data)
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    listUsuarioEspecialByVersionDocumentos(version:any) {
        let params = new HttpParams();        
        params = params.append('version', version);        
        return this.http.get<any>(`${environment.serverGD}/getUsuarioEspecialByVersionDocumento`, { params: params })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }

    listCargosPermisos() {
        let params = new HttpParams();
        return this.http.get<any>(`${environment.serverGD}/getCargoPermiso`, { params: params })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
      }

    getConsultaNombreDocumento(nombre:any){
        let params = new HttpParams();        
        params = params.append('nombreDocumento', nombre);        
        return this.http.get<any>(`${environment.serverGD}/getComprobarNombreDocumento`, { params: params })
            .pipe(mergeMap(data => {
                if (data.error != 'Ok') {
                    return throwError(data.mensaje);
                }
                return of(data);
            }));
    }
}
