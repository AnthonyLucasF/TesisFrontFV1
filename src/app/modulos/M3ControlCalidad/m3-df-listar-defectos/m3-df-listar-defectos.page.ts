// src/app/m3-df-listar-defectos/m3-df-listar-defectos.page.ts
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
  listaFiltrada: any[] = [];
  fechaUsada: string = '';
  query: string = '';
  showAll: boolean = false;

  constructor(
    public servG: GeneralService,
    private servDefectos: DefectosService,
    private loading: LoadingController,
    private socketService: SocketService
  ) { }

  ngOnInit() {
    this.socketService.listen('defecto_nuevo').subscribe(() => this.cargarDefectos());
    this.socketService.listen('defecto_actualizado').subscribe(() => this.cargarDefectos());
    this.socketService.listen('defecto_eliminado').subscribe(() => this.cargarDefectos());
  }

  ionViewWillEnter() {
    this.cargarDefectos();
  }

  async cargarDefectos() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servDefectos.fun_listarDefectos().subscribe(
      (res: any) => {
        this.listaDefectos = res;
        this.filtrar({ target: { value: this.query } });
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
      lista = [lista[lista.length - 1]];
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