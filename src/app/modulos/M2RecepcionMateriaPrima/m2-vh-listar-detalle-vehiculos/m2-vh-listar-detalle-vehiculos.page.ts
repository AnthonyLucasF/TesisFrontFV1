// src/app/m2-vh-listar-detalle-vehiculos/m2-vh-listar-detalle-vehiculos.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { VehiculosService } from 'src/app/servicios/vehiculos.service';
import { LoadingController, AlertController } from '@ionic/angular';

@Component({
  selector: 'app-m2-vh-listar-detalle-vehiculos',
  templateUrl: './m2-vh-listar-detalle-vehiculos.page.html',
  styleUrls: ['./m2-vh-listar-detalle-vehiculos.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M2VhListarDetalleVehiculosPage implements OnInit {
  objVehiculo: any = {
    vehiculo_id: 0,
    vehiculo_placa: '',
    vehiculo_tipo: '',
    vehiculo_capacidad: ''
  };

  constructor(
    public servG: GeneralService,
    private servVehiculos: VehiculosService,
    private route: ActivatedRoute,
    private loading: LoadingController,
    private alert: AlertController
  ) { }

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.cargarDetalle(id);
  }

  async cargarDetalle(id: number) {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servVehiculos.fun_VehiculosxId(id).subscribe(
      (res: any) => {
        this.objVehiculo = res;
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar detalle', 'danger');
        this.servG.irA('/m2-vh-listar-vehiculos');
      }
    );
  }

  editar() {
    this.servG.irA(`/m2-vh-registrar-vehiculo/${this.objVehiculo.vehiculo_id}`);
  }

  async eliminar() {
    const alert = await this.alert.create({
      header: 'Confirmar',
      message: `¿Eliminar vehículo ${this.objVehiculo.vehiculo_placa}?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Sí',
          handler: async () => {
            const l = await this.loading.create({ message: 'Eliminando...' });
            l.present();
            this.servVehiculos.Vehiculos_Borrar(this.objVehiculo.vehiculo_id).subscribe(
              () => {
                l.dismiss();
                this.servG.fun_Mensaje('Eliminado con éxito');
                this.servG.irA('/m2-vh-listar-vehiculos');
              },
              (err) => {
                l.dismiss();
                this.servG.fun_Mensaje('Error al eliminar', 'danger');
              }
            );
          }
        }
      ]
    });
    await alert.present();
  }
}