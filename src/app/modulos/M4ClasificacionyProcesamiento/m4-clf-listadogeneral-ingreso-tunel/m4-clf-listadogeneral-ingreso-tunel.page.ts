// src/app/modulos/M4ClasificacionyProcesamiento/m4-clf-listadogeneral-ingreso-tunel/m4-clf-listadogeneral-ingreso-tunel.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeneralService } from 'src/app/servicios/general.service';
import { LotesService } from 'src/app/servicios/lotes.service';
import { LoadingController } from '@ionic/angular';
import { SocketService } from 'src/app/servicios/socket.service';
import { IngresotunelService } from 'src/app/servicios/ingresotunel.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-m4-clf-listadogeneral-ingreso-tunel',
  templateUrl: './m4-clf-listadogeneral-ingreso-tunel.page.html',
  styleUrls: ['./m4-clf-listadogeneral-ingreso-tunel.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M4ClfListadogeneralIngresoTunelPage implements OnInit {

  listaLotes: any[] = [];
  loteId: number = 0;
  listaFiltrada: any[] = [];
  query: string = '';

  constructor(
    private servG: GeneralService,
    private servLotes: LotesService,
    private servIngreso: IngresotunelService,
    private loading: LoadingController,
    private socketService: SocketService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit() {
    this.socketService.listen('ingreso_tunel_nuevo').subscribe(() => this.cargarLotesConIngresos());
    this.socketService.listen('ingreso_tunel_actualizado').subscribe(() => this.cargarLotesConIngresos());
    this.socketService.listen('ingreso_tunel_eliminado').subscribe(() => this.cargarLotesConIngresos());

    this.route.params.subscribe(params => {
      this.loteId = params['id'] ? +params['id'] : 0;
      console.log('Lote ID recibido:', this.loteId);
      this.cargarLotesConIngresos();
    });
  }

  ionViewWillEnter() {
    this.cargarLotesConIngresos();
  }

  private async cargarTodosLotes() {
    return await this.servLotes.fun_listarLotes().toPromise();
  }

  async cargarLotesConIngresos() {
    const l = await this.loading.create({ message: 'Cargando...' });
    await l.present();
    try {
      const lotes = await this.cargarTodosLotes();
      this.listaLotes = [];
      const unique = new Map();
      for (const lote of lotes || []) {
        const ingresos = await this.servIngreso.fun_listarPorLote(lote.lote_id).toPromise();
        if (ingresos.length > 0 && !unique.has(lote.lote_id)) {
          const rendimiento = await this.servIngreso.fun_getRendimientoLote(lote.lote_id).toPromise();
          lote.total_empacado = ingresos.reduce((s: number, i: any) => s + parseFloat(i.ingresotunel_total || 0), 0);
          lote.rendimiento = rendimiento?.rendimiento || 0;
          unique.set(lote.lote_id, lote);
        }
      }
      this.listaLotes = Array.from(unique.values());
      this.filtrar({ target: { value: this.query } });
    } catch (err) {
      console.error('Error cargando lotes con ingresos:', err);
      this.servG.fun_Mensaje('Error al cargar lotes', 'danger');
    } finally {
      l.dismiss();
    }
  }

  filtrar(event: any) {
    this.query = event?.target?.value?.toLowerCase() || '';
    this.listaFiltrada = this.listaLotes.filter(l =>
      l?.lote_codigo?.toLowerCase().includes(this.query)
    );
  }

  verLote(lote_id: number) {
    if (lote_id > 0) {
      this.servG.irA('/m4-clf-tipo-ingreso/' + lote_id);
    } else {
      console.warn('Intento nav con lote_id inválido:', lote_id);
    }
  }

  nuevoIngreso() {
    this.servG.irA('/m4-clf-registrar-ingreso-tunel');
  }
}

// Breve explicación: Added total_empacado (sum all tipos). Fix duplicados with Map. Loading duration prevents infinite.