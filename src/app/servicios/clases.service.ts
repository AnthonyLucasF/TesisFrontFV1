import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class ClasesService {

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

  fun_listarClases() {
    let miUrl = this.servG.URLAPI + 'clase';
    return this.http.get<any>(miUrl);
  }

  fun_ClasesxId(id: any) {
    let miUrl = this.servG.URLAPI + 'clase/' + id;
    return this.http.get<any>(miUrl);
  }
}
