import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton, IonItem, IonLabel, IonList, IonItemSliding, IonIcon, IonButton
} from '@ionic/angular/standalone';

import { AlertController, LoadingController } from '@ionic/angular';
import { ToastController } from '@ionic/angular';
import { GeneralService } from 'src/app/servicios/general.service';
import { DefectosService } from 'src/app/servicios/defectos.service';
import { LotesService } from 'src/app/servicios/lotes.service';

@Component({
  selector: 'app-defectos',
  templateUrl: './defectos.page.html',
  styleUrls: ['./defectos.page.scss'],
  standalone: true,
  imports: [IonButton, IonIcon, IonItemSliding,
    IonList, IonLabel, IonItem, IonBackButton,
    IonButtons, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule
  ]
})
export class DefectosPage implements OnInit {

  listaLotes: any[] = [];

  constructor(
    public servG: GeneralService,
    private loading: LoadingController,
    private servDefectos: DefectosService,
    private servLotes: LotesService,
    private alert: AlertController,
    private toastCtrl: ToastController
  ) { }

  ngOnInit() { }

  async ionViewWillEnter() {
    await this.cargarLotesConDefectos();
  }

  fun_irADefectosPorLote(lote_id: number) {
    this.servG.irA(`/defectos-lotes/${lote_id}`);
  }

/*   async cargarLotesConDefectos() {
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
  } */

  irADetalle(lote_id: number) {
    this.servG.irA(`/defectos-lotes/${lote_id}`);
  }

  /*   fun_editar(id: any, ionItemSliding: any) {
      ionItemSliding.close();
      this.servG.irA('/defecto/' + id); // Aquí puede ser editar desde /defecto
    } */



  fun_nuevoDefecto() {
    this.servG.irA('/defecto'); // ir a formulario nuevo
  }

  fun_nuevoDefectoPorLote(lote_id: number) {
    this.servG.irA(`/defecto?nuevo=1&lote_id=${lote_id}`);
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

      for (const def of defectos) {
        const yaAgregado = lotesConDefectosUnicos.find((l: any) => l.lote_id === def.lote_id);
        const lote = lotes.find((l: any) => l.lote_id === def.lote_id);

        if (lote && !yaAgregado) {
          lote.defectos_codigo = def.defectos_codigo || 'Sin código'; // Si no existe, se muestra texto por defecto
          lotesConDefectosUnicos.push(lote);
        }
      }

      this.listaLotes = lotesConDefectosUnicos;
    } catch (error) {
      this.servG.fun_Mensaje("Error al cargar los lotes con defectos", 'danger');
    } finally {
      loading.dismiss();
    }
  }


}
