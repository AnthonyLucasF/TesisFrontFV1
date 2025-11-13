import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeneralService } from 'src/app/servicios/general.service';
import { DefectosService } from 'src/app/servicios/defectos.service';
import { LoadingController } from '@ionic/angular';
import { SocketService } from 'src/app/servicios/socket.service';

@Component({
  selector: 'app-m3-df-listar-defectos',
  templateUrl: './m3-df-listar-defectos.page.html',
  styleUrls: ['./m3-df-listar-defectos.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M3DfListarDefectosPage implements OnInit {

  listaDefectos: any[] = [];
  fechaActual: string = new Date().toISOString().slice(0, 10);
  fechaUsada: string = '';
  listaFiltrada: any[] = [];
  query: string = '';
  showAll: boolean = false; // Default: último

  constructor(
    public servG: GeneralService,
    private servDefectos: DefectosService,
    private loading: LoadingController,
    private socketService: SocketService
  ) { }

  ngOnInit() {
    // Listeners WS para refresh
    this.socketService.listen('defecto_nuevo').subscribe(() => this.cargarDefectos());
    this.socketService.listen('defecto_actualizado').subscribe(() => this.cargarDefectos());
    this.socketService.listen('defecto_eliminado').subscribe(() => this.cargarDefectos());
  }

  ionViewWillEnter() {
    this.cargarDefectos();
  }

  cambiarDia(dias: number) {
    const fecha = new Date();
    fecha.setDate(fecha.getDate() + dias);
    this.fechaActual = fecha.toISOString().slice(0, 10);
    this.cargarDefectos();
  }

  /* async cargarDefectos() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servDefectos.fun_listarDefectos().subscribe(
      (res: any) => {
        this.listaDefectos = res;
        console.log('Defectos cargados:', this.listaDefectos); // Debug
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar defectos', 'danger');
      }
    );
  } */

  async cargarDefectos() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servDefectos.fun_listarDefectos().subscribe(
      (res: any) => {
        this.listaDefectos = res.data || res;
        this.fechaUsada = res.fecha || this.fechaActual;
        console.log('Defectos cargados para fecha:', this.fechaUsada);
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar defectos', 'danger');
      }
    );
  }

  toggleShowAll() {
    this.showAll = !this.showAll;
    this.filtrar({ target: { value: this.query } });
  }

  filtrar(event: any) {
    this.query = event.target.value.toLowerCase();
    let lista = this.listaDefectos;
    if (!this.showAll && lista.length > 0) {
      lista = [lista[lista.length - 1]]; // Último (más reciente)
    }
    this.listaFiltrada = lista.filter(d =>
      d.defectos_codigo.toLowerCase().includes(this.query)
    );
  }

  verDetalle(id: number) {
    this.servG.irA(`/m3-df-listar-detalle-defectos/${id}`);
  }

  irANuevo() {
    this.servG.irA('/m3-df-registrar-defecto/0');
  }

}