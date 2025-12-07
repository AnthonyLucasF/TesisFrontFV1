import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonHeader, IonTitle, IonToolbar,
  IonButtons, IonBackButton, IonItem, IonLabel,
  IonList, IonItemSliding, IonIcon, IonButton
} from '@ionic/angular/standalone';

import { LoadingController, AlertController, ToastController } from '@ionic/angular';
import { GeneralService } from 'src/app/servicios/general.service';
import { LotesService } from 'src/app/servicios/lotes.service';
import { MasterizadoService } from 'src/app/servicios/masterizado.service';
import { ClasificacionService } from 'src/app/servicios/clasificacion.service';

@Component({
  selector: 'app-mostrar-masterizado',
  templateUrl: './mostrar-masterizado.page.html',
  styleUrls: ['./mostrar-masterizado.page.scss'],
  standalone: true,
  imports: [IonLabel, IonItem, IonItemSliding, IonList, IonButton, IonIcon, IonBackButton, IonButtons, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class MostrarMasterizadoPage implements OnInit {

  listaLotes: any[] = [];

  constructor(
    public servG: GeneralService,
    private loading: LoadingController,
    private servLotes: LotesService,
    private servClasificacion: ClasificacionService,
    //private servMasterizado: MasterizadoService,
    private alert: AlertController,
    private toastCtrl: ToastController
  ) { }

  ngOnInit() { }

  async ionViewWillEnter() {
    await this.cargarLotes();
  }

  async cargarLotes() {
/*     const loading = await this.loading.create({ message: 'Cargando masterizados...' });
    await loading.present();

    try {
      const [lotes, clasificaciones, masterizados] = await Promise.all([
        this.servLotes.fun_listarLotes().toPromise(),
        this.servClasificacion.fun_listarClasificacion().toPromise(),
        this.servMasterizado.fun_listarMasterizado().toPromise()
      ]);

      const lotesConMasterizado: any[] = [];

      for (const mast of masterizados) {
        const yaAgregado = lotesConMasterizado.find((l: any) => l.lote_id === mast.lote_id);
        const lote = lotes.find((l: any) => l.lote_id === mast.lote_id);
        const clasif = clasificaciones.find((c: any) => c.clasificacion_id === mast.clasificacion_id);

        if (lote && clasif && !yaAgregado) {
          lote.clasificacion_codigo = clasif.clasificacion_codigo || 'Sin código';
          lote.lote_fecha_ingreso = clasif.clasificacion_coche_fecha;
          lote.lote_hora_ingreso = clasif.clasificacion_coche_hora;
          lote.lote_proveedor_nombre = clasif.proveedor_nombre;
          lotesConMasterizado.push(lote);
        }
      }

      this.listaLotes = lotesConMasterizado.sort((a, b) =>
        new Date(b.lote_fecha_ingreso).getTime() - new Date(a.lote_fecha_ingreso).getTime()
      );

    } catch (error) {
      this.servG.fun_Mensaje("Error al cargar los lotes con masterizado", 'danger');
    } finally {
      loading.dismiss();
    } */
  }

  fun_irAMasterizadosPorLote(lote_id: number) {
    this.servG.irA(`/mostrar-masterizado-detalle/${lote_id}`);
  }

  fun_nuevoMasterizado() {
    this.servG.irA('/registrar-masterizado');
  }

  fun_nuevoMasterizadoPorLote(lote_id: number) {
    this.servG.irA(`/registrar-masterizado?nuevo=1&lote_id=${lote_id}`);
  }
}
