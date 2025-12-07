// src/app/m2-l-listar-lotes/m2-l-listar-lotes.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeneralService } from 'src/app/servicios/general.service';
import { LotesService } from 'src/app/servicios/lotes.service';
import { LoadingController } from '@ionic/angular';
import { SocketService } from 'src/app/servicios/socket.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-m2-l-listar-lotes',
  templateUrl: './m2-l-listar-lotes.page.html',
  styleUrls: ['./m2-l-listar-lotes.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M2LListarLotesPage implements OnInit {

  listaLotes: any[] = [];
  listaFiltrada: any[] = [];
  query: string = '';
  fechaActual: string = new Date().toISOString().slice(0, 10); // Hoy
  fechaUsada: string = '';
  showAll: boolean = false; // Default: último

  constructor(
    public servG: GeneralService,
    private servLotes: LotesService,
    private loading: LoadingController,
    private route: ActivatedRoute,
    private socketService: SocketService
  ) { }

  ngOnInit() {
    this.socketService.listen('nuevo_lote').subscribe(() => this.cargarLotes());
    this.socketService.listen('lote_actualizado').subscribe(() => this.cargarLotes());
  }

  ionViewWillEnter() {
    this.cargarLotes();
  }

  async cargarLotes() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servLotes.fun_listarLotes().subscribe(
      (res: any) => {
        this.listaLotes = res;
        this.filtrar({ target: { value: this.query } });
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar lotes', 'danger');
      }
    );
  }

  toggleShowAll() {
    this.showAll = !this.showAll;
    this.filtrar({ target: { value: this.query } });
  }

  filtrar(event: any) {
    this.query = event.target.value.toLowerCase();
    let lista = this.listaLotes;
    if (!this.showAll && lista.length > 0) {
      lista = [lista[lista.length - 1]]; // Último (más reciente)
    }
    this.listaFiltrada = lista.filter(l =>
      l.lote_codigo.toLowerCase().includes(this.query)
    );
  }

  verDetalle(id: number) {
    this.servG.irA(`/m2-l-listar-detalle-lotes/${id}`);
  }

  irANuevo() {
    this.servG.irA('/m2-l-registrar-lote/0');
  }
}