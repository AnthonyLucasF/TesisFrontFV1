import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class ControlCochesService {

  constructor(
    private http: HttpClient,
    private servG: GeneralService
  ) { }

  fun_listarControlCoches() {
  }

  fun_ControlCochesxId(id: any) {
  }

  GrabarControlCoches(objControlCoches: any) {
  }

  Clasificacion_Borrar(id: number) {
  }
}
