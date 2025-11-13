import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonBackButton, IonButtons } from '@ionic/angular/standalone';

@Component({
  selector: 'app-pantalla-vacia',
  templateUrl: './pantalla-vacia.page.html',
  styleUrls: ['./pantalla-vacia.page.scss'],
  standalone: true,
  imports: [IonButtons, IonBackButton, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class PantallaVaciaPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
