// src/app/modulos/M5MasterizadoyEmpaque/m5-m-listar-master/m5-m-listar-master.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule, LoadingController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeneralService } from 'src/app/servicios/general.service';
import { MasterizadoService } from 'src/app/servicios/masterizado.service';
import { SocketService } from 'src/app/servicios/socket.service';

@Component({
  selector: 'app-m5-m-listar-master',
  templateUrl: './m5-m-listar-master.page.html',
  styleUrls: ['./m5-m-listar-master.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M5MListarMasterPage implements OnInit {

  listaMasters: any[] = [];
  listaFiltrada: any[] = [];
  query: string = '';

  totalMasters = 0;
  totalLibras = 0;
  pendientes = 0;
  despachados = 0;

  constructor(
    public servG: GeneralService,
    private servMasterizado: MasterizadoService,
    private loading: LoadingController,
    private socketService: SocketService
  ) { }

  ngOnInit() {
    this.socketService.listen('masterizado_nuevo').subscribe(() => this.cargarMasters());
    this.socketService.listen('masterizado_actualizado').subscribe(() => this.cargarMasters());
    this.socketService.listen('masterizado_eliminado').subscribe(() => this.cargarMasters());
  }

  ionViewWillEnter() {
    this.cargarMasters();
  }

  async cargarMasters() {
    const l = await this.loading.create({ message: 'Cargando masters...' });
    await l.present();

    this.servMasterizado.fun_listarMasterizado().subscribe(
      (res: any[]) => {
        this.listaMasters = res || [];
        this.calcularResumen();
        this.filtrar(); // aplica el filtro actual si existe
        l.dismiss();
      },
      err => {
        console.error(err);
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar masters', 'danger');
      }
    );
  }

  calcularResumen() {
    this.totalMasters = this.listaMasters.reduce(
      (acc, m: any) => acc + (Number(m.masterizado_total_master) || 0),
      0
    );

    this.totalLibras = this.listaMasters.reduce(
      (acc, m: any) => acc + (Number(m.masterizado_total_libras) || 0),
      0
    );

    this.pendientes = this.listaMasters.filter(m => m.masterizado_estado === 'pendiente').length;
    this.despachados = this.listaMasters.filter(m => m.masterizado_estado === 'despachado').length;
  }

  filtrar(ev?: any) {
    const value = (ev?.target?.value ?? this.query ?? '').toString().toLowerCase();
    this.query = value;

    if (!this.query) {
      this.listaFiltrada = [...this.listaMasters];
      return;
    }

    this.listaFiltrada = this.listaMasters.filter(m => {
      const lote = (m.lote_codigo || '').toLowerCase();
      const id = String(m.masterizado_id || '');
      return lote.includes(this.query) || id.includes(this.query);
    });
  }

  verDetalle(id: number) {
    this.servG.irA('/m5-m-listar-detalle-master/' + id);
  }

  irANuevo() {
    this.servG.irA('/m5-m-registrar-master/0');
  }
}
