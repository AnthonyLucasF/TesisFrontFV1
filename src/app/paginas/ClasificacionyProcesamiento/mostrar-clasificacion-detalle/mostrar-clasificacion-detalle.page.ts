/* import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import {
  IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton,
  IonItem, IonLabel, IonItemOption, IonItemOptions, IonIcon, IonItemSliding
} from '@ionic/angular/standalone';

import { AlertController, LoadingController } from '@ionic/angular';
import { GeneralService } from 'src/app/servicios/general.service';
import { LotesService } from 'src/app/servicios/lotes.service';
import { ClasificacionService } from 'src/app/servicios/clasificacion.service';

@Component({
  selector: 'app-mostrar-clasificacion-detalle',
  templateUrl: './mostrar-clasificacion-detalle.page.html',
  styleUrls: ['./mostrar-clasificacion-detalle.page.scss'],
  standalone: true,
  imports: [IonItemSliding, IonIcon, IonItemOptions, IonItemOption,
    IonLabel, IonItem, IonBackButton, IonButtons,
    IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class MostrarClasificacionDetallePage implements OnInit {

  idLote: number = 0;
  listaClasificacion: any[] = [];
  codigoLote: string = '';

  constructor(
    private route: ActivatedRoute,
    private servLotes: LotesService,
    private servClasificacion: ClasificacionService,
    private servG: GeneralService,
    private alert: AlertController,
    private loading: LoadingController
  ) { }

  ngOnInit() {
    this.idLote = parseInt(this.route.snapshot.paramMap.get('id') || '0', 10);
    if (this.idLote > 0) {
      this.cargarClasificacionesDelLote();
      this.obtenerCodigoLote();
    }
  }

  async ionViewWillEnter() {
    // Aquí puedes cargar otros datos si lo necesitas luego
  }

  async cargarClasificacionesDelLote() {
    const l = await this.loading.create();
    await l.present();

    this.servClasificacion.fun_listarClasificacion().subscribe(
      (todos: any[]) => {
        this.listaClasificacion = todos.filter(c => c.lote_id === this.idLote);
        l.dismiss();
      },
      (_) => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al cargar clasificaciones del lote", "danger");
      }
    );
  }

  obtenerCodigoLote() {
    this.servLotes.fun_listarLotes().subscribe(
      (lotes: any[]) => {
        const lote = lotes.find(l => l.lote_id === this.idLote);
        this.codigoLote = lote ? lote.lote_codigo : 'Desconocido';
      },
      (_) => {
        this.codigoLote = 'Desconocido';
      }
    );
  }

  async fun_editar(clasificacion_id: number, ionItemSliding: any) {
    ionItemSliding.close();
    this.servG.irA('/registrar-clasificacion/' + clasificacion_id);
  }

  async fun_eliminar(clasificacion: any, ionItemSliding: any) {
    ionItemSliding.close();

    const alert = await this.alert.create({
      header: 'Confirmación',
      message: `¿Desea eliminar la clasificación [ID: ${clasificacion.clasificacion_id}]?`,
      buttons: [
        {
          text: 'Sí',
          handler: async () => {
            const l = await this.loading.create({ message: 'Eliminando...' });
            await l.present();

            this.servClasificacion.Clasificacion_Borrar(clasificacion.clasificacion_id).subscribe(
              () => {
                l.dismiss();
                this.servG.fun_Mensaje("Clasificación eliminada");
                this.cargarClasificacionesDelLote();
              },
              () => {
                l.dismiss();
                this.servG.fun_Mensaje("Error al eliminar la clasificación", "danger");
              }
            );
          }
        },
        { text: 'No', role: 'cancel' }
      ]
    });

    await alert.present();
  }

}
 */

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import {
  IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton,
  IonItem, IonLabel, IonItemOption, IonItemOptions, IonIcon, IonItemSliding
} from '@ionic/angular/standalone';

import { AlertController, LoadingController } from '@ionic/angular';
import { GeneralService } from 'src/app/servicios/general.service';
import { LotesService } from 'src/app/servicios/lotes.service';
import { ClasificacionService } from 'src/app/servicios/clasificacion.service';

@Component({
  selector: 'app-mostrar-clasificacion-detalle',
  templateUrl: './mostrar-clasificacion-detalle.page.html',
  styleUrls: ['./mostrar-clasificacion-detalle.page.scss'],
  standalone: true,
  imports: [
    IonItemSliding, IonIcon, IonItemOptions, IonItemOption,
    IonLabel, IonItem, IonBackButton, IonButtons,
    IonContent, IonHeader, IonTitle, IonToolbar,
    CommonModule, FormsModule
  ]
})
export class MostrarClasificacionDetallePage implements OnInit {

  idLote: number = 0;
  codigoLote: string = '';
  listaClasificacion: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private servLotes: LotesService,
    private servClasificacion: ClasificacionService,
    private servG: GeneralService,
    private alert: AlertController,
    private loading: LoadingController
  ) { }

  ngOnInit() {
    this.idLote = parseInt(this.route.snapshot.paramMap.get('id') || '0', 10);
    if (this.idLote > 0) {
      this.obtenerCodigoLote();
      this.cargarClasificacionesDelLote();
    }
  }

  async cargarClasificacionesDelLote() {
    const loading = await this.loading.create({ message: 'Cargando clasificaciones...' });
    await loading.present();

    try {
      const clasificaciones = await this.servClasificacion.fun_listarClasificacion().toPromise();
      this.listaClasificacion = clasificaciones.filter((c:any) => c.lote_id === this.idLote);
    } catch (error) {
      this.servG.fun_Mensaje("Error al cargar clasificaciones del lote", "danger");
    } finally {
      loading.dismiss();
    }
  }

  obtenerCodigoLote() {
    this.servLotes.fun_listarLotes().subscribe(
      (lotes: any[]) => {
        const lote = lotes.find(l => l.lote_id === this.idLote);
        this.codigoLote = lote?.lote_codigo || 'Desconocido';
      },
      () => {
        this.codigoLote = 'Desconocido';
      }
    );
  }

  fun_editar(clasificacion_id: number, ionItemSliding: any) {
    ionItemSliding.close();
    this.servG.irA('/registrar-clasificacion/' + clasificacion_id);
  }

  async fun_eliminar(clasificacion: any, ionItemSliding: any) {
    ionItemSliding.close();

    const alert = await this.alert.create({
      header: 'Confirmación',
      message: `¿Desea eliminar la clasificación [ID: ${clasificacion.clasificacion_id}]?`,
      buttons: [
        {
          text: 'Sí',
          handler: async () => {
            const loading = await this.loading.create({ message: 'Eliminando...' });
            await loading.present();

            this.servClasificacion.Clasificacion_Borrar(clasificacion.clasificacion_id).subscribe(
              () => {
                this.servG.fun_Mensaje("Clasificación eliminada");
                this.cargarClasificacionesDelLote();
                loading.dismiss();
              },
              () => {
                this.servG.fun_Mensaje("Error al eliminar la clasificación", "danger");
                loading.dismiss();
              }
            );
          }
        },
        { text: 'No', role: 'cancel' }
      ]
    });

    await alert.present();
  }

}
