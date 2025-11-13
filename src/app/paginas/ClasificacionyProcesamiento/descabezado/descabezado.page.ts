import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-descabezado',
  templateUrl: './descabezado.page.html',
  styleUrls: ['./descabezado.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class DescabezadoPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
