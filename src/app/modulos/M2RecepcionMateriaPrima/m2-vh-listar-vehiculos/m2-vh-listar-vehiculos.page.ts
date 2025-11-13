/* import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeneralService } from 'src/app/servicios/general.service';
import { VehiculosService } from 'src/app/servicios/vehiculos.service';
import { LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-m2-vh-listar-vehiculos',
  templateUrl: './m2-vh-listar-vehiculos.page.html',
  styleUrls: ['./m2-vh-listar-vehiculos.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M2VhListarVehiculosPage implements OnInit {
  listaVehiculos: any[] = [];

  constructor(
    public servG: GeneralService,
    private servVehiculos: VehiculosService,
    private loading: LoadingController
  ) {}

  ngOnInit() {}

  ionViewWillEnter() {
    this.cargarVehiculos();
  }

  async cargarVehiculos() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servVehiculos.fun_listarVehiculos().subscribe(
      (res: any) => {
        this.listaVehiculos = res;
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar vehículos', 'danger');
      }
    );
  }

  verDetalle(id: number) {
    this.servG.irA(`/m2-vh-listar-detalle-vehiculos/${id}`);
  }

  irANuevo() {
    this.servG.irA('/m2-vh-registrar-vehiculo/0');
  }
} */

import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeneralService } from 'src/app/servicios/general.service';
import { VehiculosService } from 'src/app/servicios/vehiculos.service';
import { LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-m2-vh-listar-vehiculos',
  templateUrl: './m2-vh-listar-vehiculos.page.html',
  styleUrls: ['./m2-vh-listar-vehiculos.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M2VhListarVehiculosPage implements OnInit {
  listaVehiculos: any[] = [];
  listaFiltrada: any[] = [];
  query: string = '';

  constructor(
    public servG: GeneralService,
    private servVehiculos: VehiculosService,
    private loading: LoadingController
  ) {}

  ngOnInit() {}

  ionViewWillEnter() {
    this.cargarVehiculos();
  }

  async cargarVehiculos() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servVehiculos.fun_listarVehiculos().subscribe(
      (res: any) => {
        this.listaVehiculos = res;
        this.filtrar({ target: { value: this.query } });
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar vehículos', 'danger');
      }
    );
  }

  filtrar(event: any) {
    this.query = event.target.value.toLowerCase();
    this.listaFiltrada = this.listaVehiculos.filter(v => 
      v.vehiculo_placa.toLowerCase().includes(this.query)
    );
  }

  verDetalle(id: number) {
    this.servG.irA(`/m2-vh-listar-detalle-vehiculos/${id}`);
  }

  irANuevo() {
    this.servG.irA('/m2-vh-registrar-vehiculo/0');
  }
}