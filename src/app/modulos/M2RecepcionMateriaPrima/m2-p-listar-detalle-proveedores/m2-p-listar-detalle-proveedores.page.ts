// src/app/m2-p-listar-detalle-proveedores/m2-p-listar-detalle-proveedores.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { ProveedoresService } from 'src/app/servicios/proveedores.service';
import { LoadingController, AlertController } from '@ionic/angular';

@Component({
  selector: 'app-m2-p-listar-detalle-proveedores',
  templateUrl: './m2-p-listar-detalle-proveedores.page.html',
  styleUrls: ['./m2-p-listar-detalle-proveedores.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M2PListarDetalleProveedoresPage implements OnInit {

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
    private loading: LoadingController,
    private alert: AlertController
  ) { }

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.cargarDetalle(id);
  }

  async cargarDetalle(id: number) {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servProveedores.fun_ProveedoresxId(id).subscribe(
      (res: any) => {
        this.objProveedor = res;
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar detalle', 'danger');
        this.servG.irA('/m2-p-listar-proveedores');
      }
    );
  }

  editar() {
    this.servG.irA(`/m2-p-registrar-proveedor/${this.objProveedor.proveedor_id}`);
  }

  async eliminar() {
    const alert = await this.alert.create({
      header: 'Confirmar',
      message: `¿Eliminar proveedor ${this.objProveedor.proveedor_nombre}?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Sí',
          handler: async () => {
            const l = await this.loading.create({ message: 'Eliminando...' });
            l.present();
            this.servProveedores.Proveedores_Borrar(this.objProveedor.proveedor_id).subscribe(
              () => {
                l.dismiss();
                this.servG.fun_Mensaje('Eliminado con éxito');
                this.servG.irA('/m2-p-listar-proveedores');
              },
              (err) => {
                l.dismiss();
                this.servG.fun_Mensaje('Error al eliminar', 'danger');
              }
            );
          }
        }
      ]
    });
    await alert.present();
  }
}