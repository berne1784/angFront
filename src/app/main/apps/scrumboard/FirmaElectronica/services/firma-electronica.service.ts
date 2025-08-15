import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { mergeMap } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { ValidationErrors, AbstractControl } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class FirmaElectronicaService {

  constructor(private http: HttpClient) { }

  async cargarFirma(file) {
    let headers = new HttpHeaders();
    console.log(file);
    
    headers = headers.append('Accept', 'application/json');
    return this.http.post<any>(`${environment.serverGD}/cargarFirmaElectronica`,file,{headers})
        .pipe(mergeMap(msj => {
            if(msj.error!="Ok"){
                console.log("MENSAJE: ", msj);
                return throwError(msj.mensaje);
            }
            return of(msj);
        })).toPromise();
  }

  camposIguales(campo1: string, campo2: string) {
    return (formGroup: AbstractControl): ValidationErrors | null => {
      const pass1 = formGroup.get(campo1)?.value;
      const pass2 = formGroup.get(campo2)?.value;

      if (pass1 !== pass2) {
        formGroup.get(campo2)?.setErrors({ noIguales: true });
        return { noIguales: true };
      }

      formGroup.get(campo2)?.setErrors(null);
      return null;
    };
  }
}
