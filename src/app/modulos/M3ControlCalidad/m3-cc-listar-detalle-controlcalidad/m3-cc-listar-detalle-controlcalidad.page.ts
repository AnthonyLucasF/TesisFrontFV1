import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { ControlCalidadService } from 'src/app/servicios/control-calidad.service';
import { LoadingController, AlertController } from '@ionic/angular';
import { SocketService } from 'src/app/servicios/socket.service';

@Component({
  selector: 'app-m3-cc-listar-detalle-controlcalidad',
  templateUrl: './m3-cc-listar-detalle-controlcalidad.page.html',
  styleUrls: ['./m3-cc-listar-detalle-controlcalidad.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M3CcListarDetalleControlcalidadPage implements OnInit {

  objControlCalidad: any = {
    c_calidad_id: 0,
    usuario_id: 0,
    lote_id: 0,
    tipo_id: 0,
    clase_id: 0,
    c_calidad_hora_control: "",
    c_calidad_talla_real: "",
    c_calidad_talla_marcada: "",
    c_calidad_peso_bruto: 0,
    c_calidad_peso_neto: 0,
    c_calidad_cuenta_x_libra: 0,
    c_calidad_total: 0,
    c_calidad_uniformidad: "",
    c_calidad_olor: "",
    c_calidad_sabor: "",
    c_calidad_observaciones: "",
    defectos_id: 0,
    c_calidad_codigo: ""
  };

  constructor(
    public servG: GeneralService,
    private servControlCalidad: ControlCalidadService,
    private route: ActivatedRoute,
    private loading: LoadingController,
    private alert: AlertController,
    private socketService: SocketService
  ) { }

  ngOnInit() {
    // Listener WS para refresh si actualizado
    this.socketService.listen('control_calidad_actualizado').subscribe(() => this.cargarDetalle(this.route.snapshot.params['id']));
  }

  ionViewWillEnter() {
    const id = this.route.snapshot.params['id'];
    this.cargarDetalle(id);
  }

  /*   async cargarDetalle(id: number) {
      const l = await this.loading.create({ message: 'Cargando...' });
      l.present();
      this.servControlCalidad.fun_ControlCalidadxId(id).subscribe(
        (res: any) => {
          this.objControlCalidad = res;
          l.dismiss();
        },
        (err) => {
          l.dismiss();
          this.servG.fun_Mensaje('Error al cargar detalle', 'danger');
          this.servG.irA('/m3-cc-listar-controlcalidad');
        }
      );
    } */

  async cargarDetalle(id: number) {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servControlCalidad.fun_ControlCalidadxId(id).subscribe(
      (res: any) => {
        if (res.message) { // Handle no encontrado
          l.dismiss();
          this.servG.fun_Mensaje(res.message, 'danger');
          this.servG.irA('/m3-cc-listar-controlcalidad');
          return;
        }
        this.objControlCalidad = res;
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar detalle', 'danger');
        this.servG.irA('/m3-cc-listar-controlcalidad');
      }
    );
  }

  editar() {
    this.servG.irA(`/m3-cc-registrar-controlcalidad/${this.objControlCalidad.c_calidad_id}`);
  }

  async eliminar() {
    const alert = await this.alert.create({
      header: 'Confirmar',
      message: `¿Eliminar análisis ID ${this.objControlCalidad.c_calidad_id}?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Sí',
          handler: async () => {
            const l = await this.loading.create({ message: 'Eliminando...' });
            l.present();
            this.servControlCalidad.ControlCalidad_Borrar(this.objControlCalidad.c_calidad_id).subscribe(
              () => {
                l.dismiss();
                this.servG.fun_Mensaje('Eliminado con éxito');
                this.servG.irA('/m3-cc-listar-controlcalidad');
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