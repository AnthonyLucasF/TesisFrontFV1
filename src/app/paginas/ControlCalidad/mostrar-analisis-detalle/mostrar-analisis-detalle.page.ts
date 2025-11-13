import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton,
  IonItem, IonLabel, IonItemOption, IonItemOptions, IonIcon, IonItemSliding
} from '@ionic/angular/standalone';

import { AlertController, LoadingController } from '@ionic/angular';
import { GeneralService } from 'src/app/servicios/general.service';
import { DefectosService } from 'src/app/servicios/defectos.service';
import { ControlCalidadService } from 'src/app/servicios/control-calidad.service';
import { LotesService } from 'src/app/servicios/lotes.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-mostrar-analisis-detalle',
  templateUrl: './mostrar-analisis-detalle.page.html',
  styleUrls: ['./mostrar-analisis-detalle.page.scss'],
  standalone: true,
  imports: [IonItemSliding, IonIcon, IonItemOptions, IonItemOption,
    IonLabel, IonItem, IonBackButton, IonButtons,
    IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class MostrarAnalisisDetallePage implements OnInit {

  idLote: number = 0;
  listaDefectos: any[] = [];
  listaControlCalidad: any[] = [];
  listaLotes: any[] = [];
  listaColores: any[] = [];
  codigoLote: string = '';

  constructor(
    private route: ActivatedRoute,
    private servDefectos: DefectosService,
    private servControlCalidad: ControlCalidadService,
    private servLotes: LotesService,
    private servG: GeneralService,
    private alert: AlertController,
    private loading: LoadingController
  ) { }

  ngOnInit() {
    this.idLote = parseInt(this.route.snapshot.paramMap.get('id') || '0', 10);
    this.cargarControlCalidadDelLote();
    this.obtenerCodigoLote();
  }

  async ionViewWillEnter() {
    await this.cargarLotesConDefectos();
  }

  cargarControlCalidadDelLote() {
    this.servControlCalidad.fun_listarControlCalidad().subscribe(
      (todos: any[]) => {
        this.listaControlCalidad = todos.filter(c => c.lote_id === this.idLote);
      },
      (_) => {
        this.servG.fun_Mensaje("Error al cargar análisis del lote", "danger");
      }
    );
  }

  async cargarLotesConDefectos() {
    const loading = await this.loading.create();
    loading.present();

    try {
      const [lotes, defectos] = await Promise.all([
        this.servLotes.fun_listarLotes().toPromise(),
        this.servDefectos.fun_listarDefectos().toPromise()
      ]);

      const lotesConDefectosUnicos: any[] = [];

      defectos.forEach((def: any) => {
        if (!lotesConDefectosUnicos.find((l: any) => l.lote_id === def.lote_id)) {
          const lote = lotes.find((l: any) => l.lote_id === def.lote_id);
          if (lote) {
            lotesConDefectosUnicos.push(lote);
          }
        }
      });

      this.listaLotes = lotesConDefectosUnicos;
    } catch (error) {
      this.servG.fun_Mensaje("Error al cargar los lotes con defectos", 'danger');
    } finally {
      loading.dismiss();
    }
  }

  cargarDefectosDelLote() {
    this.servDefectos.fun_listarDefectos().subscribe(
      (todos: any[]) => {
        this.listaDefectos = todos.filter(d => d.lote_id === this.idLote);
      },
      (_) => {
        this.servG.fun_Mensaje("Error al cargar defectos del lote", "danger");
      }
    );
  }

  obtenerCodigoLote() {
    this.servLotes.fun_listarLotes().subscribe(
      (lotes: any[]) => {
        const lote = lotes.find(l => l.lote_id === this.idLote);
        this.codigoLote = lote ? lote.lote_codigo : 'Desconocido';
      },
      (_) => { this.codigoLote = 'Desconocido'; }
    );
  }

  async fun_editar(c_calidad_id: number, ionItemSliding: any) {
    ionItemSliding.close();
    this.servG.irA('/registrar-analisis/' + c_calidad_id);
  }

  async fun_eliminar(analisis: any, ionItemSliding: any) {
    ionItemSliding.close();

    const alert = await this.alert.create({
      header: 'Confirmación',
      message: `¿Desea eliminar el análisis [ID: ${analisis.c_calidad_id}]?`,
      buttons: [
        {
          text: 'Sí',
          handler: async () => {
            const l = await this.loading.create({ message: 'Borrando...' });
            await l.present();

            this.servControlCalidad.ControlCalidad_Borrar(analisis.c_calidad_id).subscribe(
              (_) => {
                l.dismiss();
                this.servG.fun_Mensaje("Análisis eliminado");
                this.cargarControlCalidadDelLote();
              },
              (_) => {
                l.dismiss();
                this.servG.fun_Mensaje("Error al eliminar análisis", "danger");
              }
            );
          }
        },
        { text: 'No', role: 'cancel' }
      ]
    });

    alert.present();
  }

}
