import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class ControlCalidadService {

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

  fun_listarControlCalidad() {
    let miUrl = this.servG.URLAPI + 'control_calidad';
    return this.http.get<any>(miUrl);
  }

  fun_ControlCalidadxId(id: any) {
    let miUrl = this.servG.URLAPI + 'control_calidad/' + id;
    return this.http.get<any>(miUrl);
  }

  fun_ControlCalidadPorLote(loteId: number) {
    let url = this.servG.URLAPI + "controlcalidad?lote_id=" + loteId; // Asumir endpoint
    return this.http.get<any>(url);
  }

  GrabarControlCalidad(objControlCalidad: any) {
    let url = "";
    if (objControlCalidad.c_calidad_id  > 0) {
      //editar
      url = this.servG.URLAPI + "control_calidad/" + objControlCalidad.c_calidad_id ;
      return this.http.put<any>(url, objControlCalidad);
    } else {
      //insert
      url = this.servG.URLAPI + "control_calidad";
      return this.http.post<any>(url, objControlCalidad);
    }

  }

  ControlCalidad_Borrar(id: number) {
    /* Base de Datos */
    let url = this.servG.URLAPI + "control_calidad/" + id;
    return this.http.delete<any>(url);
  }

}
