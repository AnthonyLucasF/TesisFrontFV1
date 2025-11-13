import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton, IonButton, IonIcon, IonItemOption, IonItemOptions, IonItemSliding, IonLabel, IonList, IonItem } from '@ionic/angular/standalone';
import { GeneralService } from 'src/app/servicios/general.service';

import { AlertController, LoadingController } from '@ionic/angular';
import { ProveedoresService } from 'src/app/servicios/proveedores.service';
import { MateriaprimaService } from 'src/app/servicios/materiaprima.service';

@Component({
  selector: 'app-materiasprimas',
  templateUrl: './materiasprimas.page.html',
  styleUrls: ['./materiasprimas.page.scss'],
  standalone: true,
  imports: [IonItem, IonList, IonLabel, IonItemSliding, IonItemOptions, IonItemOption, IonIcon, IonButton, IonBackButton, IonButtons, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class MateriasprimasPage implements OnInit {

  listaMateriaPrima: any[] = [];
  public listaProveedores: any[] = [];

  constructor(
    public servG: GeneralService,
    private servProveedores: ProveedoresService,
    private loading: LoadingController,
    private servMP: MateriaprimaService,
    private alert: AlertController
  ) { }

  ngOnInit() {
  }

  ionViewWillEnter(){

  }

  fun_editar(){

  }

  fun_eliminar(){
    
  }

}
