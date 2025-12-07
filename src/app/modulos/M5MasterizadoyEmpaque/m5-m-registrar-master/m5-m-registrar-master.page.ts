// src/app/modulos/M5MasterizadoyEmpaque/m5-m-registrar-master/m5-m-registrar-master.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule, LoadingController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { MasterizadoService } from 'src/app/servicios/masterizado.service';
import { LotesService } from 'src/app/servicios/lotes.service';
import { UsuariosService } from 'src/app/servicios/usuarios.service';
import { IngresotunelService } from 'src/app/servicios/ingresotunel.service';
import { SocketService } from 'src/app/servicios/socket.service';

@Component({
  selector: 'app-m5-m-registrar-master',
  templateUrl: './m5-m-registrar-master.page.html',
  styleUrls: ['./m5-m-registrar-master.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M5MRegistrarMasterPage implements OnInit {

  id: number = 0;
  listaLotes: any[] = [];
  listaUsuarios: any[] = [];
  listaCoches: any[] = [];

  tipoCaja: string = '';
  pesoPorCaja: number = 0;

  objMaster: any = {
    masterizado_id: 0,
    lote_id: 0,
    coche_id: 0,
    usuario_id: 0,
    master_type: '12',
    masterizado_fecha: new Date().toISOString().slice(0, 10),
    masterizado_total_libras: 0,
    masterizado_total_cajas: 0,
    masterizado_total_master: 0,
    masterizado_observaciones: 'Todo Perfecto :D',
    masterizado_estado: 'pendiente'
  };

  constructor(
    public servG: GeneralService,
    private servMasterizado: MasterizadoService,
    private servLotes: LotesService,
    private servUsuarios: UsuariosService,
    private servIngreso: IngresotunelService,
    private route: ActivatedRoute,
    private loading: LoadingController,
    private socketService: SocketService
  ) {
    this.id = this.route.snapshot.params['id'] ? +this.route.snapshot.params['id'] : 0;
  }

  ngOnInit() {
    this.cargarListas();
  }

  ionViewWillEnter() {
    if (this.id > 0) {
      this.cargarMaster();
    }
  }

  async cargarListas() {
    const l = await this.loading.create({ message: 'Cargando listas...' });
    await l.present();

    this.servLotes.fun_listarLotes().subscribe(
      (res: any) => this.listaLotes = res || [],
      err => console.error(err)
    );

    this.servUsuarios.fun_listarUsuarios().subscribe(
      (res: any) => this.listaUsuarios = res || [],
      err => console.error(err)
    );

    l.dismiss();
  }

  async cargarCoches() {
    if (this.objMaster.lote_id <= 0) return;

    const l = await this.loading.create({ message: 'Cargando coches...' });
    await l.present();

    this.servIngreso.fun_listarPorLote(this.objMaster.lote_id).subscribe(
      (res: any[]) => {
        this.listaCoches = res || [];
        l.dismiss();

        // Si estamos editando y ya hay coche seleccionado, refrescar info
        if (this.objMaster.coche_id) {
          this.actualizarPesaje();
        }
      },
      err => {
        console.error(err);
        l.dismiss();
        this.servG.fun_Mensaje('Error cargando coches', 'danger');
      }
    );
  }

  actualizarPesaje() {
    const selectedCoche = this.listaCoches.find(
      c => c.coche_id === this.objMaster.coche_id
    );

    if (selectedCoche) {
      this.tipoCaja = selectedCoche.presentacion_descripcion || '';
      this.pesoPorCaja = Number(selectedCoche.ingresotunel_peso_neto || 0);
      this.calcularTotales();
    }
  }

  calcularTotales() {
    const masters = Number(this.objMaster.masterizado_total_master || 0);
    const cajasPorMaster = this.objMaster.master_type === '6'
      ? 6
      : this.objMaster.master_type === '10'
        ? 10
        : 12;

    this.objMaster.masterizado_total_cajas = masters * cajasPorMaster;
    this.objMaster.masterizado_total_libras = this.objMaster.masterizado_total_cajas * this.pesoPorCaja;
  }

  async cargarMaster() {
    const l = await this.loading.create({ message: 'Cargando master...' });
    await l.present();

    this.servMasterizado.fun_MasterizadoxId(this.id).subscribe(
      (res: any) => {
        this.objMaster = {
          ...res,
          masterizado_fecha: res.masterizado_fecha?.slice(0, 10) || new Date().toISOString().slice(0, 10)
        };
        l.dismiss();

        // Cargar coches del lote y luego actualizar peso/tipo caja
        if (this.objMaster.lote_id) {
          this.cargarCoches();
        }
      },
      err => {
        console.error(err);
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar master', 'danger');
        this.servG.irA('/m5-m-listar-master');
      }
    );
  }

  async Grabar() {
    if (this.objMaster.lote_id <= 0) {
      this.servG.fun_Mensaje('Lote requerido', 'warning');
      return;
    }
    if (this.objMaster.usuario_id <= 0) {
      this.servG.fun_Mensaje('Responsable requerido', 'warning');
      return;
    }
    if (this.objMaster.coche_id <= 0) {
      this.servG.fun_Mensaje('Coche requerido', 'warning');
      return;
    }
    if (this.objMaster.masterizado_total_master <= 0) {
      this.servG.fun_Mensaje('Cantidad de masters requerida', 'warning');
      return;
    }

    // Aseguramos que los totales estén recalculados
    this.calcularTotales();

    const l = await this.loading.create({ message: 'Guardando...' });
    await l.present();

    this.servMasterizado.GrabarMasterizado(this.objMaster).subscribe(
      (res: any) => {
        l.dismiss();
        this.servG.fun_Mensaje('Guardado con éxito');
        this.socketService.emit('masterizado_nuevo', res);
        this.servG.irA('/m5-m-listar-master');
      },
      err => {
        console.error(err);
        l.dismiss();
        this.servG.fun_Mensaje('Error al guardar', 'danger');
      }
    );
  }
}
