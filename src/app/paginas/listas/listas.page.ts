import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonBackButton, IonButtons, IonIcon, IonGrid, IonCol, IonRow, IonCardContent, IonCard, IonCardTitle } from '@ionic/angular/standalone';
import { GeneralService } from 'src/app/servicios/general.service';

@Component({
  selector: 'app-listas',
  templateUrl: './listas.page.html',
  styleUrls: ['./listas.page.scss'],
  standalone: true,
  imports: [IonCardTitle, IonCard, IonCardContent, IonRow, IonCol, IonGrid, IonIcon, IonButtons, IonBackButton, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class ListasPage implements OnInit {

  constructor(public servG: GeneralService) { }

  ngOnInit() {
  }

  buscar() {
    console.log('Buscar activado');
  }

}
