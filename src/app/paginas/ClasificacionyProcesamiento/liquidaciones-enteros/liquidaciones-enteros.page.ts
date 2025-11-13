import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-liquidaciones-enteros',
  templateUrl: './liquidaciones-enteros.page.html',
  styleUrls: ['./liquidaciones-enteros.page.scss'],
  standalone: true,
  imports: [IonBackButton, IonButtons, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class LiquidacionesEnterosPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
