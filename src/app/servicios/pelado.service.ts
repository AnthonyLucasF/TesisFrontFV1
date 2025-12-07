// src/app/servicios/pelado.service.ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class PeladoService {

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

  fun_listarPelado() {
    let miUrl = this.servG.URLAPI + 'pelado';
    return this.http.get<any>(miUrl);
  }

  fun_PeladoxId(id: any) {
    let miUrl = this.servG.URLAPI + 'pelado/' + id;
    return this.http.get<any>(miUrl);
  }

  GrabarPelado(objPelado: any) {
    let url = "";
    if (objPelado.pelado_id > 0) {
      url = this.servG.URLAPI + "pelado/" + objPelado.pelado_id;
      return this.http.put<any>(url, objPelado);
    } else {
      url = this.servG.URLAPI + "pelado";
      return this.http.post<any>(url, objPelado);
    }
  }

  Pelado_Borrar(id: number) {
    let url = this.servG.URLAPI + "pelado/" + id;
    return this.http.delete<any>(url);
  }
}