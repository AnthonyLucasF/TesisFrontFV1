import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class LotesService {

  constructor(
    private http:HttpClient,
    private servG:GeneralService
  ) { }

  fun_listarLotes(){
    let miUrl=this.servG.URLAPI+'lote';
    return this.http.get<any>(miUrl);
  }

  fun_LotesxId(id:any){
    let miUrl=this.servG.URLAPI+'lote/'+id; //public id:number=0; en materiaprima-m.page.ts
    return this.http.get<any>(miUrl);
  }

  GrabarLotes(objLote:any){
    let url="";
    if(objLote.lote_id>0){
      //editar
      url=this.servG.URLAPI+"lote/"+objLote.lote_id;
      return this.http.put<any>(url, objLote);
    }else{
      //insert
      url=this.servG.URLAPI+"lote";
      return this.http.post<any>(url, objLote);
    }
  }

  Lotes_Borrar(id:number){
    let  url=this.servG.URLAPI+"lote/"+id;
    return this.http.delete<any>(url);
  }
}
