import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class DefectosService {

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

  fun_listarDefectos() {
    let miUrl = this.servG.URLAPI + 'defectos';
    return this.http.get<any>(miUrl);
  }

  fun_DefectosxId(id: any) {
    let miUrl = this.servG.URLAPI + 'defectos/' + id;
    return this.http.get<any>(miUrl);
  }

  fun_DefectosPorLote(loteId: number) {
    let url = this.servG.URLAPI + "defectos?lote_id=" + loteId; // Asumir backend endpoint filtro lote
    return this.http.get<any>(url);
  }

  GrabarDefectos(objDefectos: any) {
    let url = "";
    if (objDefectos.defectos_id > 0) {
      //editar
      url = this.servG.URLAPI + "defectos/" + objDefectos.defectos_id;
      return this.http.put<any>(url, objDefectos);
    } else {
      //insert
      url = this.servG.URLAPI + "defectos";
      return this.http.post<any>(url, objDefectos);
    }

  }

  Defectos_Borrar(id: number) {
    /* Base de Datos */
    let url = this.servG.URLAPI + "defectos/" + id;
    return this.http.delete<any>(url);
  }

}
