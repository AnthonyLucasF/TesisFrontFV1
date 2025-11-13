import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonBackButton, IonButtons } from '@ionic/angular/standalone';

@Component({
  selector: 'app-clasificacion-y-procesamiento',
  templateUrl: './clasificacion-y-procesamiento.page.html',
  styleUrls: ['./clasificacion-y-procesamiento.page.scss'],
  standalone: true,
  imports: [IonButtons, IonBackButton, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class ClasificacionYProcesamientoPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
