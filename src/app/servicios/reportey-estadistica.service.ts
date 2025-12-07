import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({ providedIn: 'root' })
export class ReporteyEstadisticaService {

  private url = this.servG.URLAPI;

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

  getReporte(tipo: string) {
    return this.http.get(`${this.url}/reportes/${tipo}`);
  }

}
