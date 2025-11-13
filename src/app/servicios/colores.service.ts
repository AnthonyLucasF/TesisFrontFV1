import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class ColoresService {

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

  fun_listarColores() {
    let miUrl = this.servG.URLAPI + 'color';
    return this.http.get<any>(miUrl);
  }

  fun_ColoresxId(id: any) {
    let miUrl = this.servG.URLAPI + 'color/' + id;
    return this.http.get<any>(miUrl);
  }
}
