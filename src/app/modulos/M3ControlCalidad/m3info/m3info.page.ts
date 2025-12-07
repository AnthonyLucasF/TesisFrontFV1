// src/app/m3info/m3info.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonLabel, IonItem, IonCardHeader, IonCardContent, IonList, IonCardTitle, IonCard, IonBackButton, IonButtons } from '@ionic/angular/standalone';

@Component({
  selector: 'app-m3info',
  templateUrl: './m3info.page.html',
  styleUrls: ['./m3info.page.scss'],
  standalone: true,
  imports: [IonButtons, IonBackButton, IonCard, IonCardTitle, IonList, IonCardContent, IonCardHeader, IonItem, IonLabel, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class M3infoPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}