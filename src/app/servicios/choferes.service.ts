import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class ChoferesService {

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

  fun_listarChoferes() {
    let miUrl = this.servG.URLAPI + 'chofer';
    return this.http.get<any>(miUrl);
  }

  fun_ChoferesxId(id: any) {
    let miUrl = this.servG.URLAPI + 'chofer/' + id;
    return this.http.get<any>(miUrl);
  }

  GrabarChofer(objChofer: any) {
    let url = "";
    if (objChofer.chofer_id > 0) {
      //editar
      url = this.servG.URLAPI + "chofer/" + objChofer.chofer_id;
      return this.http.put<any>(url, objChofer);
    } else {
      //insert
      url = this.servG.URLAPI + "chofer";
      return this.http.post<any>(url, objChofer);
    }

  }

  Chofer_Borrar(id: number) {
    /* Base de Datos */
    let url = this.servG.URLAPI + "chofer/" + id;
    return this.http.delete<any>(url);
  }

}
