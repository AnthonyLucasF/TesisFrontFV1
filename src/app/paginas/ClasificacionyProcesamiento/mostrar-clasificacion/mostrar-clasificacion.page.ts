/* import { Component, OnInit } from '@angular/core';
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
import { ClasificacionService } from 'src/app/servicios/clasificacion.service';

@Component({
  selector: 'app-mostrar-clasificacion',
  templateUrl: './mostrar-clasificacion.page.html',
  styleUrls: ['./mostrar-clasificacion.page.scss'],
  standalone: true,
  imports: [
    IonButton, IonIcon, IonItemSliding, IonList,
    IonLabel, IonItem, IonBackButton, IonButtons,
    IonContent, IonHeader, IonTitle, IonToolbar,
    CommonModule, FormsModule
  ]
})
export class MostrarClasificacionPage implements OnInit {

  listaLotes: any[] = [];

  constructor(
    public servG: GeneralService,
    private loading: LoadingController,
    private servLotes: LotesService,
    private servClasificacion: ClasificacionService,
    private alert: AlertController,
    private toastCtrl: ToastController
  ) { }

  ngOnInit() {
  }

  async ionViewWillEnter() {
    await this.cargarLotes();
  }

  irADetalle(lote_id: number) {
    this.servG.irA(`/mostrar-clasificacion-detalle/${lote_id}`);
  }

  fun_nuevaClasificacion() {
    this.servG.irA('/registrar-clasificacion');
  }

  fun_nuevaClasificacionPorLote(lote_id: number) {
    this.servG.irA(`/registrar-clasificacion?nuevo=1&lote_id=${lote_id}`);
  }

  fun_irAClasificacionesPorLote(lote_id: number) {
    this.servG.irA(`/mostrar-clasificacion-detalle/${lote_id}`);
  }


  async cargarLotes() {
    const loading = await this.loading.create();
    await loading.present();

    try {
      const [lotes, clasificaciones] = await Promise.all([
        this.servLotes.fun_listarLotes().toPromise(),
        this.servClasificacion.fun_listarClasificacion().toPromise()
      ]);

      const lotesConClasificacionUnica: any[] = [];

      for (const clasif of clasificaciones) {
        const yaAgregado = lotesConClasificacionUnica.find((l: any) => l.lote_id === clasif.lote_id);
        const lote = lotes.find((l: any) => l.lote_id === clasif.lote_id);

        if (lote && !yaAgregado) {
          lote.clasificacion_codigo = clasif.clasificacion_codigo || 'Sin código';
          lotesConClasificacionUnica.push(lote);
        }
      }

      this.listaLotes = lotesConClasificacionUnica;
    } catch (error) {
      this.servG.fun_Mensaje("Error al cargar los lotes con clasificación", 'danger');
    } finally {
      loading.dismiss();
    }
  }

} */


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
import { ClasificacionService } from 'src/app/servicios/clasificacion.service';

@Component({
  selector: 'app-mostrar-clasificacion',
  templateUrl: './mostrar-clasificacion.page.html',
  styleUrls: ['./mostrar-clasificacion.page.scss'],
  standalone: true,
  imports: [
    IonButton, IonIcon, IonItemSliding, IonList,
    IonLabel, IonItem, IonBackButton, IonButtons,
    IonContent, IonHeader, IonTitle, IonToolbar,
    CommonModule, FormsModule
  ]
})
export class MostrarClasificacionPage implements OnInit {

  listaLotes: any[] = [];

  constructor(
    public servG: GeneralService,
    private loading: LoadingController,
    private servLotes: LotesService,
    private servClasificacion: ClasificacionService,
    private alert: AlertController,
    private toastCtrl: ToastController
  ) { }

  ngOnInit() { }

  async ionViewWillEnter() {
    await this.cargarLotes();
  }

  async cargarLotes() {
    const loading = await this.loading.create({ message: 'Cargando clasificaciones...' });
    await loading.present();

    try {
      const [lotes, clasificaciones] = await Promise.all([
        this.servLotes.fun_listarLotes().toPromise(),
        this.servClasificacion.fun_listarClasificacion().toPromise()
      ]);

      const lotesConClasificacionUnica: any[] = [];

      for (const clasif of clasificaciones) {
        const yaAgregado = lotesConClasificacionUnica.find((l: any) => l.lote_id === clasif.lote_id);
        const lote = lotes.find((l: any) => l.lote_id === clasif.lote_id);

        if (lote && !yaAgregado) {
          lote.clasificacion_codigo = clasif.clasificacion_codigo || 'Sin código';
          lote.lote_fecha_ingreso = clasif.clasificacion_coche_fecha;
          lote.lote_hora_ingreso = clasif.clasificacion_coche_hora;
          lote.lote_proveedor_nombre = clasif.proveedor_nombre;
          lotesConClasificacionUnica.push(lote);
        }
      }

      // Ordenar por fecha más reciente primero (opcional)
      this.listaLotes = lotesConClasificacionUnica.sort((a, b) =>
        new Date(b.lote_fecha_ingreso).getTime() - new Date(a.lote_fecha_ingreso).getTime()
      );

    } catch (error) {
      this.servG.fun_Mensaje("Error al cargar los lotes con clasificación", 'danger');
    } finally {
      loading.dismiss();
    }
  }

  fun_irAClasificacionesPorLote(lote_id: number) {
    this.servG.irA(`/mostrar-clasificacion-detalle/${lote_id}`);
  }

  fun_nuevaClasificacion() {
    this.servG.irA('/registrar-clasificacion');
  }

  fun_nuevaClasificacionPorLote(lote_id: number) {
    this.servG.irA(`/registrar-clasificacion?nuevo=1&lote_id=${lote_id}`);
  }

}
