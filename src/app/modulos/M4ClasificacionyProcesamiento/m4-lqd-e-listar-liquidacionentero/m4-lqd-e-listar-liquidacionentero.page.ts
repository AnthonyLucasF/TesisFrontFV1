/* // src/app/modulos/M4ClasificacionyProcesamiento/m4-lqd-e-listar-liquidacionentero/m4-lqd-e-listar-liquidacionentero.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeneralService } from 'src/app/servicios/general.service';
import { LiquidacionService } from 'src/app/servicios/liquidacion.service';
import { LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-m4-lqd-e-listar-liquidacionentero',
  templateUrl: './m4-lqd-e-listar-liquidacionentero.page.html',
  styleUrls: ['./m4-lqd-e-listar-liquidacionentero.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M4LqdEListarLiquidacionenteroPage implements OnInit {

  listaLiquidaciones: any[] = [];
  listaFiltrada: any[] = [];
  query = '';

  constructor(
    private servG: GeneralService,
    private servLiquidacion: LiquidacionService,
    private loading: LoadingController
  ) { }

  ngOnInit() {
    this.cargarLiquidaciones('entero');
  }

  async cargarLiquidaciones(tipo: string) {
    const l = await this.loading.create({ message: 'Cargando...' });
    await l.present();

    try {
      const res = await this.servLiquidacion.listarLiquidaciones(tipo).toPromise();
      this.listaLiquidaciones = Array.isArray(res) ? res : [];
      this.filtrar({ target: { value: this.query } });
    } catch {
      this.servG.fun_Mensaje('Error al cargar liquidaciones', 'danger');
    } finally {
      l.dismiss();
    }
  }

  filtrar(event: any) {
    const q = (event?.target?.value || '').toLowerCase();
    this.listaFiltrada = this.listaLiquidaciones.filter(x =>
      x.liquidacion_id?.toString().includes(q) ||
      x.lote_id?.toString().includes(q)
    );
  }

  verDetalle(id: number) {
    this.servG.irA('/m4-lqd-e-listar-detalle-liquidacionentero/' + id);
  }
}
 */

// src/app/modulos/M4ClasificacionyProcesamiento/m4-lqd-e-listar-liquidacionentero/m4-lqd-e-listar-liquidacionentero.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeneralService } from 'src/app/servicios/general.service';
import { LiquidacionService } from 'src/app/servicios/liquidacion.service';
import { LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-m4-lqd-e-listar-liquidacionentero',
  templateUrl: './m4-lqd-e-listar-liquidacionentero.page.html',
  styleUrls: ['./m4-lqd-e-listar-liquidacionentero.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
})
export class M4LqdEListarLiquidacionenteroPage implements OnInit {
  listaLiquidaciones: any[] = [];
  listaFiltrada: any[] = [];
  query = '';

  constructor(
    private servG: GeneralService,
    private servLiquidacion: LiquidacionService,
    private loading: LoadingController
  ) { }

  ngOnInit() {
    this.cargarLiquidaciones('entero');
  }

  async cargarLiquidaciones(tipo: string) {
    const l = await this.loading.create({ message: 'Cargando...' });
    await l.present();

    try {
      const res: any = await this.servLiquidacion
        .listarLiquidaciones(tipo)
        .toPromise();
      this.listaLiquidaciones = Array.isArray(res) ? res : [];
      this.filtrar({ target: { value: this.query } });
    } catch (err) {
      this.servG.fun_Mensaje('Error al cargar liquidaciones', 'danger');
    } finally {
      l.dismiss();
    }
  }

  filtrar(event: any) {
    const q = (event?.target?.value || '').toLowerCase();
    this.listaFiltrada = this.listaLiquidaciones.filter((x) => {
      const id = x.liquidacion_id?.toString() || '';
      const loteId = x.lote_id?.toString() || '';
      const loteCod = (x.lote_codigo || '').toLowerCase();
      return id.includes(q) || loteId.includes(q) || loteCod.includes(q);
    });
  }

  verDetalle(id: number) {
    this.servG.irA('/m4-lqd-e-listar-detalle-liquidacionentero/' + id);
  }

  // Colores para rendimiento de ENTERO
  // >= 90 verde, 80–89.99 amarillo, < 80 rojo
  /*   getRendimientoColor(valor: number): string {
      const r = Number(valor) || 0;
      if (r >= 90) return '#00c853'; // verde
      if (r >= 80) return '#ffab00'; // amarillo/ámbar
      return '#d50000'; // rojo
    } */
  getRendimientoColor(r: number) {
    if (r >= 90) return 'limegreen';
    if (r >= 80) return 'gold';
    return 'red';
  }

}
