import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class CortesService {

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

  fun_listarCortes() {
    let miUrl = this.servG.URLAPI + 'corte';
    return this.http.get<any>(miUrl);
  }

  fun_CortesxId(id: any) {
    let miUrl = this.servG.URLAPI + 'corte/' + id;
    return this.http.get<any>(miUrl);
  }
}
