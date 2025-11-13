import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonBackButton, IonButtons } from '@ionic/angular/standalone';

@Component({
  selector: 'app-liquidaciones-colas',
  templateUrl: './liquidaciones-colas.page.html',
  styleUrls: ['./liquidaciones-colas.page.scss'],
  standalone: true,
  imports: [IonButtons, IonBackButton, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class LiquidacionesColasPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
