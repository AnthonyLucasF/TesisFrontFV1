// src/app/m2-p-registrar-proveedor/m2-p-registrar-proveedor.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { ProveedoresService } from 'src/app/servicios/proveedores.service';
import { LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-m2-p-registrar-proveedor',
  templateUrl: './m2-p-registrar-proveedor.page.html',
  styleUrls: ['./m2-p-registrar-proveedor.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M2PRegistrarProveedorPage implements OnInit {

  id: number = 0;
  objProveedor: any = {
    proveedor_id: 0,
    proveedor_ruc: '',
    proveedor_codigo: '',
    proveedor_nombre: '',
    proveedor_camaronera: '',
    proveedor_contacto: '',
    proveedor_direccion: ''
  };

  constructor(
    public servG: GeneralService,
    private servProveedores: ProveedoresService,
    private route: ActivatedRoute,
    private loading: LoadingController
  ) {
    this.id = this.route.snapshot.params['id'] ? +this.route.snapshot.params['id'] : 0;
  }

  ngOnInit() {}

  ionViewWillEnter() {
    if (this.id > 0) {
      this.cargarProveedor();
    }
  }

  async cargarProveedor() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servProveedores.fun_ProveedoresxId(this.id).subscribe(
      (res: any) => {
        this.objProveedor = res;
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar', 'danger');
        this.servG.irA('/m2-p-listar-proveedores');
      }
    );
  }

  async Grabar() {
    if (!this.objProveedor.proveedor_ruc.trim()) {
      this.servG.fun_Mensaje('RUC requerido', 'warning');
      return;
    }
    if (!/^\d{13}$/.test(this.objProveedor.proveedor_ruc)) {
      this.servG.fun_Mensaje('RUC inválido (13 dígitos números)', 'warning');
      return;
    }
    if (!this.objProveedor.proveedor_codigo.trim()) {
      this.servG.fun_Mensaje('Código requerido', 'warning');
      return;
    }
    if (!this.objProveedor.proveedor_nombre.trim()) {
      this.servG.fun_Mensaje('Nombre requerido', 'warning');
      return;
    }
    if (!this.objProveedor.proveedor_camaronera.trim()) {
      this.servG.fun_Mensaje('Camaronera requerida', 'warning');
      return;
    }
    if (!this.objProveedor.proveedor_contacto.trim()) {
      this.servG.fun_Mensaje('Contacto requerido', 'warning');
      return;
    }
    if (!this.objProveedor.proveedor_direccion.trim()) {
      this.servG.fun_Mensaje('Dirección requerida', 'warning');
      return;
    }

    const l = await this.loading.create({ message: 'Guardando...' });
    l.present();
    this.servProveedores.GrabarProveedores(this.objProveedor).subscribe(
      (res: any) => {
        l.dismiss();
        this.servG.fun_Mensaje('Guardado con éxito');
        this.servG.irA('/m2-p-listar-proveedores');
      },
      (err) => {
        l.dismiss();
        if (err.status === 409) { // Asumiendo backend retorna 409 para duplicado
          this.servG.fun_Mensaje('No se puede ingresar un proveedor con un RUC ya existente', 'danger');
        } else {
          this.servG.fun_Mensaje('Error al guardar: ' + err.message, 'danger');
        }
      }
    );
  }
}