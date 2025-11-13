import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { OrdenesService } from 'src/app/servicios/ordenes.service';
import { TallasService } from 'src/app/servicios/tallas.service';
import { LoadingController } from '@ionic/angular';
import { SocketService } from 'src/app/servicios/socket.service';

@Component({
  selector: 'app-m6-op-registrar-orden',
  templateUrl: './m6-op-registrar-orden.page.html',
  styleUrls: ['./m6-op-registrar-orden.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M6OPRegistrarOrdenPage implements OnInit {

id: number = 0;
  listaTallas: any[] = [];

  objOrden: any = {
    orden_id: 0,
    orden_descripcion: 'Todo Perfecto :D',
    orden_cliente: '',
    orden_lote_cliente: '',
    orden_fecha_produccion: '',
    orden_fecha_juliana: '',
    orden_talla_real: '',
    orden_talla_marcada: '',
    orden_microlote: '',
    orden_total_master: 0,
    orden_total_libras: 0,
    talla_id: 0,
    orden_estado: 'pendiente'
  };

  constructor(
    public servG: GeneralService,
    private servOrdenes: OrdenesService,
    private servTallas: TallasService,
    private route: ActivatedRoute,
    private loading: LoadingController,
    private socketService: SocketService
  ) {
    this.id = this.route.snapshot.params['id'] ? +this.route.snapshot.params['id'] : 0;
  }

  ngOnInit() {
    this.cargarListas();
  }

  ionViewWillEnter() {
    if (this.id > 0) {
      this.cargarOrden();
    }
  }

  async cargarListas() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servTallas.fun_listarTallas().subscribe(
      (res: any) => {
        this.listaTallas = res;
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar tallas', 'danger');
      }
    );
  }

  async cargarOrden() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servOrdenes.fun_OrdenesxId(this.id).subscribe(
      (res: any) => {
        this.objOrden = res;
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar orden', 'danger');
        this.servG.irA('/m6-op-listar-ordenes');
      }
    );
  }

  async Grabar() {
    if (!this.objOrden.orden_cliente.trim()) {
      this.servG.fun_Mensaje('Cliente requerido', 'warning');
      return;
    }
    if (!this.objOrden.orden_fecha_produccion.trim()) {
      this.servG.fun_Mensaje('Fecha de producción requerida', 'warning');
      return;
    }
    if (this.objOrden.talla_id <= 0) {
      this.servG.fun_Mensaje('Talla requerida', 'warning');
      return;
    }
    if (this.objOrden.orden_total_master <= 0) {
      this.servG.fun_Mensaje('Total master debe ser > 0', 'warning');
      return;
    }

    const l = await this.loading.create({ message: 'Guardando...' });
    l.present();
    this.servOrdenes.GrabarOrden(this.objOrden).subscribe(
      (res: any) => {
        l.dismiss();
        this.servG.fun_Mensaje('Orden guardada con éxito');
        this.socketService.emit('orden_nueva', res);
        this.servG.irA('/m6-op-listar-ordenes');
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al guardar', 'danger');
      }
    );
  }

}
