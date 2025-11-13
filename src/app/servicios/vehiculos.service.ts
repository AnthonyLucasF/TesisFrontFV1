import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class VehiculosService {

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

    fun_listarVehiculos() {
    let miUrl = this.servG.URLAPI + 'vehiculo';
    return this.http.get<any>(miUrl);
  }

  fun_VehiculosxId(id: any) {
    let miUrl = this.servG.URLAPI + 'vehiculo/' + id;
    return this.http.get<any>(miUrl);
  }

  GrabarVehiculos(objVehiculo: any) {
    let url = "";
    if (objVehiculo.vehiculo_id > 0) {
      //editar
      url = this.servG.URLAPI + "vehiculo/" + objVehiculo.vehiculo_id;
      return this.http.put<any>(url, objVehiculo);
    } else {
      //insert
      url = this.servG.URLAPI + "vehiculo";
      return this.http.post<any>(url, objVehiculo);
    }

  }

  Vehiculos_Borrar(id: number) {
    /* Base de Datos */
    let url = this.servG.URLAPI + "vehiculo/" + id;
    return this.http.delete<any>(url);
  }
}
