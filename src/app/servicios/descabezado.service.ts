// src/app/servicios/descabezado.service.ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class DescabezadoService {

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

  fun_listarDescabezado() {
    let miUrl = this.servG.URLAPI + 'descabezado';
    return this.http.get<any>(miUrl);
  }

  fun_DescabezadoxId(id: any) {
    let miUrl = this.servG.URLAPI + 'descabezado/' + id;
    return this.http.get<any>(miUrl);
  }

  GrabarDescabezado(objDescabezado: any) {
    let url = "";
    if (objDescabezado.descabezado_id > 0) {
      url = this.servG.URLAPI + "descabezado/" + objDescabezado.descabezado_id;
      return this.http.put<any>(url, objDescabezado);
    } else {
      url = this.servG.URLAPI + "descabezado";
      return this.http.post<any>(url, objDescabezado);
    }
  }

  Descabezado_Borrar(id: number) {
    let url = this.servG.URLAPI + "descabezado/" + id;
    return this.http.delete<any>(url);
  }
}