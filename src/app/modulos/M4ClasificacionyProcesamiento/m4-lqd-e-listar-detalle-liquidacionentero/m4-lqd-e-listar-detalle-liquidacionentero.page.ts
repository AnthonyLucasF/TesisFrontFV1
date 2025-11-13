import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { LiquidacionService } from 'src/app/servicios/liquidacion.service';
import { LoadingController, AlertController } from '@ionic/angular';
import { SocketService } from 'src/app/servicios/socket.service';

@Component({
  selector: 'app-m4-lqd-e-listar-detalle-liquidacionentero',
  templateUrl: './m4-lqd-e-listar-detalle-liquidacionentero.page.html',
  styleUrls: ['./m4-lqd-e-listar-detalle-liquidacionentero.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M4LqdEListarDetalleLiquidacionenteroPage implements OnInit {

objLiquidacion: any = {};

  constructor(
    public servG: GeneralService,
    private servLiquidacion: LiquidacionService,
    private route: ActivatedRoute,
    private loading: LoadingController,
    private alert: AlertController,
    private socketService: SocketService
  ) { }

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.cargarLiquidacion(id);
  }

  async cargarLiquidacion(id: number) {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servLiquidacion.fun_LiquidacionxId(id).subscribe(
      (res: any) => {
        this.objLiquidacion = res;
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar liquidación', 'danger');
        this.servG.irA('/m4-lqd-e-listar-liquidacionentero');
      }
    );
  }

  editar() {
    this.servG.irA(`/m4-lqd-e-registrar-liquidacionentero/${this.objLiquidacion.liquidacion_id}`);
  }

  async eliminar() {
    const alert = await this.alert.create({
      header: 'Confirmar',
      message: `¿Eliminar liquidación ID ${this.objLiquidacion.liquidacion_id}?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Sí',
          handler: async () => {
            const l = await this.loading.create({ message: 'Eliminando...' });
            l.present();
            this.servLiquidacion.Liquidacion_Borrar(this.objLiquidacion.liquidacion_id).subscribe(
              () => {
                l.dismiss();
                this.socketService.emit('liquidacion_eliminada', { liquidacion_id: this.objLiquidacion.liquidacion_id });
                this.servG.fun_Mensaje('Eliminada con éxito');
                this.servG.irA('/m4-lqd-e-listar-liquidacionentero');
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
