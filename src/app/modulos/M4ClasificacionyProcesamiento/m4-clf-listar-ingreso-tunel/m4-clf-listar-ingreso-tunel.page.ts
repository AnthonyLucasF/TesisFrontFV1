// src/app/modulos/M4ClasificacionyProcesamiento/m4-clf-listar-ingreso-tunel/m4-clf-listar-ingreso-tunel.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { IngresotunelService } from 'src/app/servicios/ingresotunel.service';
import { LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-m4-clf-listar-ingreso-tunel',
  templateUrl: './m4-clf-listar-ingreso-tunel.page.html',
  styleUrls: ['./m4-clf-listar-ingreso-tunel.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M4ClfListarIngresoTunelPage implements OnInit {

  lote_id: number = 0;
  lote_codigo: string = '';
  total_entero: number = 0;
  rend_entero: number = 0;
  total_cola: number = 0;
  rend_cola: number = 0;

  constructor(
    public servG: GeneralService,
    private servIngreso: IngresotunelService,
    private route: ActivatedRoute,
    private loading: LoadingController
  ) { }

  ngOnInit() {
    this.lote_id = +this.route.snapshot.params['id'] || 0;
    console.log('Lote ID recibido:', this.lote_id);
    if (this.lote_id > 0) {
      this.cargarResumen();
    } else {
      this.servG.fun_Mensaje('ID de lote inválido. Redirigiendo...', 'danger');
      this.servG.irA('/m4-clf-listadogeneral-ingreso-tunel');
    }
  }

  async cargarResumen() {
    let l;
    try {
      l = await this.loading.create({ message: 'Cargando...', duration: 5000 });
      await l.present();
      const res = await this.servIngreso.fun_listarPorLote(this.lote_id).toPromise();
      console.log('Resumen por lote cargado:', res);
      const entero = res.filter((i: any) => i.tipo_id === 1);
      const cola = res.filter((i: any) => i.tipo_id === 2);
      this.total_entero = entero.reduce((sum: number, i: any) => sum + parseFloat(i.ingresotunel_total || 0), 0); // Fix concatenación
      this.rend_entero = entero.length > 0 ? entero[0].ingresotunel_rendimiento : 0;
      this.total_cola = cola.reduce((sum: number, i: any) => sum + parseFloat(i.ingresotunel_total || 0), 0); // Fix concatenación
      this.rend_cola = cola.length > 0 ? cola[0].ingresotunel_rendimiento : 0;
      this.lote_codigo = res[0]?.lote_codigo || '';
    } catch (err) {
      console.error('Error al cargar resumen:', err);
      this.servG.fun_Mensaje('Error al cargar resumen', 'danger');
    } finally {
      if (l) l.dismiss();
    }
  }

  verEntero() {
    if (this.lote_id > 0) {
      this.servG.irA('/m4-clf-listadogeneral-ingreso-tunel-entero/' + this.lote_id);
    } else {
      this.servG.fun_Mensaje('ID de lote inválido', 'danger');
    }
  }

  verCola() {
    if (this.lote_id > 0) {
      this.servG.irA('/m4-clf-listadogeneral-ingreso-tunel-cola/' + this.lote_id);
    } else {
      this.servG.fun_Mensaje('ID de lote inválido', 'danger');
    }
  }
}