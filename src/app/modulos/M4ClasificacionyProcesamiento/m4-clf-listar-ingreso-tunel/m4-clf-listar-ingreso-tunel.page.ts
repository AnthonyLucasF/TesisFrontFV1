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
    this.lote_id = this.route.snapshot.params['lote_id'];
    this.cargarResumen();
  }

  async cargarResumen() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servIngreso.fun_listarPorLote(this.lote_id).subscribe(
      (res: any) => {
        // Group entero/cola, calc totals/rend (use getRendimientoLote if per type)
        const entero = res.filter((i: any) => i.tipo_descripcion.toLowerCase().includes('entero'));
        const cola = res.filter((i: any) => i.tipo_descripcion.toLowerCase().includes('cola'));
        this.total_entero = entero.reduce((sum: any, i: any) => sum + i.ingresotunel_total, 0);
        this.rend_entero = entero.length > 0 ? entero[0].ingresotunel_rendimiento : 0; // Or avg
        this.total_cola = cola.reduce((sum: any, i: any) => sum + i.ingresotunel_total, 0);
        this.rend_cola = cola.length > 0 ? cola[0].ingresotunel_rendimiento : 0;
        //this.lote_codigo = res[0].lote_codigo;
        this.lote_codigo = res[0]?.lote_codigo || '';
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar resumen', 'danger');
      }
    );
  }

  verEntero() {
    this.servG.irA('/m4-clf-listadogeneral-ingreso-tunel-entero/' + this.lote_id);
  }

  verCola() {
    this.servG.irA('/m4-clf-listadogeneral-ingreso-tunel-cola/' + this.lote_id);
  }

}