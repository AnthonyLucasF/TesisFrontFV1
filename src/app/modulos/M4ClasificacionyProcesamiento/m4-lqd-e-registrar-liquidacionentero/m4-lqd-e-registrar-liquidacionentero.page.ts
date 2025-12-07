// src/app/modulos/M4ClasificacionyProcesamiento/m4-lqd-e-registrar-liquidacionentero/m4-lqd-e-registrar-liquidacionentero.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { LiquidacionService } from 'src/app/servicios/liquidacion.service';
import { LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-m4-lqd-e-registrar-liquidacionentero',
  templateUrl: './m4-lqd-e-registrar-liquidacionentero.page.html',
  styleUrls: ['./m4-lqd-e-registrar-liquidacionentero.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M4LqdERegistrarLiquidacionenteroPage implements OnInit {

  id: number = 0;
  objLiquidacion: any = {
    liquidacion_id: 0,
    lote_id: 0,
    liquidacion_tipo: 'entero',
    liquidacion_rendimiento: 0,
    liquidacion_basura: 0,
    liquidacion_total_empacado: 0
  };

  constructor(
    private servG: GeneralService,
    private servLiquidacion: LiquidacionService,
    private route: ActivatedRoute,
    private loading: LoadingController
  ) { }

  ngOnInit() {
    this.id = +this.route.snapshot.params['id'];
    if (this.id > 0) {
      this.cargarLiquidacion();
    }
  }

  async cargarLiquidacion() {
    let l;
/*     try {
      l = await this.loading.create({ message: 'Cargando...', duration: 5000 });
      await l.present();
      const res = await this.servLiquidacion.fun_LiquidacionxId(this.id).toPromise();
      this.objLiquidacion = res;
    } catch (err) {
      this.servG.fun_Mensaje('Error al cargar', 'danger');
    } finally {
      if (l) l.dismiss();
    } */
  }

  async Grabar() {
    let l;
/*     try {
      l = await this.loading.create({ message: 'Guardando...', duration: 5000 });
      await l.present();
      const res = await this.servLiquidacion.putLiquidacion(this.objLiquidacion).toPromise();
      this.servG.fun_Mensaje('Guardado con éxito');
      this.servG.irA('/m4-lqd-e-listar-liquidacionentero');
    } catch (err) {
      this.servG.fun_Mensaje('Error al guardar', 'danger');
    } finally {
      if (l) l.dismiss();
    } */
  }
}