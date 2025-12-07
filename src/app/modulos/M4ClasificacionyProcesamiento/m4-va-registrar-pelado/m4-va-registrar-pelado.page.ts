// src/app/m4-va-registrar-pelado/m4-va-registrar-pelado.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { PeladoService } from 'src/app/servicios/pelado.service';
import { LotesService } from 'src/app/servicios/lotes.service';
import { UsuariosService } from 'src/app/servicios/usuarios.service';
import { OrdenesService } from 'src/app/servicios/ordenes.service';
import { CochesService } from 'src/app/servicios/coches.service';
import { CortesService } from 'src/app/servicios/cortes.service';
import { LoadingController } from '@ionic/angular';
import { SocketService } from 'src/app/servicios/socket.service';

@Component({
  selector: 'app-m4-va-registrar-pelado',
  templateUrl: './m4-va-registrar-pelado.page.html',
  styleUrls: ['./m4-va-registrar-pelado.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M4VARegistrarPeladoPage implements OnInit {

  id: number = 0;
  listaLotes: any[] = [];
  listaUsuarios: any[] = [];
  listaOrdenes: any[] = [];
  listaCoches: any[] = [];
  listaCortes: any[] = [];

  objPelado: any = {
    pelado_id: 0,
    usuario_id: 0,
    lote_id: 0,
    orden_id: 0,
    coche_id: 0,
    corte_id: 0,
    pelado_fecha: new Date().toISOString().slice(0, 19).replace('T', ' '),
    pelado_libras_peladas: 0,
    pelado_basura: 0,
    pelado_rendimiento: 0,
    pelado_observaciones: 'Todo Perfecto :D'
  };

  constructor(
    public servG: GeneralService,
    private servPelado: PeladoService,
    private servLotes: LotesService,
    private servUsuarios: UsuariosService,
    private servOrdenes: OrdenesService,
    private servCoches: CochesService,
    private servCortes: CortesService,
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
      this.cargarPelado();
    }
  }

  async cargarListas() {
    const l = await this.loading.create({ message: 'Cargando listas...' });
    l.present();
    this.servLotes.fun_listarLotes().subscribe(res => this.listaLotes = res);
    this.servUsuarios.fun_listarUsuarios().subscribe(res => this.listaUsuarios = res);
    this.servOrdenes.fun_listarOrdenes().subscribe(res => this.listaOrdenes = res);
    this.servCoches.fun_listarCoches().subscribe(res => this.listaCoches = res);
    this.servCortes.fun_listarCortes().subscribe(res => this.listaCortes = res);
    l.dismiss();
  }

  async cargarPelado() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servPelado.fun_PeladoxId(this.id).subscribe(
      (res: any) => {
        this.objPelado = res;
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar', 'danger');
        this.servG.irA('/m4-va-listar-pelado');
      }
    );
  }

  calcularRendimiento() {
    const promedio = this.objPelado.lote_peso_promedio || 0; // Asumir promedio from lote
    if (promedio === 0) return;
    const empacadas = this.objPelado.pelado_libras_peladas || 0;
    const basura = this.objPelado.pelado_basura || 0;
    this.objPelado.pelado_rendimiento = ((empacadas - basura) / promedio * 100).toFixed(2);
  }

  async Grabar() {
    if (this.objPelado.lote_id <= 0) {
      this.servG.fun_Mensaje("Lote requerido", 'warning');
      return;
    }
    if (this.objPelado.usuario_id <= 0) {
      this.servG.fun_Mensaje("Responsable requerido", 'warning');
      return;
    }
    if (this.objPelado.orden_id <= 0) {
      this.servG.fun_Mensaje("Orden requerida", 'warning');
      return;
    }
    if (this.objPelado.coche_id <= 0) {
      this.servG.fun_Mensaje("Coche requerido", 'warning');
      return;
    }
    if (this.objPelado.corte_id <= 0) {
      this.servG.fun_Mensaje("Corte requerido", 'warning');
      return;
    }
    if (this.objPelado.pelado_libras_peladas <= 0) {
      this.servG.fun_Mensaje("Libras peladas deben ser > 0", 'warning');
      return;
    }

    const l = await this.loading.create({ message: 'Guardando...' });
    l.present();
    this.servPelado.GrabarPelado(this.objPelado).subscribe(
      (res: any) => {
        l.dismiss();
        this.servG.fun_Mensaje('Guardado con éxito');
        this.socketService.emit('pelado_nuevo', res);
        this.servG.irA('/m4-va-listar-pelado');
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al guardar', 'danger');
      }
    );
  }

}