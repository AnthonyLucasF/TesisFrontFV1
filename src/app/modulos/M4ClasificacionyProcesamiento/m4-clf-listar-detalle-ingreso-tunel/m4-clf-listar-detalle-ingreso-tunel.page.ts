/* import { Component, OnInit } from '@angular/core';
import { IonicModule, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { ClasificacionService } from 'src/app/servicios/clasificacion.service';
import { LiquidacionService } from 'src/app/servicios/liquidacion.service';
import { LoadingController } from '@ionic/angular';
import { SocketService } from 'src/app/servicios/socket.service';

@Component({
  selector: 'app-m4-clf-listar-detalle-ingreso-tunel',
  templateUrl: './m4-clf-listar-detalle-ingreso-tunel.page.html',
  styleUrls: ['./m4-clf-listar-detalle-ingreso-tunel.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M4ClfListarDetalleIngresoTunelPage implements OnInit {

  objIngreso: any = {};

  constructor(
    public servG: GeneralService,
    private servClasificacion: ClasificacionService,
    private servLiquidacion: LiquidacionService,
    private route: ActivatedRoute,
    private alert: AlertController,
    private loading: LoadingController,
    private socketService: SocketService
  ) { }

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.cargarIngreso(id);
  }

  async cargarIngreso(id: number) {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servClasificacion.fun_ClasificacionxId(id).subscribe(
      (res: any) => {
        this.objIngreso = res;
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar ingreso', 'danger');
        this.servG.irA('/m4-clf-listar-ingreso-tunel');
      }
    );
  }

  editar() {
    this.servG.irA(`/m4-clf-registrar-ingreso-tunel/${this.objIngreso.clasificacion_id}`);
  }

  async eliminar() {
    const alert = await this.alert.create({
      header: 'Confirmar',
      message: `¿Eliminar ingreso ID ${this.objIngreso.clasificacion_id}?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Sí',
          handler: async () => {
            const l = await this.loading.create({ message: 'Eliminando...' });
            l.present();
            this.servClasificacion.Clasificacion_Borrar(this.objIngreso.clasificacion_id).subscribe(
              () => {
                l.dismiss();
                this.socketService.emit('ingreso_tunel_eliminado', { clasificacion_id: this.objIngreso.clasificacion_id });
                this.servG.fun_Mensaje('Eliminado con éxito');
                this.servG.irA('/m4-clf-listar-ingreso-tunel');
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

  async generarLiquidacion() {
    const l = await this.loading.create({ message: 'Generando Liquidación...' });
    l.present();
    this.servLiquidacion.postLiquidacion({ clasificacion_id: this.objIngreso.clasificacion_id }).subscribe(
      (res: any) => {
        l.dismiss();
        this.servG.fun_Mensaje(res.message, 'success');
        this.socketService.emit('liquidacion_generada', res);
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al generar liquidación', 'danger');
      }
    );
  }

}
 */


import { Component, OnInit } from '@angular/core';
import { IonicModule, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { LiquidacionService } from 'src/app/servicios/liquidacion.service';
import { LoadingController } from '@ionic/angular';
import { SocketService } from 'src/app/servicios/socket.service';
import { IngresotunelService } from 'src/app/servicios/ingresotunel.service';

@Component({
  selector: 'app-m4-clf-listar-detalle-ingreso-tunel',
  templateUrl: './m4-clf-listar-detalle-ingreso-tunel.page.html',
  styleUrls: ['./m4-clf-listar-detalle-ingreso-tunel.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M4ClfListarDetalleIngresoTunelPage implements OnInit {

  objIngreso: any = {};

  constructor(
    public servG: GeneralService,
    private servIngreso: IngresotunelService,
    private servLiquidacion: LiquidacionService,
    private route: ActivatedRoute,
    private alert: AlertController,
    private loading: LoadingController,
    private socketService: SocketService
  ) { }

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.cargarIngreso(id);
  }

  async cargarIngreso(id: number) {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servIngreso.fun_IngresoTunelxId(id).subscribe(
      (res: any) => {
        this.objIngreso = res;
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar ingreso', 'danger');
        this.servG.irA('/m4-clf-listar-ingreso-tunel');
      }
    );
  }

  editar() {
    this.servG.irA(`/m4-clf-registrar-ingreso-tunel/${this.objIngreso.ingresotunel_id}`);
  }

  async eliminar() {
    const alert = await this.alert.create({
      header: 'Confirmar',
      message: `¿Eliminar ingreso ID ${this.objIngreso.ingresotunel_id}?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Sí',
          handler: async () => {
            const l = await this.loading.create({ message: 'Eliminando...' });
            l.present();
            this.servIngreso.IngresoTunel_Borrar(this.objIngreso.ingresotunel_id).subscribe(
              () => {
                l.dismiss();
                this.socketService.emit('ingreso_tunel_eliminado', { ingresotunel_id: this.objIngreso.ingresotunel_id });
                this.servG.fun_Mensaje('Eliminado con éxito');
                this.servG.irA('/m4-clf-listar-ingreso-tunel');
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

  async generarLiquidacion() {
    const l = await this.loading.create({ message: 'Generando Liquidación...' });
    l.present();
    this.servLiquidacion.postLiquidacion({ ingresotunel_id: this.objIngreso.ingresotunel_id }).subscribe(
      (res: any) => {
        l.dismiss();
        this.servG.fun_Mensaje(res.message, 'success');
        this.socketService.emit('liquidacion_generada', res);
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al generar liquidación', 'danger');
      }
    );
  }

}