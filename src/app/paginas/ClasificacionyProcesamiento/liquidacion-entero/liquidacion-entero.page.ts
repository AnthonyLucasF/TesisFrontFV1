import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-liquidacion-entero',
  templateUrl: './liquidacion-entero.page.html',
  styleUrls: ['./liquidacion-entero.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class LiquidacionEnteroPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
