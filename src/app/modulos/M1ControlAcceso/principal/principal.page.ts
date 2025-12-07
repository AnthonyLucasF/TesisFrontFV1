// src/app/principal/principal.page.ts (ajustes ligeros: agregar carga de menu al init)
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { MenuComponent } from 'src/app/componentes/menu/menu.component';
import {IonicModule} from '@ionic/angular'
import { GeneralService } from 'src/app/servicios/general.service';

import { AlertController, LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-principal',
  templateUrl: './principal.page.html',
  styleUrls: ['./principal.page.scss'],
  standalone: true,
  imports: [IonicModule,MenuComponent, CommonModule, FormsModule]
})
export class PrincipalPage implements OnInit {

  constructor(
    public servG: GeneralService,
    private loading: LoadingController,
    private alert: AlertController
  ) { }

  ngOnInit() {
    // Carga adicional si necesario, e.g., verificar login
    if (!this.servG.usuarioLogueado) {
      this.servG.irAPagina('/loginxd');
    }
  }
}