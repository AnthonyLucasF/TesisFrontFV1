import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class ClasificacionService {

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

  fun_listarClasificacion() {
    let miUrl = this.servG.URLAPI + 'clasificacion';
    return this.http.get<any>(miUrl);
  }

  fun_ClasificacionxId(id: any) {
    let miUrl = this.servG.URLAPI + 'clasificacion/' + id;
    return this.http.get<any>(miUrl);
  }

  GrabarClasificacion(objClasificacion: any) {
    let url = "";
    if (objClasificacion.clasificacion_id > 0) {
      url = this.servG.URLAPI + "clasificacion/" + objClasificacion.clasificacion_id;
      return this.http.put<any>(url, objClasificacion);
    } else {
      url = this.servG.URLAPI + "clasificacion";
      return this.http.post<any>(url, objClasificacion);
    }
  }

  Clasificacion_Borrar(id: number) {
    let url = this.servG.URLAPI + "clasificacion/" + id;
    return this.http.delete<any>(url);
  }
}