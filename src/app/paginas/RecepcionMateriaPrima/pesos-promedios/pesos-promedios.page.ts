import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton, IonLabel } from '@ionic/angular/standalone';

@Component({
  selector: 'app-pesos-promedios',
  templateUrl: './pesos-promedios.page.html',
  styleUrls: ['./pesos-promedios.page.scss'],
  standalone: true,
  imports: [IonLabel, IonBackButton, IonButtons, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class PesosPromediosPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
