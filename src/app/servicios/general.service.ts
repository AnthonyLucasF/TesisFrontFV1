import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { IPersona } from '../interfaces/interfaz';

import { IMenuItem } from '../interfaces/interfaz';
import { Observable } from 'rxjs';
import { ToastController } from '@ionic/angular';

@Injectable({
  providedIn: 'root'
})
export class GeneralService {

  public URLAPI: string = "http://localhost:3001/api/"; //OJO: Antes 3001
  public URLSERV: string = "http://localhost:3001";

/*   public URLAPI: string = "https://api-tesis-nv1.onrender.com/api/";
  public URLSERV: string = "https://api-tesis-nv1..com/"; */

  /* usuarios:any[]=[]; */

  usuarios: IPersona[] = [];
  usuarioLogueado!: IPersona;

  constructor(
    private http: HttpClient,
    private router: Router,
    private toast: ToastController
  ) {
    this.cargarUsuarios();
  }

  irA(url: string) {
    this.router.navigateByUrl(url);
  }

  //funcion emite mensaje
  async fun_Mensaje(texto: string, tipo: string = 'success') {
    let t = await this.toast.create({
      message: texto,
      color: tipo,
      duration: 3000
    });
    t.present();
  }

  cargarUsuarios() {
    const url = 'assets/BD/usuarios.json';
    this.http.get<IPersona[]>(url).subscribe(data => {
      this.usuarios = data;
    });
  }

  login(usuario: string, clave: string): boolean {
    const encontrado = this.usuarios.find(
      u => u.usuario === usuario && u.clave === clave && u.estado
    );
    if (encontrado) {
      this.usuarioLogueado = encontrado;
      return true;
    }
    return false;
  }

  get_menu() {
    let url = "assets/BD/menu.json";
    //return this.http.get(url);
    return this.http.get<IMenuItem[]>(url);
  }
  irAPagina(url: any) {
    //permite navegar a otra página
    (document.activeElement as HTMLElement)?.blur();
    this.router.navigateByUrl(url);
  }


}
