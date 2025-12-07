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
    const miUrl = this.servG.URLAPI + 'orden';
    return this.http.get<any>(miUrl);
  }

  fun_OrdenesPendientes(talla_id: number) {
    const miUrl = `${this.servG.URLAPI}orden/pendientes?talla_id=${talla_id}`;
    return this.http.get<any>(miUrl);
  }

  fun_OrdenesxId(id: any) {
    const miUrl = this.servG.URLAPI + 'orden/' + id;
    return this.http.get<any>(miUrl);
  }

  GrabarOrden(objOrden: any) {

    // Forzar que los campos numéricos sean números reales
    const body = {
      ...objOrden,
      orden_total_libras: Number(objOrden.orden_total_libras),
      orden_total_master: Number(objOrden.orden_total_master),
      talla_id: Number(objOrden.talla_id)
    };

    if (objOrden.orden_id > 0) {
      // EDITAR: PUT
      const url = this.servG.URLAPI + "orden/" + objOrden.orden_id;
      return this.http.put<any>(url, body);
    } else {
      // CREAR: POST
      const url = this.servG.URLAPI + "orden";
      return this.http.post<any>(url, body);
    }
  }

  Orden_Borrar(id: number) {
    const url = this.servG.URLAPI + "orden/" + id;
    return this.http.delete<any>(url);
  }
}
