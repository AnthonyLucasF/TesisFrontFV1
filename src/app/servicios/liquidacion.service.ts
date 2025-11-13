import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class LiquidacionService {

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

  fun_listarLiquidacion() {
    let miUrl = this.servG.URLAPI + 'liquidacion';
    return this.http.get<any>(miUrl);
  }

  fun_LiquidacionxId(id: any) {
    let miUrl = this.servG.URLAPI + 'liquidacion/' + id;
    return this.http.get<any>(miUrl);
  }

  postLiquidacion(objLiquidacion: any) {
    let url = this.servG.URLAPI + "liquidacion";
    return this.http.post<any>(url, objLiquidacion);
  }

  GrabarLiquidacion(objLiquidacion: any) {
    let url = "";
    if (objLiquidacion.liquidacion_id > 0) {
      url = this.servG.URLAPI + "liquidacion/" + objLiquidacion.liquidacion_id;
      return this.http.put<any>(url, objLiquidacion);
    } else {
      url = this.servG.URLAPI + "liquidacion";
      return this.http.post<any>(url, objLiquidacion);
    }
  }

  Liquidacion_Borrar(id: number) {
    let url = this.servG.URLAPI + "liquidacion/" + id;
    return this.http.delete<any>(url);
  }
}