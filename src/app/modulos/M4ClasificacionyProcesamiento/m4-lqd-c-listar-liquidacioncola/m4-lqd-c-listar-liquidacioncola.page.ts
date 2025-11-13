import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeneralService } from 'src/app/servicios/general.service';
import { LiquidacionService } from 'src/app/servicios/liquidacion.service';
import { LoadingController } from '@ionic/angular';
import { SocketService } from 'src/app/servicios/socket.service';

@Component({
  selector: 'app-m4-lqd-c-listar-liquidacioncola',
  templateUrl: './m4-lqd-c-listar-liquidacioncola.page.html',
  styleUrls: ['./m4-lqd-c-listar-liquidacioncola.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M4LqdCListarLiquidacioncolaPage implements OnInit {

listaLiquidaciones: any[] = [];
  listaFiltrada: any[] = [];
  query: string = '';

  constructor(
    public servG: GeneralService,
    private servLiquidacion: LiquidacionService,
    private loading: LoadingController,
    private socketService: SocketService
  ) { }

  ngOnInit() {
    this.socketService.listen('liquidacion_generada').subscribe(() => this.cargarLiquidaciones());
    this.socketService.listen('liquidacion_actualizada').subscribe(() => this.cargarLiquidaciones());
    this.socketService.listen('liquidacion_eliminada').subscribe(() => this.cargarLiquidaciones());
  }

  ionViewWillEnter() {
    this.cargarLiquidaciones();
  }

  async cargarLiquidaciones() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servLiquidacion.fun_listarLiquidacion().subscribe(
      (res: any) => {
        //this.listaLiquidaciones = res;
        this.listaLiquidaciones = res.filter((liq: any) => liq.liquidacion_tipo === 'cola');
        this.filtrar({ target: { value: this.query } });
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar liquidaciones', 'danger');
      }
    );
  }

  filtrar(event: any) {
    this.query = event.target.value.toLowerCase();
    this.listaFiltrada = this.listaLiquidaciones.filter(li => 
      li.liquidacion_codigo.toLowerCase().includes(this.query)
    );
  }

  verDetalle(id: number) {
    this.servG.irA(`/m4-lqd-c-listar-detalle-liquidacioncola/${id}`);
  }

  irANuevo() {
    this.servG.irA('/m4-lqd-c-registrar-liquidacioncola/0');
  }

}
