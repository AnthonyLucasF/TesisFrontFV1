// src/app/m2-l-listar-detalle-lotes/m2-l-listar-detalle-lotes.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { LotesService } from 'src/app/servicios/lotes.service';
import { LoadingController, AlertController } from '@ionic/angular';

@Component({
  selector: 'app-m2-l-listar-detalle-lotes',
  templateUrl: './m2-l-listar-detalle-lotes.page.html',
  styleUrls: ['./m2-l-listar-detalle-lotes.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M2LListarDetalleLotesPage implements OnInit {

  objLote: any = {
    lote_id: 0,
    tipo_id: 0,
    vehiculo_id: 0,
    chofer_id: 0,
    lote_codigo: "",
    lote_fecha_ingreso: "", //Date
    lote_hora_ingreso: "", //Time
    proveedor_id: 0,
    lote_libras_remitidas: 0,
    lote_peso_promedio: 0,
    lote_n_piscina: "",
    lote_n_bines: 0,
    lote_n_gavetas_conicas: 0,
    lote_n_gavetas_caladas: 0,
    lote_n_sacos_hielo: 0,
    lote_n_sacos_metasulfito: 0,
    lote_n_sacos_sal: 0,
    lote_observaciones: "",
    usuario_id: 0
  };

  constructor(
    public servG: GeneralService,
    private servLotes: LotesService,
    private route: ActivatedRoute,
    private loading: LoadingController,
    private alert: AlertController
  ) { }

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.cargarDetalle(id);
  }

  async cargarDetalle(id: number) {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servLotes.fun_LotesxId(id).subscribe(
      (res: any) => {
        this.objLote = res;
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar detalle', 'danger');
        this.servG.irA('/m2-l-listar-lotes');
      }
    );
  }

  editar() {
    this.servG.irA(`/m2-l-registrar-lote/${this.objLote.lote_id}`);
  }

  async eliminar() {
    const alert = await this.alert.create({
      header: 'Confirmar',
      message: `¿Eliminar lote ${this.objLote.lote_codigo}?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Sí',
          handler: async () => {
            const l = await this.loading.create({ message: 'Eliminando...' });
            l.present();
            this.servLotes.Lotes_Borrar(this.objLote.lote_id).subscribe(
              () => {
                l.dismiss();
                this.servG.fun_Mensaje('Eliminado con éxito');
                this.servG.irA('/m2-l-listar-lotes');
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