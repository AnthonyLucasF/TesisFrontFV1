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

/*   async cargarOrdenes() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servOrdenes.fun_listarOrdenes().subscribe(
      (res: any) => {
        if (!this.showAll) {
          this.listaOrdenes = res.slice(-1); // Mostrar último
        } else {
          this.listaOrdenes = res; // Mostrar todos
        }
        // Ordenar por talla_descripcion ASC
        this.listaOrdenes.sort((a, b) => a.talla_descripcion.localeCompare(b.talla_descripcion));
        this.filtrar({ target: { value: this.query } });
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar órdenes', 'danger');
      }
    );
  } */

    async cargarOrdenes() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servOrdenes.fun_listarOrdenes().subscribe(
      (res: any) => {
        this.listaOrdenes = res.sort((a: any, b: any) => a.talla_descripcion.localeCompare(b.talla_descripcion)); // Sort ASC talla
        if (!this.showAll && res.length > 0) this.listaOrdenes = [res[res.length - 1]]; // Último if not all
        this.filtrar({ target: { value: this.query } });
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar órdenes', 'danger');
      }
    );
  }

  filtrar(event: any) {
    this.query = event.target.value.toLowerCase();
    this.listaFiltrada = this.listaOrdenes.filter(o =>
      o.orden_codigo.toLowerCase().includes(this.query)
    );
  }

  mostrarTodas() {
    this.query = '';
    this.listaFiltrada = [...this.listaOrdenes];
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
