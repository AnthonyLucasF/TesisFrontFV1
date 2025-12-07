// src/app/servicios/masterizado.service.ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class MasterizadoService {

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

  fun_listarMasterizado() {
    const miUrl = this.servG.URLAPI + 'masterizado';
    return this.http.get<any>(miUrl);
  }

  fun_MasterizadoxId(id: any) {
    const miUrl = this.servG.URLAPI + 'masterizado/' + id;
    return this.http.get<any>(miUrl);
  }

  GrabarMasterizado(objMaster: any) {
    let url = '';
    if (objMaster.masterizado_id > 0) {
      url = this.servG.URLAPI + 'masterizado/' + objMaster.masterizado_id;
      return this.http.put<any>(url, objMaster);
    } else {
      url = this.servG.URLAPI + 'masterizado';
      return this.http.post<any>(url, objMaster);
    }
  }

  Masterizado_Borrar(id: number) {
    const url = this.servG.URLAPI + 'masterizado/' + id;
    return this.http.delete<any>(url);
  }
}
