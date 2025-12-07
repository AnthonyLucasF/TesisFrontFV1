/* // src/app/modulos/M4ClasificacionyProcesamiento/m4-clf-listadogeneral-ingreso-tunel-cola/m4-clf-listadogeneral-ingreso-tunel-cola.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule, ToastController, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { IngresotunelService } from 'src/app/servicios/ingresotunel.service';
import { LoadingController } from '@ionic/angular';
import { LotesService } from 'src/app/servicios/lotes.service';
import { LiquidacionService } from 'src/app/servicios/liquidacion.service';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-m4-clf-listadogeneral-ingreso-tunel-cola',
  templateUrl: './m4-clf-listadogeneral-ingreso-tunel-cola.page.html',
  styleUrls: ['./m4-clf-listadogeneral-ingreso-tunel-cola.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, HttpClientModule]
})
export class M4ClfListadogeneralIngresoTunelColaPage implements OnInit {

  loteId: number = 0;
  loteCodigo: string = '';
  listaIngresos: any[] = [];
  listaFiltrada: any[] = [];
  query: string = '';
  tipo: string = 'cola';
  totalProcesado: number = 0;
  rendimiento: number = 0;

  constructor(
    private servG: GeneralService,
    private servIngreso: IngresotunelService,
    private loading: LoadingController,
    private route: ActivatedRoute,
    private servLotes: LotesService,
    private servLiquidacion: LiquidacionService,
    private toast: ToastController,
    private alert: AlertController
  ) { }

  ngOnInit() {
    this.loteId = +this.route.snapshot.params['id'];
    this.cargarLoteCodigo();
    this.cargarIngresosCola();
  }

  private async cargarLoteCodigo() {
    try {
      const lote = await this.servLotes.fun_LotesxId(this.loteId).toPromise();
      this.loteCodigo = lote.lote_codigo || 'Desconocido';
    } catch (err) {
      this.servG.fun_Mensaje('Error cargando lote', 'danger');
    }
  }

  async cargarIngresosCola() {
    const loader = await this.loading.create({ message: 'Cargando...' });
    await loader.present();

    try {
      const res = await this.servIngreso.fun_listarPorLote(this.loteId).toPromise();
      this.listaIngresos = res.filter((i: any) => Number(i.tipo_id) === 2);
      this.listaFiltrada = [...this.listaIngresos]; // lista inicial

      // Recalcular total/rendimiento al entrar
      this.totalProcesado = this.listaIngresos.reduce((sum: number, i: any) => sum + parseFloat(i.ingresotunel_total || 0), 0);
      const rendRes = await this.servIngreso.fun_getRendimientoLote(this.loteId).toPromise();
      this.rendimiento = rendRes.rendimiento || 0;
    } catch (err) {
      this.servG.fun_Mensaje('Error al cargar ingresos cola', 'danger');
    } finally {
      loader.dismiss();
    }
  }

  filtrar(event: any) {
    this.query = (event?.target?.value || '').toLowerCase();

    if (!this.query.trim()) {
      this.listaFiltrada = [...this.listaIngresos];
      return;
    }

    this.listaFiltrada = this.listaIngresos.filter(i =>
      i.coche_descripcion?.toLowerCase().includes(this.query)
    );
  }

  verDetalle(id: number) {
    this.servG.irA('/m4-clf-listar-detalle-ingreso-tunel/' + id + '?loteId=' + this.loteId + '&tipo=cola'); // Query params for back
  }

  async generarLiquidacion() {
    if (this.listaIngresos.length === 0) {
      this.servG.fun_Mensaje('Debe haber al menos 1 ingreso de túnel para generar liquidación', 'warning');
      return;
    }

    // Determinar tipo_id (1 = Entero, 2 = Cola)
    const tipo_id = this.tipo === 'entero' ? 1 : 2;

    // Verificar si ya existe una liquidación para este lote y tipo
    try {
      const existentes: any = await this.servLiquidacion.getLiquidacion({ tipo_id }).toPromise();
      const yaExiste = existentes.some((l: any) => l.lote_id === this.loteId);
      if (yaExiste) {
        this.servG.fun_Mensaje('Ya existe una liquidación para este lote y tipo', 'warning');
        return;
      }
    } catch (err) {
      console.warn('No se pudo verificar liquidaciones existentes', err);
    }

    // Asegurarse que totalProcesado y rendimiento sean números
    const total = Number(this.totalProcesado) || 0;
    const rend = Number(this.rendimiento) || 0;

    const alert = await this.alert.create({
      header: 'Confirmar Liquidación',
      message: `¿Generar liquidación para el lote ${this.loteCodigo} con:<br>
              Total procesado: ${total.toFixed(2)} libras<br>
              Rendimiento: ${rend.toFixed(2)}%`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Sí',
          handler: async () => {
            const l = await this.loading.create({ message: 'Generando Liquidación...' });
            await l.present();

            try {
              const objLiquidacion = { lote_id: this.loteId, tipo_id };
              const res: any = await this.servLiquidacion.postLiquidacion(objLiquidacion).toPromise();

              if (res && res.liquidacion_id) {
                this.servG.fun_Mensaje('Liquidación generada con éxito', 'success');

                // Redirección según tipo
                const ruta = this.tipo === 'cola'
                  ? '/m4-lqd-e-listar-detalle-liquidacionentero/'
                  : '/m4-lqd-c-listar-detalle-liquidacioncola/';
                this.servG.irA(ruta + res.liquidacion_id);
              } else {
                this.servG.fun_Mensaje('No se pudo generar la liquidación', 'warning');
              }
            } catch (err: any) {
              this.servG.fun_Mensaje('Error generando liquidación: ' + err.message, 'danger');
            } finally {
              l.dismiss();
            }
          }
        }
      ]
    });

    await alert.present();
  }

  irALiquidaciones() {
    this.servG.irA('/m4-lqd-c-listar-liquidacioncola');
  }
 */



// src/app/modulos/M4ClasificacionyProcesamiento/m4-clf-listadogeneral-ingreso-tunel-cola/m4-clf-listadogeneral-ingreso-tunel-cola.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { IngresotunelService } from 'src/app/servicios/ingresotunel.service';
import { LoadingController } from '@ionic/angular';
import { LotesService } from 'src/app/servicios/lotes.service';
import { LiquidacionService } from 'src/app/servicios/liquidacion.service';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-m4-clf-listadogeneral-ingreso-tunel-cola',
  templateUrl: './m4-clf-listadogeneral-ingreso-tunel-cola.page.html',
  styleUrls: ['./m4-clf-listadogeneral-ingreso-tunel-cola.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, HttpClientModule]
})
export class M4ClfListadogeneralIngresoTunelColaPage implements OnInit {

  loteId = 0;
  loteCodigo = '';
  listaIngresos: any[] = [];
  listaFiltrada: any[] = [];
  query = '';

  totalProcesado = 0;
  rendimiento = 0;

  constructor(
    private servG: GeneralService,
    private servIngreso: IngresotunelService,
    private loading: LoadingController,
    private route: ActivatedRoute,
    private servLotes: LotesService,
    private servLiquidacion: LiquidacionService,
    private alert: AlertController
  ) { }

  ngOnInit() {
    this.loteId = Number(this.route.snapshot.params['id']);
    this.cargarLoteCodigo();
    this.cargarIngresos();
  }

  private async cargarLoteCodigo() {
    try {
      const lote = await this.servLotes.fun_LotesxId(this.loteId).toPromise();
      this.loteCodigo = lote?.lote_codigo ?? 'Desconocido';
    } catch {
      this.servG.fun_Mensaje('Error cargando lote', 'danger');
    }
  }

  private async cargarIngresos() {
    const loader = await this.loading.create({ message: 'Cargando...' });
    await loader.present();

    try {
      const res = await this.servIngreso.fun_listarPorLote(this.loteId).toPromise();
      // tipo_id = 2 => cola
      this.listaIngresos = (res || []).filter((i: any) => Number(i.tipo_id) === 2);
      this.listaFiltrada = [...this.listaIngresos];

      this.totalProcesado = this.listaIngresos.reduce(
        (sum: number, i: any) => sum + Number(i.ingresotunel_total || 0),
        0
      );

      const r = await this.servIngreso.fun_getRendimientoLote(this.loteId).toPromise();
      this.rendimiento = Number(r?.rendimiento ?? 0);

    } catch {
      this.servG.fun_Mensaje('Error cargando ingresos cola', 'danger');
    } finally {
      loader.dismiss();
    }
  }

  filtrar(event: any) {
    const q = (event?.target?.value || '').toLowerCase();
    if (!q) {
      this.listaFiltrada = [...this.listaIngresos];
      return;
    }
    this.listaFiltrada = this.listaIngresos.filter(i =>
      i.coche_descripcion?.toLowerCase().includes(q)
    );
  }

  verDetalle(id: number) {
    this.servG.irA(`/m4-clf-listar-detalle-ingreso-tunel/${id}?loteId=${this.loteId}&tipo=cola`);
  }

  async generarLiquidacion() {
    console.log({ lote_id: this.loteId, tipo: "cola" });
    if (this.listaIngresos.length === 0) {
      return this.servG.fun_Mensaje('Debe registrar al menos un ingreso', 'warning');
    }

    const alert = await this.alert.create({
      header: 'Confirmar Liquidación',
      message: `
        ¿Generar liquidación del lote ${this.loteCodigo}?
        Total procesado: ${this.totalProcesado.toFixed(2)} lbs
        Rendimiento: ${Number(this.rendimiento).toFixed(2)}%
      `,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Sí', handler: () => this.ejecutar() }
      ]
    });

    await alert.present();
  }

  private async ejecutar() {
    const loader = await this.loading.create({ message: 'Generando...' });
    await loader.present();

    try {
      const res: any = await this.servLiquidacion.generarLiquidacion({
        lote_id: this.loteId,
        tipo: 'cola'
      }).toPromise();

      if (!res?.liquidacion_id) {
        this.servG.fun_Mensaje('No se pudo generar la liquidación', 'danger');
        loader.dismiss();
        return;
      }

      if (res.inconsistencias && Object.keys(res.inconsistencias).length > 0) {
        this.servG.fun_Mensaje('Liquidación generada con advertencias', 'warning');
      } else {
        this.servG.fun_Mensaje('Liquidación generada', 'success');
      }

      this.servG.irA('/m4-lqd-c-listar-detalle-liquidacioncola/' + res.liquidacion_id);

    } catch (err: any) {
      this.servG.fun_Mensaje('Error: ' + (err.message || 'Desconocido'), 'danger');
    } finally {
      loader.dismiss();
    }
  }

  irALiquidaciones() {
    this.servG.irA('/m4-lqd-c-listar-liquidacioncola');
  }
}
