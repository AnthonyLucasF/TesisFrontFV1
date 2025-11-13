import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class GruposService {

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

  fun_listarGrupos() {
    let miUrl = this.servG.URLAPI + 'grupo';
    return this.http.get<any>(miUrl);
  }

  fun_GruposxId(id: any) {
    let miUrl = this.servG.URLAPI + 'grupo/' + id;
    return this.http.get<any>(miUrl);
  }

  GrabarGrupo(objGrupo: any) {
    let url = "";
    if (objGrupo.grupo_id > 0) {
      //editar
      url = this.servG.URLAPI + "grupo/" + objGrupo.grupo_id;
      return this.http.put<any>(url, objGrupo);
    } else {
      //insert
      url = this.servG.URLAPI + "grupo";
      return this.http.post<any>(url, objGrupo);
    }

  }

  Grupo_Borrar(id: number) {
    /* Base de Datos */
    let url = this.servG.URLAPI + "grupo/" + id;
    return this.http.delete<any>(url);
  }
}
