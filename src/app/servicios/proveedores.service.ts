import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class ProveedoresService {

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

  fun_listarProveedores() {
    let miUrl = this.servG.URLAPI + 'proveedor';
    return this.http.get<any>(miUrl);
  }

  fun_ProveedoresxId(id: any) {
    let miUrl = this.servG.URLAPI + 'proveedor/' + id;
    return this.http.get<any>(miUrl);
  }

  GrabarProveedores(objProveedor: any) {
    let url = "";
    if (objProveedor.proveedor_id > 0) {
      //editar
      url = this.servG.URLAPI + "proveedor/" + objProveedor.proveedor_id;
      return this.http.put<any>(url, objProveedor);
    } else {
      //insert
      url = this.servG.URLAPI + "proveedor";
      return this.http.post<any>(url, objProveedor);
    }

  }

  Proveedores_Borrar(id: number) {
    /* Base de Datos */
    let url = this.servG.URLAPI + "proveedor/" + id;
    return this.http.delete<any>(url);
  }
}
