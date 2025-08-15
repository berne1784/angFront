import { Injectable } from '@angular/core';
import { mergeMap } from 'rxjs/operators';
import { environment } from '../../../../../../../environments/environment';
import { HttpClient,HttpHeaders,HttpParams  } from '@angular/common/http';
import { throwError } from 'rxjs';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ListAdendumsService {

  entrada: string;
  currentUser:any;
  constructor(private http: HttpClient) { 
    this.entrada = "";
  }

  save(data : any, action : string) {
    //console.log(data);
    let headers = new HttpHeaders();
    let params = new HttpParams();
    params = params.append('action',action);
    headers = headers.append('Content-Type','application/json');
    return this.http.post<any>(`${environment.server}/contratos/saveContrato`, data, {params , headers})
        .pipe(mergeMap(user => {
          //console.log("CONTRATO GUARDADO");
          console.log(JSON.stringify(user));
            if(user.responseCode!='Ok'){
                return throwError(user.responseMessage);
            }
            return of(user);          
        }));
  }

  listContracts(estado : string, tipo : number, lider : string) {
    let headers = new HttpHeaders();
    let params = new HttpParams();
    params = params.append('estado',estado+'');
    params = params.append('tipo',tipo+'');
    params = params.append('lider',lider);
    params = params.append('page','0');
    params = params.append('rows','10000');
    params = params.append('filtros','');

    return this.http.get<any>(`${environment.server}/contratos/getContratos`, {params : params})
        .pipe(mergeMap(data => {
          //console.log("LIST CONTRATOS");
          //console.log(JSON.stringify(data));
            if(data.responseCode!='Ok'){
                return throwError(data.responseMessage);
            }
            return of(data);
           

        }));
  }

  listAdendums(estado : string, tipo : number, lider : string, page : string, rows : string, filtros : string) {
    console.log("GET ADENDUMS");
    let headers = new HttpHeaders();
    let params = new HttpParams();
    params = params.append('estado',estado+'');
    params = params.append('tipo',tipo+'');
    params = params.append('lider',lider);
    params = params.append('page',page==null ? '0' : page);
    params = params.append('rows',rows==null ? '10000' : rows);
    params = params.append('filtros',filtros==null ? '' : filtros);
    return this.http.get<any>(`${environment.server}/contratos/getAdendums`, {params : params})
        .pipe(mergeMap(data => {
          //console.log("LIST CONTRATOS");
          //console.log(JSON.stringify(data));
            if(data.responseCode!='Ok'){
                return throwError(data.responseMessage);
            }
            return of(data);
           

        }));
  }

  listFiniquitos(estado : string, tipo : number, lider : string, page : string, rows : string, filtros : string) {
    console.log("GET FINIQUITOS");
    let headers = new HttpHeaders();
    let params = new HttpParams();
    params = params.append('estado',estado+'');
    params = params.append('tipo',tipo+'');
    params = params.append('lider',lider);
    params = params.append('page',page==null ? '0' : page);
    params = params.append('rows',rows==null ? '10000' : rows);
    params = params.append('filtros',filtros==null ? '' : filtros);
    return this.http.get<any>(`${environment.server}/contratos/getFiniquitos`, {params : params})
        .pipe(mergeMap(data => {
          //console.log("LIST CONTRATOS");
          //console.log(JSON.stringify(data));
            if(data.responseCode!='Ok'){
                return throwError(data.responseMessage);
            }
            return of(data);
           

        }));
  }

  getProveedores(proveedor : string) {
    let headers = new HttpHeaders();
    let params = new HttpParams();
    params =  params.append('prov_representante',proveedor);
    //console.log(proveedor);
    return this.http.get<any>(`${environment.server}/contratos/getProveedores`, {params : params})
        .pipe(mergeMap(data => {
          //console.log("LIST PROVEEDORES");
          //console.log(JSON.stringify(data));
            if(data.responseCode!='Ok'){
                return throwError(data.responseMessage);
            }
            return of(data);
           

        }));
  }

  getProcesos(proceso : string) {
    let headers = new HttpHeaders();
    let params = new HttpParams();
    params = params.append('nombreProceso',proceso);
    //console.log(proceso);
    return this.http.get<any>(`${environment.server}/contratos/getProcesos`, {params : params})
        .pipe(mergeMap(data => {
          //console.log("LIST PROCESOS");
          //console.log(JSON.stringify(data));
            if(data.responseCode!='Ok'){
                return throwError(data.responseMessage);
            }
            return of(data);
           

        }));
  }

  getArchivosContrato(con_sol_id : string) {
    let headers = new HttpHeaders();
    let params = new HttpParams();
    params = params.append('con_sol_id',con_sol_id);
    console.log(con_sol_id);
    return this.http.get<any>(`${environment.server}/contratos/getListaArchivos`, {params : params})
        .pipe(mergeMap(data => {
          //console.log("LIST ARCHIVOS");
          //console.log(JSON.stringify(data));
            if(data.responseCode!='Ok'){
                return throwError(data.responseMessage);
            }
            return of(data);
           

        }));
  }

  getObsevacionesSol(con_sol_id : string) {
    let headers = new HttpHeaders();
    let params = new HttpParams();
    params = params.append('con_sol_id',con_sol_id);
    console.log(con_sol_id);
    return this.http.get<any>(`${environment.server}/contratos/getObservaciones`, {params : params})
        .pipe(mergeMap(data => {
          //console.log("LIST ARCHIVOS");
          //console.log(JSON.stringify(data));
            if(data.responseCode!='Ok'){
                return throwError(data.responseMessage);
            }
            return of(data);
           

        }));
  }

  getResponsables(proceso : string) {
    let headers = new HttpHeaders();
    let params = new HttpParams();
    params = params.append('nombreProceso',proceso);
    //console.log(params);
    return this.http.get<any>(`${environment.server}/contratos/getResponsables`, {params : params})
        .pipe(mergeMap(data => {
          //console.log("LIST RESPONSABLES");
          //console.log(JSON.stringify(data));
            if(data.responseCode!='Ok'){
                return throwError(data.responseMessage);
            }
            return of(data);
           

        }));
  }

  verifyContract(con_sol_id : string, tipo : string) {
    let headers = new HttpHeaders();
    let params = new HttpParams();
    params = params.append('CON_SOL_ID',con_sol_id);
    params = params.append('TIPO',tipo);
    //console.log(params);
    return this.http.get<any>(`${environment.server}/contratos/verify`, {params : params})
        .pipe(mergeMap(data => {
          //console.log("LIST RESPONSABLES");
          //console.log(JSON.stringify(data));
            if(data.code!='200'){
                return throwError(data.message);
            }
            return of(data);
        }));
  }

  setEstado(data : any, estado : string, codigo : string) {
    let headers = new HttpHeaders();
    let params = new HttpParams();
    params = params.append('estado',estado);
    params = params.append('codigo',codigo);
    headers = headers.append('Content-Type','application/json');
    //console.log(params);
    return this.http.post<any>(`${environment.server}/contratos/setEstado`,data, {params,headers})
        .pipe(mergeMap(data => {
            if(data.code!='200'){
                return throwError(data.message);
            }
            return of(data);
           

        }));
  }

  uploadDocumentos(file) {
    let headers = new HttpHeaders();
    headers = headers.append('Accept', 'application/json');
    return this.http.post<any>(`${environment.server}/contratos/upload`,file,{headers})
        .pipe(mergeMap(msj => {
            if(msj.code!="200"){
                console.log("MENSAJE: "+JSON.stringify(msj));
                return throwError("Error al subir el archivo");
            }
            return of(msj);
           

        }));
  }

  descargarArchivo(path : string){
    let headers = new HttpHeaders();
    let params = new HttpParams();
    params = params.set('con_arc_id', path);
    //headers = headers.set('Accept', 'application/pdf');
    return this.http.get(`${environment.server}/contratos/getFile`,{params: params, responseType: 'blob'}); 
  }
}
