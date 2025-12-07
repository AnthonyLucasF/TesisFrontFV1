// src/app/servicios/maquinas.service.ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class MaquinasService {

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

  fun_listarMaquinas() {
    let miUrl = this.servG.URLAPI + 'maquina';
    return this.http.get<any>(miUrl);
  }

  fun_MaquinasxId(id: any) {
    let miUrl = this.servG.URLAPI + 'maquina/' + id;
    return this.http.get<any>(miUrl);
  }
}