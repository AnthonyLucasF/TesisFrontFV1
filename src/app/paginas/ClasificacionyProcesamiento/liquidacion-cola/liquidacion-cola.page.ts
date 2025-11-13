import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-liquidacion-cola',
  templateUrl: './liquidacion-cola.page.html',
  styleUrls: ['./liquidacion-cola.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class LiquidacionColaPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
