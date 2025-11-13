import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-peso-promedio',
  templateUrl: './peso-promedio.page.html',
  styleUrls: ['./peso-promedio.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class PesoPromedioPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
