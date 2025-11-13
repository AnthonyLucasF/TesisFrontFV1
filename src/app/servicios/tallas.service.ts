import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class TallasService {

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

  fun_listarTallas() {
    let miUrl = this.servG.URLAPI + 'talla';
    return this.http.get<any>(miUrl);
  }

  fun_TallasxId(id: any) {
    let miUrl = this.servG.URLAPI + 'talla/' + id;
    return this.http.get<any>(miUrl);
  }
}
