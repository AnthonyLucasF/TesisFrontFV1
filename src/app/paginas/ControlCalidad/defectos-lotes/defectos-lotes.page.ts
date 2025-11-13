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
import { DefectosService } from 'src/app/servicios/defectos.service';
import { LotesService } from 'src/app/servicios/lotes.service';

@Component({
  selector: 'app-defectos-lotes',
  templateUrl: './defectos-lotes.page.html',
  styleUrls: ['./defectos-lotes.page.scss'],
  standalone: true,
  imports: [IonItemSliding, IonIcon, IonItemOptions, IonItemOption,
    IonLabel, IonItem, IonBackButton, IonButtons,
    IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule
  ]
})
export class DefectosLotesPage implements OnInit {

  idLote: number = 0;
  listaDefectos: any[] = [];
  listaLotes: any[] = [];
  codigoLote: string = '';

  constructor(
    private route: ActivatedRoute,
    private servDefectos: DefectosService,
    private servLotes: LotesService,
    private servG: GeneralService,
    private alert: AlertController,
    private loading: LoadingController
  ) { }

  ngOnInit() {
    this.idLote = parseInt(this.route.snapshot.paramMap.get('id') || '0', 10);
    this.cargarDefectosDelLote();
    this.obtenerCodigoLote();
  }

  async ionViewWillEnter() {
    await this.cargarLotesConDefectos();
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

  async fun_editar(defectos_id: number, ionItemSliding: any) {
    ionItemSliding.close();

    /*     const defectos = await this.servDefectos.fun_listarDefectos().toPromise();
        const defecto = defectos.find((d: any) => d.lote_id === lote_id);
    
        if (defecto) {
          this.servG.irA('/defecto/' + defecto.defectos_id);
        } else {
          this.servG.fun_Mensaje('No se encontró defecto asociado al lote', 'warning');
        } */

    this.servG.irA('/defecto/' + defectos_id);
  }

  /*   async fun_eliminar(lote: any, ionItemSliding: any) {
      ionItemSliding.close();
      const alert = await this.alert.create({
        header: 'Confirmación',
        message: `¿Desea eliminar todos los defectos del lote [${lote.lote_codigo}]?`,
        buttons: [
          {
            text: 'Sí',
            handler: async () => {
              const l = await this.loading.create({ message: 'Borrando...' });
              l.present();
  
              this.servDefectos.fun_listarDefectos().subscribe(defectos => {
                const relacionados = defectos.filter((d: any) => d.lote_id === lote.lote_id);
                relacionados.forEach((d: any) => {
                  this.servDefectos.Defectos_Borrar(d.defectos_id).subscribe();
                });
                l.dismiss();
                this.servG.fun_Mensaje("Defectos eliminados");
                this.cargarLotesConDefectos();
              });
            }
          },
          { text: 'No', role: 'cancel' }
        ]
      });
      alert.present();
    } */

  async fun_eliminar(defecto: any, ionItemSliding: any) {
    ionItemSliding.close();

    const alert = await this.alert.create({
      header: 'Confirmación',
      message: `¿Desea eliminar el defecto [ID: ${defecto.defectos_id}]?`,
      buttons: [
        {
          text: 'Sí',
          handler: async () => {
            const l = await this.loading.create({ message: 'Borrando...' });
            l.present();

            this.servDefectos.Defectos_Borrar(defecto.defectos_id).subscribe(
              (_) => {
                l.dismiss();
                this.servG.fun_Mensaje("Defecto eliminado");
                this.cargarDefectosDelLote();
              },
              (_) => {
                l.dismiss();
                this.servG.fun_Mensaje("Error al eliminar el defecto", "danger");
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
