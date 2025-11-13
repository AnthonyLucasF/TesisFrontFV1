import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeneralService } from 'src/app/servicios/general.service';
import { LotesService } from 'src/app/servicios/lotes.service';
import { LoadingController } from '@ionic/angular';
import { SocketService } from 'src/app/servicios/socket.service';

@Component({
  selector: 'app-m4-clf-listadogeneral-ingreso-tunel',
  templateUrl: './m4-clf-listadogeneral-ingreso-tunel.page.html',
  styleUrls: ['./m4-clf-listadogeneral-ingreso-tunel.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M4ClfListadogeneralIngresoTunelPage implements OnInit {

  listaLotes: any[] = [];
  listaFiltrada: any[] = [];
  query: string = '';

  constructor(
    public servG: GeneralService,
    private servLotes: LotesService,
    private loading: LoadingController,
    private socketService: SocketService
  ) { }

  ngOnInit() {
    // Listen WS for updates (ingreso changes may affect lotes with ingresos)
    this.socketService.listen('ingreso_tunel_nuevo').subscribe(() => this.cargarLotes());
    this.socketService.listen('ingreso_tunel_actualizado').subscribe(() => this.cargarLotes());
    this.socketService.listen('ingreso_tunel_eliminado').subscribe(() => this.cargarLotes());
  }

  ionViewWillEnter() {
    this.cargarLotes();
  }

  async cargarLotes() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servLotes.fun_listarLotes().subscribe(
      (res: any) => {
        // Filter lotes with ingresos (add endpoint if needed, or client filter if ingresos fetched)
        this.listaLotes = res.filter((lote:any) => lote.has_ingresos); // Assume API adds has_ingresos flag, or fetch ingresos and filter
        this.filtrar({ target: { value: this.query } });
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar lotes', 'danger');
      }
    );
  }

  filtrar(event: any) {
    this.query = event.target.value.toLowerCase();
    this.listaFiltrada = this.listaLotes.filter(l =>
      l.lote_codigo.toLowerCase().includes(this.query)
    );
  }

  verLote(lote_id: number) {
    this.servG.irA('/m4-clf-listar-ingreso-tunel/' + lote_id);
  }

}