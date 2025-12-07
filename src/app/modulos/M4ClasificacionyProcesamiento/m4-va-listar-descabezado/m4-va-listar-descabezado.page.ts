// src/app/m4-va-listar-descabezado/m4-va-listar-descabezado.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeneralService } from 'src/app/servicios/general.service';
import { DescabezadoService } from 'src/app/servicios/descabezado.service';
import { LoadingController } from '@ionic/angular';
import { SocketService } from 'src/app/servicios/socket.service';

@Component({
  selector: 'app-m4-va-listar-descabezado',
  templateUrl: './m4-va-listar-descabezado.page.html',
  styleUrls: ['./m4-va-listar-descabezado.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M4VAListarDescabezadoPage implements OnInit {

  listaDescabezados: any[] = [];
  listaFiltrada: any[] = [];
  query: string = '';

  constructor(
    public servG: GeneralService,
    private servDescabezado: DescabezadoService,
    private loading: LoadingController,
    private socketService: SocketService
  ) { }

  ngOnInit() {
    this.socketService.listen('descabezado_nuevo').subscribe(() => this.cargarDescabezados());
    this.socketService.listen('descabezado_actualizado').subscribe(() => this.cargarDescabezados());
    this.socketService.listen('descabezado_eliminado').subscribe(() => this.cargarDescabezados());
  }

  ionViewWillEnter() {
    this.cargarDescabezados();
  }

  async cargarDescabezados() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servDescabezado.fun_listarDescabezado().subscribe(
      (res: any) => {
        this.listaDescabezados = res;
        this.filtrar({ target: { value: this.query } });
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar descabezados', 'danger');
      }
    );
  }

  filtrar(event: any) {
    this.query = event.target.value.toLowerCase();
    this.listaFiltrada = this.listaDescabezados.filter(d =>
      d.lote_codigo.toLowerCase().includes(this.query)
    );
  }

  verDetalle(id: number) {
    this.servG.irA('/m4-va-listar-detalle-descabezado/' + id);
  }

  irANuevo() {
    this.servG.irA('/m4-va-registrar-descabezado/0');
  }
}