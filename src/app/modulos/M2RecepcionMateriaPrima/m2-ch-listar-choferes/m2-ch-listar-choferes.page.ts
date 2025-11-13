/* import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeneralService } from 'src/app/servicios/general.service';
import { ChoferesService } from 'src/app/servicios/choferes.service';
import { LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-m2-ch-listar-choferes',
  templateUrl: './m2-ch-listar-choferes.page.html',
  styleUrls: ['./m2-ch-listar-choferes.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M2ChListarChoferesPage implements OnInit {
  listaChoferes: any[] = [];

  constructor(
    public servG: GeneralService,
    private servChoferes: ChoferesService,
    private loading: LoadingController
  ) {}

  ngOnInit() {}

  ionViewWillEnter() {
    this.cargarChoferes();
  }

  async cargarChoferes() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servChoferes.fun_listarChoferes().subscribe(
      (res: any) => {
        this.listaChoferes = res;
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar choferes', 'danger');
      }
    );
  }

  verDetalle(id: number) {
    this.servG.irA(`/m2-ch-listar-detalle-choferes/${id}`);
  }

  irANuevo() {
    this.servG.irA('/m2-ch-registrar-chofer/0');
  }
} */

import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeneralService } from 'src/app/servicios/general.service';
import { ChoferesService } from 'src/app/servicios/choferes.service';
import { LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-m2-ch-listar-choferes',
  templateUrl: './m2-ch-listar-choferes.page.html',
  styleUrls: ['./m2-ch-listar-choferes.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M2ChListarChoferesPage implements OnInit {
  listaChoferes: any[] = [];
  listaFiltrada: any[] = [];
  query: string = '';

  constructor(
    public servG: GeneralService,
    private servChoferes: ChoferesService,
    private loading: LoadingController
  ) { }

  ngOnInit() { }

  ionViewWillEnter() {
    this.cargarChoferes();
  }

  async cargarChoferes() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servChoferes.fun_listarChoferes().subscribe(
      (res: any) => {
        this.listaChoferes = res;
        this.filtrar({ target: { value: this.query } });
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar choferes', 'danger');
      }
    );
  }

  filtrar(event: any) {
    this.query = event.target.value.toLowerCase();
    this.listaFiltrada = this.listaChoferes.filter(c =>
      c.chofer_nombre.toLowerCase().includes(this.query)
    );
  }

  verDetalle(id: number) {
    this.servG.irA(`/m2-ch-listar-detalle-choferes/${id}`);
  }

  irANuevo() {
    this.servG.irA('/m2-ch-registrar-chofer/0');
  }
}