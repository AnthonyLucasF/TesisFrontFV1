// src/app/m3-df-listar-detalle-defectos/m3-df-listar-detalle-defectos.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { DefectosService } from 'src/app/servicios/defectos.service';
import { LoadingController, AlertController } from '@ionic/angular';
import { SocketService } from 'src/app/servicios/socket.service';

@Component({
  selector: 'app-m3-df-listar-detalle-defectos',
  templateUrl: './m3-df-listar-detalle-defectos.page.html',
  styleUrls: ['./m3-df-listar-detalle-defectos.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M3DfListarDetalleDefectosPage implements OnInit {

  objDefecto: any = {
    defectos_id: 0,
    defectos_cabeza_roja: 0,
    defectos_cabeza_naranja: 0,
    defectos_cabeza_floja: 0,
    defectos_hepato_reventado: 0,
    defectos_corbata: 0,
    defectos_deformes: 0,
    defectos_deshidratado_leve: 0,
    defectos_deshidratado_moderado: 0,
    defectos_deterioro: 0,
    defectos_rojo: 0,
    defectos_juvenil: 0,
    defectos_flacido: 0,
    defectos_mudado: 0,
    defectos_mal_descabezado: 0,
    defectos_mezclas_de_especies: 0,
    defectos_necrosis_leve: 0,
    defectos_necrosis_moderada: 0,
    defectos_quebrado: 0,
    defectos_pequenios: 0,
    defectos_melanosis: 0,
    defectos_3er_segmento_separado: 0,
    defectos_porcentaje_cascara: 0,
    defectos_porcentaje_intestino: 0,
    defectos_porcentaje_sin_telon: 0,
    defectos_porcentaje_falta_de_corte: 0,
    defectos_porcentaje_corte_profundo: 0,
    defectos_porcentaje_corte_desviado: 0,
    defectos_basura: 0,
    defectos_total_defectos: 0,
    defectos_observaciones: "",
    defectos_acciones_correctivas: "",
    lote_id: 0,
    usuario_id: 0,
    defectos_codigo: ""
  };

  constructor(
    public servG: GeneralService,
    private servDefectos: DefectosService,
    private route: ActivatedRoute,
    private loading: LoadingController,
    private alert: AlertController,
    private socketService: SocketService
  ) { }

  ngOnInit() {
    this.socketService.listen('defecto_actualizado').subscribe(() => this.cargarDetalle(this.route.snapshot.params['id']));
  }

  ionViewWillEnter() {
    const id = this.route.snapshot.params['id'];
    this.cargarDetalle(id);
  }

  async cargarDetalle(id: number) {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servDefectos.fun_DefectosxId(id).subscribe(
      (res: any) => {
        this.objDefecto = res;
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar detalle', 'danger');
        this.servG.irA('/m3-df-listar-defectos');
      }
    );
  }

  editar() {
    this.servG.irA(`/m3-df-registrar-defecto/${this.objDefecto.defectos_id}`);
  }

  async eliminar() {
    const alert = await this.alert.create({
      header: 'Confirmar',
      message: `¿Eliminar defecto código ${this.objDefecto.defectos_codigo}?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Sí',
          handler: async () => {
            const l = await this.loading.create({ message: 'Eliminando...' });
            l.present();
            this.servDefectos.Defectos_Borrar(this.objDefecto.defectos_id).subscribe(
              () => {
                l.dismiss();
                this.socketService.emit('defecto_eliminado', { defectos_id: this.objDefecto.defectos_id });
                this.servG.fun_Mensaje('Eliminado con éxito');
                this.servG.irA('/m3-df-listar-defectos');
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