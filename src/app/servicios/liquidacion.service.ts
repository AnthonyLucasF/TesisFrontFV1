// src/app/servicios/liquidacion.service.ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class LiquidacionService {

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

  generarLiquidacion(body: { lote_id: number; tipo: 'entero' | 'cola' | string }) {
    return this.http.post<any>(this.servG.URLAPI + 'liquidacion', body);
  }

  listarLiquidaciones(tipo: string) {
    return this.http.get<any[]>(this.servG.URLAPI + 'liquidacion?tipo=' + tipo);
  }

  obtenerLiquidacion(id: number) {
    // backend devuelve { cabecera, detalles }
    return this.http.get<any>(this.servG.URLAPI + 'liquidacion/' + id);
  }

  eliminarLiquidacion(id: number) {
    return this.http.delete<any>(this.servG.URLAPI + 'liquidacion/' + id);
  }
}
