// src/app/servicios/trazabilidad.service.ts

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class TrazabilidadService {

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

  fun_getHistorialPorId(lote_id: number) {
    return this.http.get(this.servG.URLAPI + 'trazabilidad/id/' + lote_id);
  }

  fun_getHistorialPorCodigo(codigo: string) {
    return this.http.get(this.servG.URLAPI + 'trazabilidad/codigo/' + codigo);
  }

}
