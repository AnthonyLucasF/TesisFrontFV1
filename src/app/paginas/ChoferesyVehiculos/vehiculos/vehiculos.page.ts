import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonBackButton, IonButtons, IonIcon, IonList, IonItemOptions, IonItemOption, IonItemSliding, IonItem, IonLabel } from '@ionic/angular/standalone';

import { AlertController, LoadingController } from '@ionic/angular';
import { GeneralService } from 'src/app/servicios/general.service';
import { VehiculosService } from 'src/app/servicios/vehiculos.service';

@Component({
  selector: 'app-vehiculos',
  templateUrl: './vehiculos.page.html',
  styleUrls: ['./vehiculos.page.scss'],
  standalone: true,
  imports: [IonLabel, IonItem, IonItemOption, IonItemOptions, IonList, IonIcon, IonButtons, IonBackButton, IonButton, IonContent, IonHeader, IonTitle, IonToolbar, IonItemSliding, CommonModule, FormsModule]
})
export class VehiculosPage implements OnInit {

  listaVehiculos: any[] = [];

  constructor(
    public servG: GeneralService,
    private loading: LoadingController,
    private servVehiculos: VehiculosService,
    private alert: AlertController
  ) { }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.cargarVehiculos();
  }

  async cargarVehiculos() {
    let l = await this.loading.create();
    l.present();
    this.servVehiculos.fun_listarVehiculos().subscribe(
      (respuesta: any) => {
        this.listaVehiculos = respuesta;
        console.log(this.listaVehiculos);
        l.dismiss();
      }, (error: any) => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al recuperar los Vehículos", 'danger');
      }
    );
  }

  fun_editar(id: any, ionItemSliding: IonItemSliding) {
    ionItemSliding.close();
    console.log(id);
    this.servG.irA('/vehiculo/' + id);
  }

  async fun_eliminar(vehiculo:any,ionItemSliding:IonItemSliding) {
    console.log(vehiculo);
    ionItemSliding.close();
    let alert = await this.alert.create({
      header: 'Confirmación',
      message: '¿Está seguro que desea eliminar al Vehículo [' + vehiculo.vehiculo_placa + ']?',
      buttons: [
        {
          text: 'Si',
          handler: async () => {
            let l = await this.loading.create({
              message: 'Borrando...'
            });
            l.present();
            //
            await this.servVehiculos.Vehiculos_Borrar(vehiculo.vehiculo_id).subscribe(
              (datos: any) => {
                l.dismiss();
                this.servG.fun_Mensaje(datos.message);
                this.cargarVehiculos();
              }, (error) => {
                l.dismiss();
              }
            )
            this.cargarVehiculos();
          }
        },
        {
          text: 'No',
          handler: () => { }
        }
      ]
    });
    alert.present();
  }
}
