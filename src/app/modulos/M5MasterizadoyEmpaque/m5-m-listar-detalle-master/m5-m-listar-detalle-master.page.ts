import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-m5-m-listar-detalle-master',
  templateUrl: './m5-m-listar-detalle-master.page.html',
  styleUrls: ['./m5-m-listar-detalle-master.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class M5MListarDetalleMasterPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
