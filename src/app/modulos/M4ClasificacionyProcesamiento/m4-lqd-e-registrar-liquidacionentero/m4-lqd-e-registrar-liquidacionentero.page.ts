import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { LiquidacionService } from 'src/app/servicios/liquidacion.service';
import { ClasificacionService } from 'src/app/servicios/clasificacion.service';
import { LoadingController } from '@ionic/angular';
import { SocketService } from 'src/app/servicios/socket.service';
import { IngresotunelService } from 'src/app/servicios/ingresotunel.service';

@Component({
  selector: 'app-m4-lqd-e-registrar-liquidacionentero',
  templateUrl: './m4-lqd-e-registrar-liquidacionentero.page.html',
  styleUrls: ['./m4-lqd-e-registrar-liquidacionentero.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M4LqdERegistrarLiquidacionenteroPage implements OnInit {

id: number = 0;
  listaClasificacions: any[] = [];

  objLiquidacion: any = {
    liquidacion_id: 0,
    clasificacion_id: 0,
    liquidacion_tipo: 'entero',
    liquidacion_rendimiento: 0,
    liquidacion_basura: 0,
    liquidacion_observaciones: 'Todo Perfecto :D',
    liquidacion_fecha: ''
  };

  constructor(
    public servG: GeneralService,
    private servLiquidacion: LiquidacionService,
    private servClasificacion: ClasificacionService,
    private route: ActivatedRoute,
    private loading: LoadingController,
    private socketService: SocketService,

    private servIngreso: IngresotunelService,
  ) {
    this.id = this.route.snapshot.params['id'] ? +this.route.snapshot.params['id'] : 0;
  }

  ngOnInit() {
    this.cargarListas();
  }

  ionViewWillEnter() {
    if (this.id > 0) {
      this.cargarLiquidacion();
    }
  }

  onIngresoChange() {
  this.servIngreso.fun_IngresoTunelxId(this.objLiquidacion.ingresotunel_id).subscribe(res => {
    this.objLiquidacion.liquidacion_rendimiento = res.ingresotunel_rendimiento;
    this.objLiquidacion.liquidacion_basura = res.ingresotunel_basura;
  });
}

  async cargarListas() {
    const l = await this.loading.create({ message: 'Cargando listas...' });
    l.present();
    this.servClasificacion.fun_listarClasificacion().subscribe(
      (res: any) => {
        this.listaClasificacions = res;
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar clasificaciones', 'danger');
      }
    );
  }

  async cargarLiquidacion() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servLiquidacion.fun_LiquidacionxId(this.id).subscribe(
      (res: any) => {
        this.objLiquidacion = res;
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar', 'danger');
        this.servG.irA('/m4-lqd-e-listar-liquidacionentero');
      }
    );
  }

  async Grabar() {
    if (this.objLiquidacion.clasificacion_id <= 0) {
      this.servG.fun_Mensaje("Clasificación requerida", 'warning');
      return;
    }
    if (this.objLiquidacion.liquidacion_rendimiento < 90) {
      this.servG.fun_Mensaje("Rendimiento bajo", 'warning');
      // Continuar, ya que es editable
    }

    const l = await this.loading.create({ message: 'Guardando...' });
    l.present();
    this.servLiquidacion.GrabarLiquidacion(this.objLiquidacion).subscribe(
      (res: any) => {
        l.dismiss();
        this.servG.fun_Mensaje('Guardado con éxito');
        this.socketService.emit('liquidacion_generada', res);
        this.servG.irA('/m4-lqd-e-listar-liquidacionentero');
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al guardar', 'danger');
      }
    );
  }

}
