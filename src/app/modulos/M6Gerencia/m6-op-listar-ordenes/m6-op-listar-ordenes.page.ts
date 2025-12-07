// src/app/m6-op-listar-ordenes/m6-op-listar-ordenes.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeneralService } from 'src/app/servicios/general.service';
import { OrdenesService } from 'src/app/servicios/ordenes.service';
import { LoadingController } from '@ionic/angular';
import { SocketService } from 'src/app/servicios/socket.service';

@Component({
  selector: 'app-m6-op-listar-ordenes',
  templateUrl: './m6-op-listar-ordenes.page.html',
  styleUrls: ['./m6-op-listar-ordenes.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M6OPListarOrdenesPage implements OnInit {

  listaOrdenes: any[] = [];
  listaFiltrada: any[] = [];
  query: string = '';
  showAll: boolean = false; // Default: mostrar último

  constructor(
    public servG: GeneralService,
    private servOrdenes: OrdenesService,
    private loading: LoadingController,
    private socketService: SocketService
  ) { }

  ngOnInit() {
    this.socketService.listen('orden_nueva').subscribe(() => this.cargarOrdenes());
    this.socketService.listen('orden_actualizada').subscribe(() => this.cargarOrdenes());
    this.socketService.listen('orden_eliminada').subscribe(() => this.cargarOrdenes());
  }

  ionViewWillEnter() {
    this.cargarOrdenes();
  }

  async cargarOrdenes() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servOrdenes.fun_listarOrdenes().subscribe(
      (res: any) => {
        console.log('Órdenes cargadas:', res); // Log para depuración
        this.listaOrdenes = res.sort((a: any, b: any) => {
          const tallaA = a.talla_descripcion || ''; // Manejar null
          const tallaB = b.talla_descripcion || '';
          return tallaA.localeCompare(tallaB);
        });
        if (!this.showAll && res.length > 0) this.listaOrdenes = [res[res.length - 1]];
        this.filtrar({ target: { value: this.query } });
        l.dismiss();
      },
      (err) => {
        console.error('Error al cargar órdenes:', err); // Log para depuración
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar órdenes', 'danger');
      }
    );
  }

  /*   filtrar(event: any) {
      this.query = event.target.value.toLowerCase();
      this.listaFiltrada = this.listaOrdenes.filter(o => {
        const codigo = o.orden_codigo || ''; // Manejar null
        return codigo.toLowerCase().includes(this.query);
      });
    } */

  filtrar(event: any) {
    this.query = event.target.value.toLowerCase();

    this.listaFiltrada = this.listaOrdenes.filter(o => {
      const micro = o.orden_microlote?.toLowerCase() || '';
      const lote = o.orden_lote_cliente?.toLowerCase() || '';
      const talla = o.talla_descripcion?.toLowerCase() || '';

      return (
        micro.includes(this.query) ||
        lote.includes(this.query) ||
        talla.includes(this.query)
      );
    });
  }


  verDetalle(id: number) {
    this.servG.irA(`/m6-op-listar-detalles-ordenes/${id}`);
  }

  irANuevo() {
    this.servG.irA('/m6-op-registrar-orden/0');
  }

  toggleShowAll() {
    this.showAll = !this.showAll;
    this.cargarOrdenes();
  }

}