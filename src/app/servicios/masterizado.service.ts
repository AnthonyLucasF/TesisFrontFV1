import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class MasterizadoService {

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

  fun_listarMasterizado() {
    let miUrl = this.servG.URLAPI + 'masterizado';
    return this.http.get<any>(miUrl);
  }

  fun_MasterizadoxId(id: any) {
    let miUrl = this.servG.URLAPI + 'masterizado/' + id;
    return this.http.get<any>(miUrl);
  }

  GrabarMasterizado(objMasterizado: any) {
    let url = "";
    if (objMasterizado.masterizado_id  > 0) {
      //editar
      url = this.servG.URLAPI + "masterizado/" + objMasterizado.masterizado_id ;
      return this.http.put<any>(url, objMasterizado);
    } else {
      //insert
      url = this.servG.URLAPI + "masterizado";
      return this.http.post<any>(url, objMasterizado);
    }

  }

  Masterizado_Borrar(id: number) {
    /* Base de Datos */
    let url = this.servG.URLAPI + "clasificacion/" + id;
    return this.http.delete<any>(url);
  }
}
