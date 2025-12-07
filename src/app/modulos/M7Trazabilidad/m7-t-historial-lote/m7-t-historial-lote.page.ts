// src/app/modulos/M7Trazabilidad/m7-t-historial-lote/m7-t-historial-lote.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { RouterModule, RouterLink, RouterLinkWithHref } from '@angular/router';

import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton,
  IonSearchbar, IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonAccordionGroup, IonAccordion, IonItem, IonLabel, IonList, IonIcon
} from '@ionic/angular/standalone';

import { TrazabilidadService } from 'src/app/servicios/trazabilidad.service';

@Component({
  selector: 'app-m7-t-historial-lote',
  templateUrl: './m7-t-historial-lote.page.html',
  styleUrls: ['./m7-t-historial-lote.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
  ]
})
export class M7THistorialLotePage implements OnInit {

  // Ahora buscamos por código, no por ID
  codigo: string = '';

  data: any = null;
  etapas: any[] = [];
  resumen: any = {};

  cargando: boolean = false; // opcional para spinner más adelante

  constructor(private trazServ: TrazabilidadService) { }

  ngOnInit() { }


}
