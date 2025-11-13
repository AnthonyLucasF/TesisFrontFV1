import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { IngresotunelService } from 'src/app/servicios/ingresotunel.service';
import { LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-m4-clf-listadogeneral-ingreso-tunel-entero',
  templateUrl: './m4-clf-listadogeneral-ingreso-tunel-entero.page.html',
  styleUrls: ['./m4-clf-listadogeneral-ingreso-tunel-entero.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M4ClfListadogeneralIngresoTunelEnteroPage implements OnInit {

  lote_id: number = 0;
  lote_codigo: string = '';
  listaCoches: any[] = [];
  listaFiltrada: any[] = [];
  query: string = '';

  constructor(
    public servG: GeneralService,
    private servIngreso: IngresotunelService,
    private route: ActivatedRoute,
    private loading: LoadingController
  ) { }

  ngOnInit() {
    this.lote_id = this.route.snapshot.params['lote_id'];
    this.cargarCoches();
  }

  async cargarCoches() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servIngreso.fun_listarPorLote(this.lote_id).subscribe(
      (res: any) => {
        this.listaCoches = res.filter((i:any) => i.tipo_descripcion.toLowerCase().includes('entero'));
        this.lote_codigo = res[0].lote_codigo;
        this.filtrar({ target: { value: this.query } });
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar coches', 'danger');
      }
    );
  }

  filtrar(event: any) {
    this.query = event.target.value.toLowerCase();
    this.listaFiltrada = this.listaCoches.filter(c =>
      c.ingresotunel_codigo.toLowerCase().includes(this.query)
    );
  }

  verDetalle(id: number) {
    this.servG.irA('/m4-clf-listar-detalle-ingreso-tunel/' + id);
  }
}