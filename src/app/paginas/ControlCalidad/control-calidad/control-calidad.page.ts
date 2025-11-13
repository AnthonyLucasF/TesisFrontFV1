import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonBackButton, IonButtons, IonIcon } from '@ionic/angular/standalone';

@Component({
  selector: 'app-control-calidad',
  templateUrl: './control-calidad.page.html',
  styleUrls: ['./control-calidad.page.scss'],
  standalone: true,
  imports: [IonButtons, IonBackButton, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class ControlCalidadPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
