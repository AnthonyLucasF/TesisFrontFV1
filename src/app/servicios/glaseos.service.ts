import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class GlaseosService {

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

  fun_listarGlaseos() {
    let miUrl = this.servG.URLAPI + 'glaseo';
    return this.http.get<any>(miUrl);
  }

  fun_GlaseosxId(id: any) {
    let miUrl = this.servG.URLAPI + 'glaseo/' + id;
    return this.http.get<any>(miUrl);
  }

  GrabarGlaseo(objGlaseo: any) {
    let url = "";
    if (objGlaseo.glaseo_id > 0) {
      //editar
      url = this.servG.URLAPI + "glaseo/" + objGlaseo.glaseo_id;
      return this.http.put<any>(url, objGlaseo);
    } else {
      //insert
      url = this.servG.URLAPI + "glaseo";
      return this.http.post<any>(url, objGlaseo);
    }

  }

  Glaseo_Borrar(id: number) {
    /* Base de Datos */
    let url = this.servG.URLAPI + "glaseo/" + id;
    return this.http.delete<any>(url);
  }
}
