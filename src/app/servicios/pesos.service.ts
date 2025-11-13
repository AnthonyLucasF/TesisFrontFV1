import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class PesosService {

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

  fun_listarPesos() {
    let miUrl = this.servG.URLAPI + 'peso';
    return this.http.get<any>(miUrl);
  }

  fun_PesosxId(id: any) {
    let miUrl = this.servG.URLAPI + 'peso/' + id;
    return this.http.get<any>(miUrl);
  }

  GrabarPeso(objPeso: any) {
    let url = "";
    if (objPeso.peso_id > 0) {
      //editar
      url = this.servG.URLAPI + "peso/" + objPeso.peso_id;
      return this.http.put<any>(url, objPeso);
    } else {
      //insert
      url = this.servG.URLAPI + "peso";
      return this.http.post<any>(url, objPeso);
    }

  }

  Peso_Borrar(id: number) {
    /* Base de Datos */
    let url = this.servG.URLAPI + "peso/" + id;
    return this.http.delete<any>(url);
  }
}
