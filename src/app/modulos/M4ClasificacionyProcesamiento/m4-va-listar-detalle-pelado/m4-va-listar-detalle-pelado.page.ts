import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-m4-va-listar-detalle-pelado',
  templateUrl: './m4-va-listar-detalle-pelado.page.html',
  styleUrls: ['./m4-va-listar-detalle-pelado.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class M4VAListarDetallePeladoPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
