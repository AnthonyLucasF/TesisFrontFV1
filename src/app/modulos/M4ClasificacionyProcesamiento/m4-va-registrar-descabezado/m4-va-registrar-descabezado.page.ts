// src/app/m4-va-registrar-descabezado/m4-va-registrar-descabezado.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { DescabezadoService } from 'src/app/servicios/descabezado.service';
import { LotesService } from 'src/app/servicios/lotes.service';
import { UsuariosService } from 'src/app/servicios/usuarios.service';
import { OrdenesService } from 'src/app/servicios/ordenes.service';
import { CochesService } from 'src/app/servicios/coches.service';
import { LoadingController } from '@ionic/angular';
import { SocketService } from 'src/app/servicios/socket.service';

@Component({
  selector: 'app-m4-va-registrar-descabezado',
  templateUrl: './m4-va-registrar-descabezado.page.html',
  styleUrls: ['./m4-va-registrar-descabezado.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M4VARegistrarDescabezadoPage implements OnInit {

  id: number = 0;
  listaLotes: any[] = [];
  listaUsuarios: any[] = [];
  listaOrdenes: any[] = [];
  listaCoches: any[] = [];

  objDescabezado: any = {
    descabezado_id: 0,
    usuario_id: 0,
    lote_id: 0,
    orden_id: 0,
    coche_id: 0,
    descabezado_fecha: new Date().toISOString().slice(0, 19).replace('T', ' '),
    descabezado_libras_descabezadas: 0,
    descabezado_basura: 0,
    descabezado_rendimiento: 0,
    descabezado_observaciones: 'Todo Perfecto :D'
  };

  constructor(
    public servG: GeneralService,
    private servDescabezado: DescabezadoService,
    private servLotes: LotesService,
    private servUsuarios: UsuariosService,
    private servOrdenes: OrdenesService,
    private servCoches: CochesService,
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
      this.cargarDescabezado();
    }
  }

  async cargarListas() {
    const l = await this.loading.create({ message: 'Cargando listas...' });
    l.present();
    this.servLotes.fun_listarLotes().subscribe(res => this.listaLotes = res);
    this.servUsuarios.fun_listarUsuarios().subscribe(res => this.listaUsuarios = res);
    this.servOrdenes.fun_listarOrdenes().subscribe(res => this.listaOrdenes = res);
    this.servCoches.fun_listarCoches().subscribe(res => this.listaCoches = res);
    l.dismiss();
  }

  async cargarDescabezado() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servDescabezado.fun_DescabezadoxId(this.id).subscribe(
      (res: any) => {
        this.objDescabezado = res;
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar', 'danger');
        this.servG.irA('/m4-va-listar-descabezado');
      }
    );
  }

  calcularRendimiento() {
    const promedio = this.objDescabezado.lote_peso_promedio || 0; // Asumir promedio from lote
    if (promedio === 0) return;
    const empacadas = this.objDescabezado.descabezado_libras_descabezadas || 0;
    const basura = this.objDescabezado.descabezado_basura || 0;
    this.objDescabezado.descabezado_rendimiento = ((empacadas - basura) / promedio * 100).toFixed(2);
  }

  async Grabar() {
    if (this.objDescabezado.lote_id <= 0) {
      this.servG.fun_Mensaje("Lote requerido", 'warning');
      return;
    }
    if (this.objDescabezado.usuario_id <= 0) {
      this.servG.fun_Mensaje("Responsable requerido", 'warning');
      return;
    }
    if (this.objDescabezado.orden_id <= 0) {
      this.servG.fun_Mensaje("Orden requerida", 'warning');
      return;
    }
    if (this.objDescabezado.coche_id <= 0) {
      this.servG.fun_Mensaje("Coche requerido", 'warning');
      return;
    }
    if (this.objDescabezado.descabezado_libras_descabezadas <= 0) {
      this.servG.fun_Mensaje("Libras descabezadas deben ser > 0", 'warning');
      return;
    }

    const l = await this.loading.create({ message: 'Guardando...' });
    l.present();
    this.servDescabezado.GrabarDescabezado(this.objDescabezado).subscribe(
      (res: any) => {
        l.dismiss();
        this.servG.fun_Mensaje('Guardado con éxito');
        this.socketService.emit('descabezado_nuevo', res);
        this.servG.irA('/m4-va-listar-descabezado');
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al guardar', 'danger');
      }
    );
  }

}