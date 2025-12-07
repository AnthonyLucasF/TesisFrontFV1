// src/app/m2-ch-registrar-chofer/m2-ch-registrar-chofer.page.ts (agregar WS emit en grabar)
import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { ChoferesService } from 'src/app/servicios/choferes.service';
import { VehiculosService } from 'src/app/servicios/vehiculos.service';
import { LoadingController } from '@ionic/angular';
import { SocketService } from 'src/app/servicios/socket.service';

@Component({
  selector: 'app-m2-ch-registrar-chofer',
  templateUrl: './m2-ch-registrar-chofer.page.html',
  styleUrls: ['./m2-ch-registrar-chofer.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M2ChRegistrarChoferPage implements OnInit {
  id: number = 0;
  listaVehiculos: any[] = [];
  listaChoferes: any[] = []; // Para filtrar vehículos libres

  objChofer: any = {
    chofer_id: 0,
    chofer_cedula: '',
    chofer_nombre: '',
    chofer_telefono: '',
    chofer_licencia: '',
    vehiculo_id: 0
  };

  constructor(
    public servG: GeneralService,
    private servChoferes: ChoferesService,
    private servVehiculos: VehiculosService,
    private route: ActivatedRoute,
    private loading: LoadingController,
    private socketService: SocketService
  ) {
    this.id = this.route.snapshot.params['id'] ? +this.route.snapshot.params['id'] : 0;
  }

  ngOnInit() { }

  ionViewWillEnter() {
    this.cargarVehiculos();
    this.cargarChoferes();
    if (this.id > 0) {
      this.cargarChofer();
    }
  }

  async cargarVehiculos() {
    const l = await this.loading.create({ message: 'Cargando vehículos...' });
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

  async cargarChoferes() {
    this.servChoferes.fun_listarChoferes().subscribe(
      (res: any) => {
        this.listaChoferes = res;
      },
      () => this.servG.fun_Mensaje('Error al cargar choferes', 'danger')
    );
  }

  async cargarChofer() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servChoferes.fun_ChoferesxId(this.id).subscribe(
      (res: any) => {
        this.objChofer = res;
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar', 'danger');
        this.servG.irA('/m2-ch-listar-choferes');
      }
    );
  }

  async Grabar() {
    if (!this.objChofer.chofer_cedula.trim()) {
      this.servG.fun_Mensaje('Cédula requerida', 'warning');
      return;
    }
    if (!/^\d{10}$/.test(this.objChofer.chofer_cedula)) {
      this.servG.fun_Mensaje('Cédula inválida (10 dígitos números)', 'warning');
      return;
    }
    if (!this.objChofer.chofer_nombre.trim()) {
      this.servG.fun_Mensaje('Nombre requerido', 'warning');
      return;
    }
    if (!this.objChofer.chofer_licencia.trim()) {
      this.servG.fun_Mensaje('Licencia requerida', 'warning');
      return;
    }
    if (!this.objChofer.chofer_telefono.trim()) {
      this.servG.fun_Mensaje('Teléfono requerido', 'warning');
      return;
    }
    if (!/^\d{10}$/.test(this.objChofer.chofer_telefono)) {
      this.servG.fun_Mensaje('Teléfono inválido (10 dígitos números)', 'warning');
      return;
    }
    if (this.objChofer.vehiculo_id <= 0) {
      this.servG.fun_Mensaje('Vehículo requerido', 'warning');
      return;
    }

    // Check if vehículo assigned to another chofer
    const vehiculoAsignado = this.listaChoferes.some(c => c.vehiculo_id === this.objChofer.vehiculo_id && c.chofer_id !== this.objChofer.chofer_id);
    if (vehiculoAsignado) {
      this.servG.fun_Mensaje('Vehículo ya asignado a otro chofer', 'warning');
      return;
    }

    const l = await this.loading.create({ message: 'Guardando...' });
    l.present();
    this.servChoferes.GrabarChofer(this.objChofer).subscribe(
      (res: any) => {
        l.dismiss();
        this.servG.fun_Mensaje('Guardado con éxito');
        // Emit WS
        if (this.id === 0) {
          this.socketService.emit('chofer_nuevo', { ...this.objChofer, chofer_id: res.id });
        } else {
          this.socketService.emit('chofer_actualizado', this.objChofer);
        }
        this.servG.irA('/m2-ch-listar-choferes');
      },
      (err) => {
        l.dismiss();
        if (err.status === 409) { // Asumiendo backend retorna 409 para duplicado
          this.servG.fun_Mensaje('No se puede ingresar un chofer con una cédula ya existente', 'danger');
        } else {
          this.servG.fun_Mensaje('Error al guardar: ' + err.message, 'danger');
        }
      }
    );
  }
}