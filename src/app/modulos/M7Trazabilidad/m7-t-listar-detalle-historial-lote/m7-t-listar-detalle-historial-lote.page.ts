// src/app/modulos/M7Trazabilidad/m7-t-listar-detalle-historial-lote/m7-t-listar-detalle-historial-lote.page.ts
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

import { PdfMakeWrapper, Txt, Table, Img } from 'pdfmake-wrapper';
import { loadBase64Logo } from 'src/app/utils/pdf-logo';
import { registerPdfFonts } from 'src/app/utils/pdf-fonts';

@Component({
  selector: 'app-m7-t-listar-detalle-historial-lote',
  templateUrl: './m7-t-listar-detalle-historial-lote.page.html',
  styleUrls: ['./m7-t-listar-detalle-historial-lote.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M7TListarDetalleHistorialLotePage implements OnInit {

  loteId: number = 0;
  data: any = null;

  resumen: any = {};

  tab: string = 'resumen';

  calidad: any[] = [];
  clasificacion: any[] = [];
  descabezado: any[] = [];
  pelado: any[] = [];
  ingreso_tunel: any[] = [];
  masterizado: any[] = [];

  liqEntero: any = null;
  liqCola: any = null;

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

  /*   async cargarHistorial() {
      const l = await this.loading.create({ message: 'Cargando detalle...' });
      await l.present();
  
      try {
        const res: any = await this.trazServ.fun_getHistorialPorId(this.loteId).toPromise();
        this.data = res || {};
  
        // 👇 ahora usamos recepcion
        this.resumen = this.buildResumen(this.data.recepcion);
  
        this.calidad = this.data.calidad || [];
        this.clasificacion = this.data.clasificacion || [];
        this.descabezado = this.data.descabezado || [];
        this.pelado = this.data.pelado || [];
        this.ingreso_tunel = this.data.ingresos_tunel || []; // 👈 ojo al nombre
        this.masterizado = this.data.masterizado || [];
  
        this.liqEntero = this.data.liquidacion_entero || null;
        this.liqCola = this.data.liquidacion_cola || null;
  
      } catch (err) {
        console.error(err);
        this.servG.fun_Mensaje('Error al cargar detalle de historial', 'danger');
        this.servG.irA('/m7-t-listar-historial-lote/' + this.loteId);
      } finally {
        l.dismiss();
      }
    }
  
    buildResumen(l: any) {
      if (!l) return {};
      return {
        codigo: l.lote_codigo,
        proveedor: l.proveedor_nombre,
        fecha: l.lote_fecha,
        libras: l.lote_libras_remitidas,
        peso_promedio: l.lote_peso_promedio,
        piscina: l.lote_n_piscina,
        bines: l.lote_n_bines
      };
    } */

  getDefectos(c: any) {
    if (!c.defectos) return [];

    const lista = [];

    for (const key in c.defectos) {
      const val = c.defectos[key];
      if (val && val !== "" && val !== 0) {
        lista.push(`${key.replace('defecto', 'Defecto ')}: ${val}`);
      }
    }

    return lista;
  }

  async cargarHistorial() {
    const l = await this.loading.create({ message: 'Cargando detalle...' });
    await l.present();

    try {
      const res: any = await this.trazServ.fun_getHistorialPorId(this.loteId).toPromise();
      this.data = res || {};

      // RECEPCIÓN
      this.resumen = this.buildResumen(this.data.lote);

      // PROCESOS
      this.calidad = this.data.calidad || [];
      this.clasificacion = this.data.clasificacion || [];
      this.descabezado = this.data.descabezado || [];
      this.pelado = this.data.pelado || [];
      this.ingreso_tunel = this.data.ingreso_tunel || [];
      this.masterizado = this.data.masterizado || [];

      // LIQUIDACIONES
      const liqus = this.data.liquidaciones || [];
      this.liqEntero = liqus.find((x: any) => x.liquidacion_tipo === 'Camarón Entero') || null;
      this.liqCola = liqus.find((x: any) => x.liquidacion_tipo === 'Camarón Cola') || null;

    } catch (err) {
      console.error(err);
      this.servG.fun_Mensaje('Error al cargar detalle de historial', 'danger');
      this.servG.irA('/m7-t-listar-historial-lote/' + this.loteId);
    } finally {
      l.dismiss();
    }
  }

  buildResumen(l: any) {
    if (!l) return {};
    return {
      codigo: l.lote_codigo,
      proveedor: l.proveedor_nombre,
      fecha: l.lote_fecha_ingreso,
      libras: l.lote_libras_remitidas,
      peso_promedio: l.lote_peso_promedio,
      piscina: l.lote_n_piscina,
      bines: l.lote_n_bines
    };
  }

  num(v: any, decimals: number = 2) {
    const n = Number(v || 0);
    return n.toFixed(decimals);
  }

  async generatePDF() {
    try {
      registerPdfFonts();
      const pdf = new PdfMakeWrapper();
      pdf.pageMargins([40, 60, 40, 60]);
      pdf.pageSize('A4');

      const logoBase64 = await loadBase64Logo();
      pdf.add(await new Img(logoBase64).width(80).alignment('center').build());

      pdf.add(
        new Txt('TRAZABILIDAD COMPLETA DEL LOTE')
          .bold()
          .fontSize(13)
          .alignment('center')
          .margin([0, 10, 0, 0]).end
      );

      pdf.add(
        new Txt(`Lote: ${this.resumen.codigo || ''}`)
          .alignment('center')
          .margin([0, 0, 0, 10]).end
      );

      pdf.add(
        new Txt(
          `Proveedor: ${this.resumen.proveedor || ''}   |   Fecha: ${this.resumen.fecha || ''}`
        ).margin([0, 5, 0, 0]).end
      );
      pdf.add(
        new Txt(
          `Libras Remitidas: ${this.num(this.resumen.libras)} lb   |   Peso Promedio: ${this.num(this.resumen.peso_promedio)} lb/bin`
        ).margin([0, 0, 0, 10]).end
      );

      // Túnel
      if (this.ingreso_tunel.length > 0 && this.ingreso_tunel.length <= 40) {
        const tBody: any[] = [
          ['Clase', 'Talla', 'Presentación', 'Peso', 'Glaseo', 'Cajas', 'Libras']
        ];
        this.ingreso_tunel.forEach((it: any) => {
          tBody.push([
            it.clase || '',
            it.talla || '',
            it.presentacion || '',
            it.peso || '',
            it.glaseo || '',
            Number(it.ingresotunel_cajas || 0),
            this.num(it.ingresotunel_total || 0)
          ]);
        });

        pdf.add(
          new Txt('Detalle Ingreso a Túnel').bold().margin([0, 10, 0, 5]).end
        );
        pdf.add(
          new Table(tBody)
            .fontSize(8)
            .widths([40, 40, 70, 40, 40, 40, 50])
            .layout('lightHorizontalLines').end
        );
      } else {
        pdf.add(
          new Txt('Detalle Ingreso a Túnel: ver sistema (demasiados registros)')
            .italics()
            .margin([0, 10, 0, 5]).end
        );
      }

      // Masterizado
      if (this.masterizado.length > 0) {
        pdf.add(
          new Txt('Masterizado (Resumen)').bold().margin([0, 10, 0, 5]).end
        );
        const m = this.masterizado;
        const totalMasters = m.reduce((s: number, x: any) => s + Number(x.master_cantidad || 0), 0);
        const totalCajas = m.reduce((s: number, x: any) => s + Number(x.master_total_cajas || 0), 0);
        const totalLibras = m.reduce((s: number, x: any) => s + Number(x.master_total_libras || 0), 0);

        pdf.add(
          new Txt(
            `Masters: ${totalMasters}   |   Cajas: ${totalCajas}   |   Libras: ${this.num(totalLibras)} lb`
          ).margin([0, 0, 0, 5]).end
        );
      }

      // Liquidaciones
      if (this.liqEntero || this.liqCola) {
        pdf.add(
          new Txt('Liquidaciones (Resumen)').bold().margin([0, 10, 0, 5]).end
        );
        if (this.liqEntero) {
          pdf.add(
            new Txt(
              `Entero - Empacado: ${this.num(this.liqEntero.liquidacion_total_libras)} lb | Basura: ${this.num(this.liqEntero.liquidacion_basura)} lb | Rendimiento: ${this.num(this.liqEntero.liquidacion_rendimiento)}%`
            ).margin([0, 0, 0, 2]).end
          );
        }
        if (this.liqCola) {
          pdf.add(
            new Txt(
              `Cola - Empacado: ${this.num(this.liqCola.liquidacion_total_libras)} lb | Basura: ${this.num(this.liqCola.liquidacion_basura)} lb | Rendimiento: ${this.num(this.liqCola.liquidacion_rendimiento)}%`
            ).margin([0, 0, 0, 2]).end
          );
        }
      }

      pdf.create().download(`Trazabilidad_Lote_${this.resumen.codigo || this.loteId}.pdf`);

    } catch (err) {
      console.error(err);
      this.servG.fun_Mensaje('Error al generar PDF', 'danger');
    }
  }

}
