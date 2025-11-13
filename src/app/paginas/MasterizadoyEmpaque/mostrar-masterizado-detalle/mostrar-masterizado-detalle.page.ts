import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-mostrar-masterizado-detalle',
  templateUrl: './mostrar-masterizado-detalle.page.html',
  styleUrls: ['./mostrar-masterizado-detalle.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class MostrarMasterizadoDetallePage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
