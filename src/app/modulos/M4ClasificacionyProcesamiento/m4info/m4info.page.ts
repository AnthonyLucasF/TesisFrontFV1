// src/app/m4info/m4info.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonLabel, IonItem, IonCardHeader, IonCardContent, IonList, IonCardTitle, IonCard, IonBackButton, IonButtons } from '@ionic/angular/standalone';

@Component({
  selector: 'app-m4info',
  templateUrl: './m4info.page.html',
  styleUrls: ['./m4info.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, IonButtons, IonBackButton, IonCard, IonCardTitle, IonList, IonCardContent, IonCardHeader, IonItem, IonLabel, IonContent, IonHeader, IonTitle, IonToolbar]
})
export class M4infoPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}