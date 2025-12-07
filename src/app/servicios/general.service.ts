// src/app/servicios/general.service.ts (ajustes ligeros: mejorar login con localStorage para persistencia)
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

  public URLAPI: string = "https://tesisbackfv1-2.onrender.com/api/";
  public URLSERV: string = "https://tesisbackfv1-2.onrender.com";

  usuarios: IPersona[] = [];
  usuarioLogueado!: IPersona;

  constructor(
    private http: HttpClient,
    private router: Router,
    private toast: ToastController
  ) {
    this.cargarUsuarios();
    this.cargarUsuarioLogueado(); // Cargar de localStorage si existe
  }

  private cargarUsuarioLogueado() {
    const storedUser = localStorage.getItem('usuarioLogueado');
    if (storedUser) {
      this.usuarioLogueado = JSON.parse(storedUser);
    }
  }

  irA(url: string) {
    this.router.navigateByUrl(url);
  }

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
      localStorage.setItem('usuarioLogueado', JSON.stringify(encontrado)); // Persistir
      return true;
    }
    return false;
  }

  logout() {
    this.usuarioLogueado = undefined!;
    localStorage.removeItem('usuarioLogueado');
    this.irAPagina('/loginxd');
  }

  get_menu() {
    let url = "assets/BD/menu.json";
    return this.http.get<IMenuItem[]>(url);
  }
  irAPagina(url: any) {
    (document.activeElement as HTMLElement)?.blur();
    this.router.navigateByUrl(url);
  }

  getUsuarioLogueado(): IPersona | null {
  const stored = localStorage.getItem('usuarioLogueado');
  if (stored) {
    this.usuarioLogueado = JSON.parse(stored);
  }
  return this.usuarioLogueado || null;
}
}
