import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton, IonItem, IonLabel, IonList, IonItemSliding, IonIcon, IonButton } from '@ionic/angular/standalone';

import { AlertController, LoadingController } from '@ionic/angular';
import { ToastController } from '@ionic/angular';
import { GeneralService } from 'src/app/servicios/general.service';
import { DefectosService } from 'src/app/servicios/defectos.service';
import { ControlCalidadService } from 'src/app/servicios/control-calidad.service';
import { LotesService } from 'src/app/servicios/lotes.service';

@Component({
  selector: 'app-mostrar-analisis',
  templateUrl: './mostrar-analisis.page.html',
  styleUrls: ['./mostrar-analisis.page.scss'],
  standalone: true,
  imports: [IonButton, IonIcon, IonItemSliding,
    IonList, IonLabel, IonItem, IonBackButton,
    IonButtons, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class MostrarAnalisisPage implements OnInit {

  listaLotes: any[] = [];

  constructor(
    public servG: GeneralService,
    private loading: LoadingController,
    private servDefectos: DefectosService,
    private servControlCalidad: ControlCalidadService,
    private servLotes: LotesService,
    private alert: AlertController,
    private toastCtrl: ToastController
  ) { }

  ngOnInit() {
  }

  async ionViewWillEnter() {
    await this.cargarLotesConDefectos();
  }

  fun_irAControlPorLote(lote_id: number) {
    this.servG.irA(`/defectos-lotes/${lote_id}`);
  }

  /* async cargarLotesConDefectos() {
    const loading = await this.loading.create();
    await loading.present();
  
    try {
      const [lotes, defectos, controles] = await Promise.all([
        this.servLotes.fun_listarLotes().toPromise(),
        this.servDefectos.fun_listarDefectos().toPromise(),
        this.servControlCalidad.fun_listarControlCalidad().toPromise()
      ]);
  
      const lotesFiltrados: any[] = [];
  
      for (const def of defectos) {
        const existeControl = controles.find((ctrl: any) => ctrl.lote_id === def.lote_id);
        const yaAgregado = lotesFiltrados.find((l: any) => l.lote_id === def.lote_id);
  
        if (existeControl && !yaAgregado) {
          const lote = lotes.find((l: any) => l.lote_id === def.lote_id);
          if (lote) lotesFiltrados.push(lote);
        }
      }
  
      this.listaLotes = lotesFiltrados;
    } catch (error) {
      this.servG.fun_Mensaje("Error al cargar los análisis", 'danger');
    } finally {
      loading.dismiss();
    }
  } */

  irADetalle(lote_id: number) {
    this.servG.irA(`/mostrar-analisis-detalle/${lote_id}`);
  }

  fun_nuevoControl() {
    this.servG.irA('/registrar-analisis'); // ir a formulario nuevo
  }

  fun_nuevoControlPorLote(lote_id: number) {
    this.servG.irA(`/registrar-analisis?nuevo=1&lote_id=${lote_id}`);
  }


  async cargarLotesConDefectos() {
    const loading = await this.loading.create();
    await loading.present();

    try {
      const [lotes, defectos, controles] = await Promise.all([
        this.servLotes.fun_listarLotes().toPromise(),
        this.servDefectos.fun_listarDefectos().toPromise(),
        this.servControlCalidad.fun_listarControlCalidad().toPromise()
      ]);

      const lotesFiltrados: any[] = [];

      for (const def of defectos) {
        const control = controles.find((ctrl: any) => ctrl.lote_id === def.lote_id);
        const yaAgregado = lotesFiltrados.find((l: any) => l.lote_id === def.lote_id);

        if (control && !yaAgregado) {
          const lote = lotes.find((l: any) => l.lote_id === def.lote_id);
          if (lote) {
            lote.c_calidad_codigo = control.c_calidad_codigo || 'No asignado';
            lotesFiltrados.push(lote);
          }
        }
      }

      this.listaLotes = lotesFiltrados;
    } catch (error) {
      this.servG.fun_Mensaje("Error al cargar los análisis", 'danger');
    } finally {
      loading.dismiss();
    }
  }

}
