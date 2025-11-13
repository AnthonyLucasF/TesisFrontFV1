import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

  fun_listarUsuarios() {
    let miUrl = this.servG.URLAPI + 'usuario';
    return this.http.get<any>(miUrl);
  }

  fun_UsuariosxId(id: any) {
    let miUrl = this.servG.URLAPI + 'usuario/' + id;
    return this.http.get<any>(miUrl);
  }
}
