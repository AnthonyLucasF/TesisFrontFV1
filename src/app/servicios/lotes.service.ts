// src/app/servicios/lotes.service.ts (Renombrado de LotesService para convención minúscula, pero ok como está; fix GET con retry para 502)
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';
import { retry } from 'rxjs/operators'; // Agregar para retry en calls fallidas (502)

@Injectable({
  providedIn: 'root'
})
export class LotesService {

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

  fun_listarLotes() {
    let miUrl = this.servG.URLAPI + 'lote';
    return this.http.get<any>(miUrl).pipe(
      retry(3) // Retry 3 veces si 502/503
    );
  }

  fun_LotesxId(id: any) {
    let miUrl = this.servG.URLAPI + 'lote/' + id;
    return this.http.get<any>(miUrl).pipe(retry(3));
  }

  GrabarLotes(objLote: any) {
    let url = "";
    if (objLote.lote_id > 0) {
      // Editar
      url = this.servG.URLAPI + "lote/" + objLote.lote_id;
      return this.http.put<any>(url, objLote).pipe(retry(3));
    } else {
      // Insertar
      url = this.servG.URLAPI + "lote";
      return this.http.post<any>(url, objLote).pipe(retry(3));
    }
  }

  Lotes_Borrar(id: number) {
    let url = this.servG.URLAPI + "lote/" + id;
    return this.http.delete<any>(url).pipe(retry(3));
  }

  // Para trazabilidad - listado general de lotes
  fun_listarLotesTrazabilidad() {
    return this.http.get(this.servG.URLAPI + 'trazabilidad/listado-general');
  }
}

// Se Agreguó rxjs retry(3) en HTTP calls para manejar 502/503 temporalmente (común en Render wake-up). Esto reintenta automáticamente sin crash app.