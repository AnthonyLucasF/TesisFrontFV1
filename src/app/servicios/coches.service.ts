import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class CochesService {

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

  fun_listarCoches() {
    let miUrl = this.servG.URLAPI + 'coche';
    return this.http.get<any>(miUrl);
  }

  fun_CochesxId(id: any) {
    let miUrl = this.servG.URLAPI + 'coche/' + id;
    return this.http.get<any>(miUrl);
  }

  GrabarCoche(objCoche: any) {
    let url = "";
    if (objCoche.coche_id > 0) {
      //editar
      url = this.servG.URLAPI + "objCoche/" + objCoche.coche_id;
      return this.http.put<any>(url, objCoche);
    } else {
      //insert
      url = this.servG.URLAPI + "coche";
      return this.http.post<any>(url, objCoche);
    }

  }

  Coche_Borrar(id: number) {
    /* Base de Datos */
    let url = this.servG.URLAPI + "coche/" + id;
    return this.http.delete<any>(url);
  }

}
