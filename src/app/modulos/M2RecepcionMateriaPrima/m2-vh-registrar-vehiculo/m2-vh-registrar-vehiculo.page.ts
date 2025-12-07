// src/app/m2-vh-registrar-vehiculo/m2-vh-registrar-vehiculo.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { VehiculosService } from 'src/app/servicios/vehiculos.service';
import { LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-m2-vh-registrar-vehiculo',
  templateUrl: './m2-vh-registrar-vehiculo.page.html',
  styleUrls: ['./m2-vh-registrar-vehiculo.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M2VhRegistrarVehiculoPage implements OnInit {
  id: number = 0;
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
    private loading: LoadingController
  ) {
    this.id = this.route.snapshot.params['id'] ? +this.route.snapshot.params['id'] : 0;
  }

  ngOnInit() { }

  ionViewWillEnter() {
    if (this.id > 0) {
      this.cargarVehiculo();
    }
  }

  async cargarVehiculo() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servVehiculos.fun_VehiculosxId(this.id).subscribe(
      (res: any) => {
        this.objVehiculo = res;
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar', 'danger');
        this.servG.irA('/m2-vh-listar-vehiculos');
      }
    );
  }

  async Grabar() {
    if (!this.objVehiculo.vehiculo_placa.trim()) {
      this.servG.fun_Mensaje('Placa requerida', 'warning');
      return;
    }
    if (!/^[A-Z]{3}-\d{4}$/.test(this.objVehiculo.vehiculo_placa)) {
      this.servG.fun_Mensaje('Placa inválida (formato ABC-1234)', 'warning');
      return;
    }
    if (!this.objVehiculo.vehiculo_tipo.trim()) {
      this.servG.fun_Mensaje('Tipo requerido', 'warning');
      return;
    }
    if (!this.objVehiculo.vehiculo_capacidad && this.objVehiculo.vehiculo_capacidad !== 0) {
      this.servG.fun_Mensaje('Capacidad requerida', 'warning');
      return;
    }

    const l = await this.loading.create({ message: 'Guardando...' });
    l.present();
    this.servVehiculos.GrabarVehiculos(this.objVehiculo).subscribe(
      (res: any) => {
        l.dismiss();
        this.servG.fun_Mensaje('Guardado con éxito');
        this.servG.irA('/m2-vh-listar-vehiculos');
      },
      (err) => {
        l.dismiss();
        if (err.status === 409) { // Asumiendo backend retorna 409 para duplicado
          this.servG.fun_Mensaje('No se puede ingresar un vehículo con una placa ya existente', 'danger');
        } else {
          this.servG.fun_Mensaje('Error al guardar: ' + err.message, 'danger');
        }
      }
    );
  }
}