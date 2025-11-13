/* import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeneralService } from 'src/app/servicios/general.service';
import { ProveedoresService } from 'src/app/servicios/proveedores.service';
import { LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-m2-p-listar-proveedores',
  templateUrl: './m2-p-listar-proveedores.page.html',
  styleUrls: ['./m2-p-listar-proveedores.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M2PListarProveedoresPage implements OnInit {

listaProveedores: any[] = [];

  constructor(
    public servG: GeneralService,
    private servProveedores: ProveedoresService,
    private loading: LoadingController
  ) {}

  ngOnInit() {}

  ionViewWillEnter() {
    this.cargarProveedores();
  }

  async cargarProveedores() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servProveedores.fun_listarProveedores().subscribe(
      (res: any) => {
        this.listaProveedores = res;
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar proveedores', 'danger');
      }
    );
  }

  verDetalle(id: number) {
    this.servG.irA(`/m2-p-listar-detalle-proveedores/${id}`);
  }

  irANuevo() {
    this.servG.irA('/m2-p-registrar-proveedor/0');
  }

}
 */

import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeneralService } from 'src/app/servicios/general.service';
import { ProveedoresService } from 'src/app/servicios/proveedores.service';
import { LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-m2-p-listar-proveedores',
  templateUrl: './m2-p-listar-proveedores.page.html',
  styleUrls: ['./m2-p-listar-proveedores.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M2PListarProveedoresPage implements OnInit {

  listaProveedores: any[] = [];
  listaFiltrada: any[] = [];
  query: string = '';

  constructor(
    public servG: GeneralService,
    private servProveedores: ProveedoresService,
    private loading: LoadingController
  ) { }

  ngOnInit() { }

  ionViewWillEnter() {
    this.cargarProveedores();
  }

  async cargarProveedores() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servProveedores.fun_listarProveedores().subscribe(
      (res: any) => {
        this.listaProveedores = res;
        this.filtrar({ target: { value: this.query } });
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar proveedores', 'danger');
      }
    );
  }

  filtrar(event: any) {
    this.query = event.target.value.toLowerCase();
    this.listaFiltrada = this.listaProveedores.filter(p =>
      p.proveedor_nombre.toLowerCase().includes(this.query)
    );
  }

  verDetalle(id: number) {
    this.servG.irA(`/m2-p-listar-detalle-proveedores/${id}`);
  }

  irANuevo() {
    this.servG.irA('/m2-p-registrar-proveedor/0');
  }
}