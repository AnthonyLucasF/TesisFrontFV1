// src/app/modulos/M4ClasificacionyProcesamiento/m4-lqd-e-listar-detalle-liquidacionentero/m4-lqd-e-listar-detalle-liquidacionentero.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { LiquidacionService } from 'src/app/servicios/liquidacion.service';
import { LoadingController } from '@ionic/angular';
import { PdfMakeWrapper, Txt, Table, Img } from 'pdfmake-wrapper';

import { loadBase64Logo } from 'src/app/utils/pdf-logo';
import { registerPdfFonts } from 'src/app/utils/pdf-fonts';

@Component({
  selector: 'app-m4-lqd-e-listar-detalle-liquidacionentero',
  templateUrl: './m4-lqd-e-listar-detalle-liquidacionentero.page.html',
  styleUrls: ['./m4-lqd-e-listar-detalle-liquidacionentero.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
})
export class M4LqdEListarDetalleLiquidacionenteroPage implements OnInit {
  objLiquidacion: any = {};
  listaDetalles: any[] = [];
  totalCoches = 0;
  totalCajas = 0;

  constructor(
    private servG: GeneralService,
    private servLiquidacion: LiquidacionService,
    private route: ActivatedRoute,
    private loading: LoadingController
  ) { }

  ngOnInit() {
    const id = +this.route.snapshot.params['id'];
    this.cargarDetalle(id);
  }

  async cargarDetalle(id: number) {
    let l;
    try {
      l = await this.loading.create({ message: 'Cargando...' });
      await l.present();

      const res: any = await this.servLiquidacion
        .obtenerLiquidacion(id)
        .toPromise();
      this.objLiquidacion = res?.cabecera || {};
      this.listaDetalles = Array.isArray(res?.detalles) ? res.detalles : [];
    } catch (err) {
      this.servG.fun_Mensaje(
        'Error al cargar detalle de liquidación',
        'danger'
      );
      this.servG.irA('/m4-lqd-e-listar-liquidacionentero');
    } finally {
      l?.dismiss();
    }
  }

  editar() {
    this.servG.irA(
      '/m4-lqd-e-registrar-liquidacionentero/' +
      this.objLiquidacion.liquidacion_id
    );
  }

  getRendimientoColor(r: number) {
    if (r >= 90) return 'limegreen';
    if (r >= 80) return 'gold';
    return 'red';
  }

  /*   async generatePDF() {
      registerPdfFonts();
      const pdf = new PdfMakeWrapper();
      pdf.pageMargins([40, 60, 40, 60]);
      pdf.pageSize('A4');
  
      const logoBase64 = await loadBase64Logo();
      pdf.add(await new Img(logoBase64).width(90).alignment('center').build());
  
      pdf.add(
        new Txt('LIQUIDACIÓN CAMARÓN ENTERO')
          .bold()
          .fontSize(13)
          .alignment('center')
          .margin([0, 10, 0, 0]).end
      );
  
      pdf.add(
        new Txt(`N° CE ${this.objLiquidacion.liquidacion_id}`)
          .alignment('center')
          .margin([0, 0, 0, 10]).end
      );
  
      pdf.add(
        new Txt(
          `Lote: ${this.objLiquidacion.lote_codigo || ''}   |   Proveedor: ${this.objLiquidacion.proveedor_nombre || ''}`
        )
          .margin([0, 5, 0, 5]).end
      );
  
      pdf.add(
        new Txt(
          `Remitido: ${this.objLiquidacion.lote_libras_remitidas || 0} lb   |   Empacado: ${this.objLiquidacion.total_libras || 0} lb   |   Basura: ${this.objLiquidacion.liquidacion_basura || 0} lb`
        )
          .margin([0, 0, 0, 15]).end
      );
  
      const tableBody: any[] = [
        [
          'Clase',
          'Talla',
          'Orden',
          'Glaseo',
          'Color',
          'Corte',
          'Presentación',
          'Peso',
          'Cajas',
          'Coches',
          'Libras',
        ],
      ];
  
      this.listaDetalles.forEach((det) => {
        tableBody.push([
          det.clase,
          det.talla,
          det.orden,
          det.glaseo,
          det.color,
          det.corte,
          det.presentacion,
          det.peso,
          det.cajas,
          det.coches,
          Number(det.libras || 0).toFixed(2),
        ]);
      });
  
      pdf.add(
        new Table(tableBody)
          .widths([50, 40, 50, 40, 40, 50, 70, 40, 40, 40, 50])
          .fontSize(9)
          .layout('lightHorizontalLines').end
      );
  
      pdf
        .create()
        .download(
          'Liquidacion_Entero_' + this.objLiquidacion.liquidacion_id + '.pdf'
        );
    } */

  async generatePDF() {
    registerPdfFonts();
    const pdf = new PdfMakeWrapper();
    pdf.pageMargins([40, 60, 40, 60]);
    pdf.pageSize('A4');

    const logoBase64 = await loadBase64Logo();
    pdf.add(await new Img(logoBase64).width(90).alignment('center').build());

    pdf.add(
      new Txt('LIQUIDACIÓN CAMARÓN ENTERO')
        .bold()
        .fontSize(13)
        .alignment('center')
        .margin([0, 10, 0, 0]).end
    );

    pdf.add(
      new Txt(`N° CE ${this.objLiquidacion.liquidacion_id}`)
        .alignment('center')
        .margin([0, 0, 0, 10]).end
    );

    pdf.add(
      new Txt(
        `Lote: ${this.objLiquidacion.lote_codigo || ''}   |   Proveedor: ${this.objLiquidacion.proveedor_nombre || ''}`
      )
        .margin([0, 5, 0, 5]).end
    );

    pdf.add(
      new Txt(
        `Remitido: ${Number(this.objLiquidacion.lote_libras_remitidas || 0).toFixed(2)} lb   |   Peso Promedio: ${Number(this.objLiquidacion.peso_promedio || 0).toFixed(2)} lb`
      )
        .margin([0, 0, 0, 5]).end
    );

    pdf.add(
      new Txt(
        `Empacado: ${Number(this.objLiquidacion.total_libras || 0).toFixed(2)} lb   |   Basura: ${Number(this.objLiquidacion.liquidacion_basura || 0).toFixed(2)} lb   |   Sobrante: ${Number(this.objLiquidacion.liquidacion_sobrante || 0).toFixed(2)} lb`
      )
        .margin([0, 0, 0, 5]).end
    );

    pdf.add(
      new Txt(
        `Total Cajas: ${Number(this.objLiquidacion.total_cajas || 0)}   |   Rendimiento: ${Number(this.objLiquidacion.liquidacion_rendimiento || 0).toFixed(2)}%`
      )
        .margin([0, 0, 0, 15]).end
    );

    const tableBody: any[] = [
      [
        'Clase', 'Talla', 'Orden', 'Glaseo', 'Color', 'Corte',
        'Presentación', 'Peso', 'Cajas', 'Coches', 'Libras'
      ],
    ];

    this.listaDetalles.forEach(det => {
      tableBody.push([
        det.clase,
        det.talla,
        det.orden,
        det.glaseo,
        det.color,
        det.corte,
        det.presentacion,
        det.peso,
        Number(det.cajas || 0),
        Number(det.coches || 0),
        Number(det.libras || 0).toFixed(2),
      ]);
    });

    pdf.add(
      new Table(tableBody)
        .widths([55, 40, 55, 40, 40, 50, 70, 40, 40, 40, 55])
        .fontSize(9)
        .layout('lightHorizontalLines').end
    );

    pdf.create().download(`Liquidacion_Entero_Lote_${this.objLiquidacion.lote_codigo}.pdf`);
  }

}
