// src/app/m4-va-listar-pelado/m4-va-listar-pelado.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeneralService } from 'src/app/servicios/general.service';
import { PeladoService } from 'src/app/servicios/pelado.service';
import { LoadingController } from '@ionic/angular';
import { SocketService } from 'src/app/servicios/socket.service';

@Component({
  selector: 'app-m4-va-listar-pelado',
  templateUrl: './m4-va-listar-pelado.page.html',
  styleUrls: ['./m4-va-listar-pelado.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M4VAListarPeladoPage implements OnInit {

  listaPelados: any[] = [];
  listaFiltrada: any[] = [];
  query: string = '';

  constructor(
    public servG: GeneralService,
    private servPelado: PeladoService,
    private loading: LoadingController,
    private socketService: SocketService
  ) { }

  ngOnInit() {
    this.socketService.listen('pelado_nuevo').subscribe(() => this.cargarPelados());
    this.socketService.listen('pelado_actualizado').subscribe(() => this.cargarPelados());
    this.socketService.listen('pelado_eliminado').subscribe(() => this.cargarPelados());
  }

  ionViewWillEnter() {
    this.cargarPelados();
  }

  async cargarPelados() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servPelado.fun_listarPelado().subscribe(
      (res: any) => {
        this.listaPelados = res;
        this.filtrar({ target: { value: this.query } });
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar pelados', 'danger');
      }
    );
  }

  filtrar(event: any) {
    this.query = event.target.value.toLowerCase();
    this.listaFiltrada = this.listaPelados.filter(p =>
      p.lote_codigo.toLowerCase().includes(this.query)
    );
  }

  verDetalle(id: number) {
    this.servG.irA('/m4-va-listar-detalle-pelado/' + id);
  }

  irANuevo() {
    this.servG.irA('/m4-va-registrar-pelado/0');
  }
}