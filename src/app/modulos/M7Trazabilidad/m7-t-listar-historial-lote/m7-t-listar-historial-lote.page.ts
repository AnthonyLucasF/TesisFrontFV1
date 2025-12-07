// src/app/modulos/M7Trazabilidad/m7-t-listar-historial-lote/m7-t-listar-historial-lote.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonicModule,
  LoadingController
} from '@ionic/angular';

import { ActivatedRoute } from '@angular/router';
import { TrazabilidadService } from 'src/app/servicios/trazabilidad.service';
import { GeneralService } from 'src/app/servicios/general.service';

@Component({
  selector: 'app-m7-t-listar-historial-lote',
  templateUrl: './m7-t-listar-historial-lote.page.html',
  styleUrls: ['./m7-t-listar-historial-lote.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M7TListarHistorialLotePage implements OnInit {

  loteId: number = 0;

  data: any = null;
  resumen: any = {};

  etapasResumen: {
    nombre: string;
    icon: string;
    cantidad: number;
    descripcion: string;
  }[] = [];

  constructor(
    private route: ActivatedRoute,
    private trazServ: TrazabilidadService,
    private servG: GeneralService,
    private loading: LoadingController
  ) { }

  ngOnInit() {
    this.loteId = +this.route.snapshot.params['id'];
    this.cargarHistorial();
  }

  async cargarHistorial() {
    const l = await this.loading.create({ message: 'Cargando historial...' });
    await l.present();

    try {
      const res: any = await this.trazServ.fun_getHistorialPorId(this.loteId).toPromise();
      this.data = res;
      this.construirResumen(res.recepcion);    // 👈 usa recepcion
      this.construirEtapasResumen(res);        // 👈 pasa todo el objeto
    } catch (err) {
      console.error(err);
      this.servG.fun_Mensaje('Error al cargar historial', 'danger');
      this.servG.irA('/m7-t-listado-general-historial');
    } finally {
      l.dismiss();
    }
  }

  construirResumen(recepcion: any) {
    if (!recepcion) return;

    this.resumen = {
      codigo: recepcion.lote_codigo,
      proveedor: recepcion.proveedor_nombre,
      fecha: recepcion.lote_fecha, // o lote_fecha_ingreso si lo agregas
      libras: recepcion.lote_libras_remitidas,
      peso_promedio: recepcion.lote_peso_promedio,
      piscina: recepcion.lote_n_piscina,
      bines: recepcion.lote_n_bines
    };
  }

  construirEtapasResumen(d: any) {

    const pushEtapa = (nombre: string, icon: string, arr: any[] | null | undefined, descripcion: string) => {
      const cant = Array.isArray(arr) ? arr.length : 0;
      this.etapasResumen.push({
        nombre,
        icon,
        cantidad: cant,
        descripcion
      });
    };

    this.etapasResumen = [];

    // Recepción se cuenta como 1 siempre
    this.etapasResumen.push({
      nombre: 'Recepción de Materia Prima',
      icon: 'cube-outline',
      cantidad: 1,
      descripcion: 'Ingreso del lote al sistema'
    });

    pushEtapa('Control de Calidad', 'color-filter-outline', d.calidad, 'Defectos y observaciones de calidad');
    //pushEtapa('Clasificación', 'git-network-outline', d.clasificacion, 'Clasificación por talla/clase');
    pushEtapa('Descabezado', 'cut-outline', d.descabezado, 'Registros de descabezado');
    pushEtapa('Pelado', 'cut-outline', d.pelado, 'Registros de pelado');
    pushEtapa('Ingreso a Túnel', 'snow-outline', d.ingresos_tunel, 'Coches ingresados a congelación');
    pushEtapa('Masterizado', 'layers-outline', d.masterizado, 'Agrupación en masters');

    const cantLiquidaciones =
      (d.liquidacion_entero ? 1 : 0) +
      (d.liquidacion_cola ? 1 : 0);

    this.etapasResumen.push({
      nombre: 'Liquidaciones',
      icon: 'document-text-outline',
      cantidad: cantLiquidaciones,
      descripcion: 'Liquidación final de entero/cola'
    });
  }

  verDetalle() {
    this.servG.irA('/m7-t-listar-detalle-historial-lote/' + this.loteId);
  }

}
