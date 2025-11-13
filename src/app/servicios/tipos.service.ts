import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class TiposService {

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

  fun_listarTipos() {
    let miUrl = this.servG.URLAPI + 'tipo';
    return this.http.get<any>(miUrl);
  }

  fun_TiposxId(id: any) {
    let miUrl = this.servG.URLAPI + 'tipo/' + id;
    return this.http.get<any>(miUrl);
  }
}
