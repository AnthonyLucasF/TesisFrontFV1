// src/app/servicios/ingresotunel.service.ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class IngresotunelService {

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

  fun_listarIngresos() {
    let miUrl = this.servG.URLAPI + 'ingresotunel';
    return this.http.get<any>(miUrl);
  }

  fun_listarPorLote(lote_id: number) {
    let miUrl = this.servG.URLAPI + 'ingresotunel/porlote/' + lote_id;
    return this.http.get<any>(miUrl);
  }

  fun_getRendimientoLote(lote_id: number) {
    let miUrl = this.servG.URLAPI + 'ingresotunel/rendimiento/' + lote_id;
    return this.http.get<any>(miUrl);
  }

  fun_IngresoTunelxId(id: any) {
    let miUrl = this.servG.URLAPI + 'ingresotunel/' + id;
    return this.http.get<any>(miUrl);
  }

  GrabarIngresoTunel(objIngreso: any) {
    let url = "";
    if (objIngreso.ingresotunel_id > 0) {
      url = this.servG.URLAPI + "ingresotunel/" + objIngreso.ingresotunel_id;
      return this.http.put<any>(url, objIngreso);
    } else {
      url = this.servG.URLAPI + "ingresotunel";
      return this.http.post<any>(url, objIngreso);
    }
  }

  IngresoTunel_Borrar(id: number) {
    let url = this.servG.URLAPI + "ingresotunel/" + id;
    return this.http.delete<any>(url);
  }
}