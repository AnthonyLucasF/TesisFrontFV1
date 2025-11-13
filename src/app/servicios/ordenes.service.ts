import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class OrdenesService {

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

  fun_listarOrdenes() {
    let miUrl = this.servG.URLAPI + 'orden';
    return this.http.get<any>(miUrl);
  }

  fun_OrdenesPendientes(talla_id: number) {
    let miUrl = this.servG.URLAPI + 'orden/pendientes?talla_id=' + talla_id;
    return this.http.get<any>(miUrl);
  }

  fun_OrdenesxId(id: any) {
    let miUrl = this.servG.URLAPI + 'orden/' + id;
    return this.http.get<any>(miUrl);
  }

  GrabarOrden(objOrden: any) {
    let url = "";
    if (objOrden.orden_id > 0) {
      //editar
      url = this.servG.URLAPI + "orden/" + objOrden.orden_id;
      return this.http.put<any>(url, objOrden);
    } else {
      //insert
      url = this.servG.URLAPI + "orden";
      return this.http.post<any>(url, objOrden);
    }

  }

  Orden_Borrar(id: number) {
    /* Base de Datos */
    let url = this.servG.URLAPI + "orden/" + id;
    return this.http.delete<any>(url);
  }
}
