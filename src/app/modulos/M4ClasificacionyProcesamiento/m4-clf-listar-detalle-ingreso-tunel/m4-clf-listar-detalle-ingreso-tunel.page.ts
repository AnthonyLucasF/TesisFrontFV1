// src/app/modulos/M4ClasificacionyProcesamiento/m4-clf-listar-detalle-ingreso-tunel/m4-clf-listar-detalle-ingreso-tunel.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { IngresotunelService } from 'src/app/servicios/ingresotunel.service';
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

  objIngreso: any = {};   // Objeto principal que usa el HTML
  subtotal: number = 0;
  total: number = 0;
  rendimiento: number = 0;

  tipo: string = '';  // Fix: string 'cola'/'entero'
  loteId: number = 0;

  ingresotunelId: number = 0;

  constructor(
    private route: ActivatedRoute,
    private servIngreso: IngresotunelService,
    public servG: GeneralService,
    private loading: LoadingController,
    private alert: AlertController,
    private socketService: SocketService
  ) { }

  ngOnInit() {
    // Leer ID del ingreso desde la ruta
    this.ingresotunelId = +this.route.snapshot.paramMap.get('id')!;

    // Leer tipo y loteId from queryParams
    this.route.queryParams.subscribe(params => {
      this.tipo = params['tipo'] || '';
      this.loteId = +params['loteId'] || 0;
    });

    this.cargarIngresoDetalle();
  }

  async cargarIngresoDetalle() {
    const l = await this.loading.create({ message: 'Cargando...' });
    await l.present();
    try {
      const res: any = await this.servIngreso.fun_IngresoTunelxId(this.ingresotunelId).toPromise();
      this.objIngreso = res;  // <-- res ya tiene todos los campos planos
      this.calcularTotales();
    } catch (err) {
      this.servG.fun_Mensaje('Error al cargar detalle', 'danger');
    } finally {
      l.dismiss();
    }
  }

  calcularTotales() {
    const nCajas = Number(this.objIngreso.ingresotunel_n_cajas || 0);
    const librasNetas = Number(this.objIngreso.ingresotunel_libras_netas || 0);
    const sobrante = Number(this.objIngreso.ingresotunel_sobrante || 0);
    const basura = Number(this.objIngreso.ingresotunel_basura || 0);

    this.subtotal = librasNetas;
    this.total = librasNetas + sobrante + basura;

    if (this.total > 0) {
      this.rendimiento = ((librasNetas / this.total) * 100);
    } else {
      this.rendimiento = 0;
    }
  }

  editar() {
    this.servG.irA(`/m4-clf-registrar-ingreso-tunel/${this.objIngreso.ingresotunel_id}`);
  }

  async eliminar() {
    const alert = await this.alert.create({
      header: 'Confirmar',
      message: `¿Eliminar Ingreso de Túnel del  ${this.objIngreso.coche_descripcion}?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Sí',
          handler: async () => {
            const l = await this.loading.create({ message: 'Eliminando...' });
            l.present();
            try {
              await this.servIngreso.IngresoTunel_Borrar(this.objIngreso.ingresotunel_id).toPromise();
              this.socketService.emit('ingreso_tunel_eliminado', { ingresotunel_id: this.objIngreso.ingresotunel_id });
              this.servG.fun_Mensaje('Eliminado con éxito');
              this.servG.irA('/m4-clf-listadogeneral-ingreso-tunel');
            } catch (err) {
              this.servG.fun_Mensaje('Error al eliminar', 'danger');
            } finally {
              l.dismiss();
            }
          }
        }
      ]
    });
    await alert.present();
  }

  generarLiquidacion() {
    // Redirect a listado tipo
    this.servG.irA('/m4-clf-listadogeneral-ingreso-tunel-' + this.tipo + '/' + this.loteId);
  }
}