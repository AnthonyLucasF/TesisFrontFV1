import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ReporteyEstadisticaService } from 'src/app/servicios/reportey-estadistica.service';

import Chart from 'chart.js/auto';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { PdfMakeWrapper, Img, Table, Txt } from 'pdfmake-wrapper';
import pdfFonts from 'pdfmake/build/vfs_fonts';
PdfMakeWrapper.setFonts(pdfFonts);
import { loadBase64Logo } from 'src/app/utils/pdf-logo';

@Component({
  selector: 'app-m7-r-listar-detalle-reporte',
  templateUrl: './m7-r-listar-detalle-reporte.page.html',
  styleUrls: ['./m7-r-listar-detalle-reporte.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M7RListarDetalleReportePage implements OnInit {

  tipo: string = '';
  titulo: string = '';

  data: any[] = [];
  kpi: any = {};

  chart: any;

  constructor(
    private route: ActivatedRoute,
    private repServ: ReporteyEstadisticaService
  ) { }

  ngOnInit() {
    this.tipo = this.route.snapshot.params['tipo'];
    this.cargarReporte();
  }

  async cargarReporte() {
    try {
      const res: any = await this.repServ.getReporte(this.tipo).toPromise();
      this.titulo = res.titulo;
      this.data = res.data || [];

      // Defensa extra: si kpi viene como null, string, etc., lo convertimos a objeto vacío.
      const rawKpi = res.kpi;
      this.kpi = (rawKpi && typeof rawKpi === 'object') ? rawKpi : {};

      this.pintarGrafico();
    } catch (err) {
      console.error('Error al cargar reporte', err);
    }
  }

  pintarGrafico() {
    const labels = this.data.map(x => x.label);
    const valores = this.data.map(x => Number(x.valor));

    const canvas = document.getElementById('grafico') as HTMLCanvasElement;
    if (!canvas) return;

    if (this.chart) {
      this.chart.destroy();
    }

    this.chart = new Chart(canvas, {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          label: this.titulo,
          data: valores,
          backgroundColor: '#3498db88',
          borderColor: '#2980b9',
          borderWidth: 1
        }]
      },
      options: {
        plugins: {
          legend: { display: false }
        }
      }
    });
  }

  async generatePDF() {
    try {
      const pdf = new PdfMakeWrapper();
      pdf.pageSize('A4');
      pdf.pageMargins([40, 60, 40, 60]);

      // 1) LOGO
      const logo = await loadBase64Logo();
      pdf.add(await new Img(logo).width(90).alignment('center').build());

      // 2) TÍTULO PRINCIPAL
      pdf.add(
        new Txt('PROMAROSA - REPORTE ESTADÍSTICO')
          .fontSize(15)
          .bold()
          .alignment('center')
          .margin([0, 10, 0, 0]).end
      );

      // 3) SUBTÍTULOS
      pdf.add(
        new Txt(`Reporte: ${this.titulo}`)
          .fontSize(12)
          .bold()
          .alignment('center')
          .margin([0, 5, 0, 0]).end
      );

      pdf.add(
        new Txt(`Tipo: ${this.tipo}`)
          .alignment('center')
          .margin([0, 2, 0, 5]).end
      );

      pdf.add(
        new Txt(`Fecha de emisión: ${new Date().toLocaleString()}`)
          .alignment('center')
          .margin([0, 0, 0, 15]).end
      );

      // 4) GRÁFICO
      const chartEl = document.getElementById('chartContainer');
      if (chartEl) {
        const canvas = await html2canvas(chartEl);
        const img = canvas.toDataURL('image/png');
        pdf.add(await new Img(img).width(450).alignment('center').margin([0, 0, 0, 15]).build());
      }

      // 5) SECCIÓN KPIs
      pdf.add(
        new Txt('Indicadores (KPIs)')
          .fontSize(13)
          .bold()
          .margin([0, 10, 0, 8]).end
      );

      const kpiBody = Object.keys(this.kpi || {}).map(k => {
        return [
          { text: (k + '').toUpperCase(), bold: true },
          { text: this.kpi[k] !== null && this.kpi[k] !== undefined ? this.kpi[k] : '-' }
        ];
      });

      pdf.add(
        new Table([
          [{ text: 'INDICADOR', bold: true }, { text: 'VALOR', bold: true }],
          ...kpiBody
        ])
          .widths(['*', '*'])
          .layout('lightHorizontalLines')
          .fontSize(10)
          .margin([0, 0, 0, 15]).end
      );

      // 6) TABLA DE DETALLES
      pdf.add(
        new Txt('Detalle por Lote / Proveedor')
          .fontSize(13)
          .bold()
          .margin([0, 0, 0, 8]).end
      );

      const tableBody: any[] = [
        [
          { text: 'Lote / Proveedor', bold: true },
          { text: 'Valor', bold: true }
        ]
      ];

      this.data.forEach(r => {
        tableBody.push([
          r.label,
          r.valor
        ]);
      });

      pdf.add(
        new Table(tableBody)
          .widths(['*', 100])
          .layout('lightHorizontalLines')
          .fontSize(9).end
      );

      // 7) EXPORTAR FINAL
      pdf.create().download(`Reporte_${this.tipo}.pdf`);

    } catch (error) {
      console.error("Error al generar PDF:", error);
    }
  }

}
