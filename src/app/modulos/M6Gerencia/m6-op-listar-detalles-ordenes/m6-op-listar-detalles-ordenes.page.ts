 import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { OrdenesService } from 'src/app/servicios/ordenes.service';
import { LoadingController, AlertController } from '@ionic/angular';
import { SocketService } from 'src/app/servicios/socket.service';

@Component({
  selector: 'app-m6-op-listar-detalles-ordenes',
  templateUrl: './m6-op-listar-detalles-ordenes.page.html',
  styleUrls: ['./m6-op-listar-detalles-ordenes.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M6OPListarDetallesOrdenesPage implements OnInit {

  objOrden: any = {
    orden_id: 0,
    orden_codigo: '',
    orden_descripcion: '',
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
    talla_descripcion: '',
    orden_estado: 'pendiente',
    orden_libras_pendientes: 0,
    orden_libras_sobrantes: 0   // ⭐ NUEVO
  };

  constructor(
    public servG: GeneralService,
    private servOrdenes: OrdenesService,
    private route: ActivatedRoute,
    private loading: LoadingController,
    private alert: AlertController,
    private socketService: SocketService
  ) { }

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.cargarOrden(id);

    this.socketService.listen('orden_actualizada').subscribe((data: any) => {
      if (data.orden_id === this.objOrden.orden_id) this.cargarOrden(data.orden_id);
    });
    this.socketService.listen('orden_cumplida').subscribe((data: any) => {
      if (data.orden_id === this.objOrden.orden_id) {
        this.servG.fun_Mensaje('Orden cumplida');
        this.cargarOrden(data.orden_id);
      }
    });
  }

  async cargarOrden(id: number) {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servOrdenes.fun_OrdenesxId(id).subscribe(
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

  editar() {
    this.servG.irA(`/m6-op-registrar-orden/${this.objOrden.orden_id}`);
  }

  async eliminar() {
    const alert = await this.alert.create({
      header: 'Confirmar',
      message: `¿Eliminar orden ${this.objOrden.orden_codigo}?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Sí',
          handler: async () => {
            const l = await this.loading.create({ message: 'Eliminando...' });
            l.present();
            this.servOrdenes.Orden_Borrar(this.objOrden.orden_id).subscribe(
              () => {
                l.dismiss();
                this.socketService.emit('orden_eliminada', { orden_id: this.objOrden.orden_id });
                this.servG.fun_Mensaje('Eliminada con éxito');
                this.servG.irA('/m6-op-listar-ordenes');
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
 



