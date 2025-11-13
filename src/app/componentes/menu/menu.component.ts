import { GeneralService } from './../../servicios/general.service';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular'

import { IMenuItem } from 'src/app/interfaces/interfaz';
@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss'],
  imports: [IonicModule, CommonModule]
})
export class MenuComponent implements OnInit {

  listamenu: any[] = [];
  nombreUsuario: string = '';

  constructor(
    public servG: GeneralService,
  ) { }

  ngOnInit() {
    this.nombreUsuario = this.servG.usuarioLogueado?.nombres || '';
    this.cargarMenu();
  }

  cargarMenu() {
    const tipoUsuario = this.servG.usuarioLogueado?.tipo?.toLowerCase();

    this.servG.get_menu().subscribe((respuesta: IMenuItem[]) => {
      if (tipoUsuario === 'administrador') {
        // ✅ Administrador accede a todo (no se filtra nada)
        this.listamenu = respuesta;
      } else {
        // ✅ Otros roles solo acceden a sus propios ítems y los generales (rol vacío)
        this.listamenu = respuesta
          .filter(item =>
            item.rol.toLowerCase() === tipoUsuario || item.rol === ''
          )
          .map(item => {
            if (item.submenu) {
              item.submenu = item.submenu.filter(
                sub => sub.rol.toLowerCase() === tipoUsuario || sub.rol === ''
              );
            }
            return item;
          });
      }
    });
  }


  manejarClick(item: any) {
    if (item.descripcion.toLowerCase().includes('salir')) {
      this.servG.usuarioLogueado = undefined!;
      this.servG.irAPagina('/login');
    } else {
      this.servG.irAPagina(item.url);
    }
  }

  toggleSubmenu(item: any) {
    item.expanded = !item.expanded;
  }

  toggleSubSubmenu(subItem: any) {
    subItem.expanded = !subItem.expanded;
  }

  irAPagina(url: string) {
    this.servG.irAPagina(url);
  }


  // Toggle modo oscuro/claro
  toggleDarkMode(event: any) {
    const body = document.body;
    if (event.detail.checked) {
      body.classList.add('dark');
      localStorage.setItem('darkMode', 'true');
    } else {
      body.classList.remove('dark');
      localStorage.setItem('darkMode', 'false');
    }
  }

}
