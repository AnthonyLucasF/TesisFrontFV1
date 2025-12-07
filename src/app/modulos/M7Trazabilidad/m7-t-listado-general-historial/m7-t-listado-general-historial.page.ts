import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonicModule,
  LoadingController
} from '@ionic/angular';

import { GeneralService } from 'src/app/servicios/general.service';
import { LotesService } from 'src/app/servicios/lotes.service';

@Component({
  selector: 'app-m7-t-listado-general-historial',
  templateUrl: './m7-t-listado-general-historial.page.html',
  styleUrls: ['./m7-t-listado-general-historial.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M7TListadoGeneralHistorialPage implements OnInit {

  listaLotes: any[] = [];
  listaFiltrada: any[] = [];
  query: string = '';

  constructor(
    private servG: GeneralService,
    private servLotes: LotesService,
    private loading: LoadingController
  ) { }

  ngOnInit() {
    this.cargarLotes();
  }

  ionViewWillEnter() {
    this.cargarLotes();
  }

  /*   async cargarLotes() {
      const l = await this.loading.create({ message: 'Cargando lotes...' });
      await l.present();
  
      try {
        const res: any = await this.servLotes.fun_listarLotes().toPromise();
        this.listaLotes = Array.isArray(res) ? res : [];
        this.filtrar({ target: { value: this.query } });
      } catch (err) {
        console.error(err);
        this.servG.fun_Mensaje('Error al cargar lotes', 'danger');
      } finally {
        l.dismiss();
      }
    } */

  async cargarLotes() {
    const l = await this.loading.create({ message: 'Cargando lotes...' });
    await l.present();

    try {
      const res: any = await this.servLotes.fun_listarLotesTrazabilidad().toPromise();
      this.listaLotes = Array.isArray(res) ? res : [];
      this.filtrar({ target: { value: this.query } });
    } catch (err) {
      console.error(err);
      this.servG.fun_Mensaje('Error al cargar lotes', 'danger');
    } finally {
      l.dismiss();
    }
  }

  filtrar(event: any) {
    this.query = (event?.target?.value || '').toLowerCase();
    this.listaFiltrada = this.listaLotes.filter(l => {
      const cod = (l.lote_codigo || '').toLowerCase();
      return cod.includes(this.query);
    });
  }

  verHistorial(lote_id: number) {
    if (!lote_id) return;
    this.servG.irA('/m7-t-listar-historial-lote/' + lote_id);
  }
}
