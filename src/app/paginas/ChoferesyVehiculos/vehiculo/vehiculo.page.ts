import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonButtons, IonBackButton, IonIcon, IonList, IonLabel, IonItem, IonInput } from '@ionic/angular/standalone';
import { ActivatedRoute } from '@angular/router';

import { LoadingController } from '@ionic/angular';
import { GeneralService } from 'src/app/servicios/general.service';
import { VehiculosService } from 'src/app/servicios/vehiculos.service';

@Component({
  selector: 'app-vehiculo',
  templateUrl: './vehiculo.page.html',
  styleUrls: ['./vehiculo.page.scss'],
  standalone: true,
  imports: [IonInput, IonItem, IonLabel, IonList, IonIcon, IonBackButton, IonButtons, IonButton, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class VehiculoPage implements OnInit {

  public id: number = 0;

  objVehiculo: any = {
    vehiculo_id: 0,
    vehiculo_placa: "",
    vehiculo_tipo: "",
    vehiculo_capacidad: "",
  }

  constructor(
    public servG: GeneralService,
    private loading: LoadingController,
    private servVehiculos: VehiculosService,
    private route: ActivatedRoute
  ) {
    this.id = this.route.snapshot.params["id"] ? this.route.snapshot.params["id"] : 0;
    console.log("id:" + this.id);
  }

  ngOnInit() {
  }

  async ionViewWillEnter() {
    if (this.id > 0) {
      let l = await this.loading.create();
      l.present();
      await this.servVehiculos.fun_VehiculosxId(this.id).subscribe(
        (datos: any) => {
          l.dismiss();
          if (datos.vehiculo_id > 0) {
            this.objVehiculo = datos;
          } else {
            this.servG.fun_Mensaje(" El Vehículo no existe");
          }
        }, (error) => {
          l.dismiss();
          this.servG.fun_Mensaje("Error al consultar Vehículo");
          this.servG.irA('/vehiculos');
        }
      );
    }
  }

  async Grabar() {
    if (!this.objVehiculo.vehiculo_placa || this.objVehiculo.vehiculo_placa.trim() === '') {
      this.servG.fun_Mensaje("Debe registrar la Placa", 'warning');
      return;
    }

    if (!this.objVehiculo.vehiculo_tipo || this.objVehiculo.vehiculo_tipo.trim() === '') {
      this.servG.fun_Mensaje("Debe registrar el Tipo de vehículo", 'warning');
      return;
    }

    if (!this.objVehiculo.vehiculo_capacidad || this.objVehiculo.vehiculo_capacidad.trim() === '') {
      this.servG.fun_Mensaje("Debe registrar la Capacidad", 'warning');
      return;
    }
    else {
      // si todos los datos fueron validados
      let l = await this.loading.create();
      l.present();
      await this.servVehiculos.GrabarVehiculos(this.objVehiculo).subscribe(
        (datos: any) => {
          l.dismiss();
          this.servG.fun_Mensaje("Se registró con éxito");
          if (datos.vehiculo_id > 0) {
            this.servG.irA('/vehiculos');
          }
        }, (error) => {
          l.dismiss();
          this.servG.fun_Mensaje('Error al grabar Vehículo', 'danger')
        }
      );
    }
    this.servG.irA('/vehiculos');
  }

}
