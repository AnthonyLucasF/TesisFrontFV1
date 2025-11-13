import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class PresentacionesService {

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

  fun_listarPresentaciones() {
    let miUrl = this.servG.URLAPI + 'presentacion';
    return this.http.get<any>(miUrl);
  }

  fun_PresentacionesxId(id: any) {
    let miUrl = this.servG.URLAPI + 'presentacion/' + id;
    return this.http.get<any>(miUrl);
  }

  GrabarPresentacion(objPresentacion: any) {
    let url = "";
    if (objPresentacion.presentacion_id > 0) {
      //editar
      url = this.servG.URLAPI + "presentacion/" + objPresentacion.presentacion_id;
      return this.http.put<any>(url, objPresentacion);
    } else {
      //insert
      url = this.servG.URLAPI + "presentacion";
      return this.http.post<any>(url, objPresentacion);
    }

  }

  Presentacion_Borrar(id: number) {
    /* Base de Datos */
    let url = this.servG.URLAPI + "presentacion/" + id;
    return this.http.delete<any>(url);
  }
}
