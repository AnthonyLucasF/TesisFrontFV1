// src/app/modulos/M4ClasificacionyProcesamiento/m4-clf-tipo-ingreso/m4-clf-tipo-ingreso.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { LotesService } from 'src/app/servicios/lotes.service';
import { GeneralService } from 'src/app/servicios/general.service';
import { IngresotunelService } from 'src/app/servicios/ingresotunel.service';

@Component({
  selector: 'app-m4-clf-tipo-ingreso',
  templateUrl: './m4-clf-tipo-ingreso.page.html',
  styleUrls: ['./m4-clf-tipo-ingreso.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class M4ClfTipoIngresoPage implements OnInit {

  loteId: number = 0;
  loteCodigo: string = '';
  librasRemitidas: number = 0;
  librasProcesadas: number = 0;
  librasProcesadasEntero: number = 0; // Specific entero
  librasProcesadasCola: number = 0; // Specific cola
  totalBasura: number = 0; // New: Sum basura from entero
  rendimiento: number = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private servLotes: LotesService,
    private servG: GeneralService,
    private servIngreso: IngresotunelService
  ) { }

  ngOnInit() {
    this.loteId = +this.route.snapshot.params['id'];
    this.cargarLoteResumen();
  }

  async cargarLoteResumen() {
    try {
      const lote = await this.servLotes.fun_LotesxId(this.loteId).toPromise();
      this.loteCodigo = lote.lote_codigo || 'Desconocido';
      this.librasRemitidas = lote.lote_libras_remitidas || 0;
      const ingresos = await this.servIngreso.fun_listarPorLote(this.loteId).toPromise();
      this.librasProcesadas = ingresos.reduce((sum: number, i: any) => sum + parseFloat(i.ingresotunel_total || 0), 0); // Fix concatenación
      this.librasProcesadasEntero = ingresos.filter((i: any) => i.tipo_id === 1).reduce((sum: number, i: any) => sum + parseFloat(i.ingresotunel_total || 0), 0); // Fix concatenación
      this.librasProcesadasCola = ingresos.filter((i: any) => i.tipo_id === 2).reduce((sum: number, i: any) => sum + parseFloat(i.ingresotunel_total || 0), 0); // Fix concatenación
      this.totalBasura = ingresos.filter((i: any) => i.tipo_id === 1).reduce((sum: number, i: any) => sum + parseFloat(i.ingresotunel_basura || 0), 0); // Sum basura entero
      const res = await this.servIngreso.fun_getRendimientoLote(this.loteId).toPromise();
      this.rendimiento = res.rendimiento || 0;
    } catch (err) {
      this.servG.fun_Mensaje('Error cargando resumen', 'danger');
    }
  }

  seleccionarTipo(tipo: string) {
    if (tipo === 'entero') {
      this.servG.irA('/m4-clf-listadogeneral-ingreso-tunel-entero/' + this.loteId);
    } else if (tipo === 'cola') {
      this.servG.irA('/m4-clf-listadogeneral-ingreso-tunel-cola/' + this.loteId);
    }
  }

  verBasura() {
    this.servG.fun_Mensaje(`Total Basura de Entero: ${this.totalBasura} lb (No editable en esta versión)`, 'primary');
  }
}