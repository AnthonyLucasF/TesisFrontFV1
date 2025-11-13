import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class MateriaprimaService {

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

  fun_listarMateriaPrima() {
    let miUrl = this.servG.URLAPI + 'lote';
    return this.http.get<any>(miUrl);
  }

  fun_MateriaPrimaxId(id: any) {
    let miUrl = this.servG.URLAPI + 'lote/' + id; //public id:number=0; en materiaprima-m.page.ts
    return this.http.get<any>(miUrl);
  }

  GrabarMateriaPrima(objMateriaPrima: any) {
    let url = "";
    if (objMateriaPrima.lote_id > 0) {
      //editar
      //url += '/' + objMateriaPrima.id_materia_prima;
      url = this.servG.URLAPI + "lote/" + objMateriaPrima.lote_id;
      return this.http.put<any>(url, objMateriaPrima);
    } else {
      //insert
      url = this.servG.URLAPI + "lote";
      return this.http.post<any>(url, objMateriaPrima);
    }
  }

  MateriaPrima_Borrar(id: number) {
    let url = this.servG.URLAPI + "lote/" + id;
    return this.http.delete<any>(url);
  }
}
