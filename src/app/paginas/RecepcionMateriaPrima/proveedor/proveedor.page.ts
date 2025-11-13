import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonButtons, IonBackButton, IonIcon, IonList, IonLabel, IonItem, IonInput } from '@ionic/angular/standalone';
import { GeneralService } from 'src/app/servicios/general.service';
import { ActivatedRoute } from '@angular/router';

import { LoadingController } from '@ionic/angular';
import { ProveedoresService } from 'src/app/servicios/proveedores.service';

@Component({
  selector: 'app-proveedor',
  templateUrl: './proveedor.page.html',
  styleUrls: ['./proveedor.page.scss'],
  standalone: true,
  imports: [IonInput, IonItem, IonLabel, IonList, IonIcon, IonBackButton, IonButtons, IonButton, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class ProveedorPage implements OnInit {

  public id: number = 0;

  objProveedor: any = {
    proveedor_id: 0,
    proveedor_ruc: "",
    proveedor_codigo: "",
    proveedor_nombre: "",
    proveedor_camaronera: "",
    proveedor_contacto: "",
    chofer_direccion: "",

  }

  constructor(
    public servG: GeneralService,
    private loading: LoadingController,
    private servProveedores: ProveedoresService,
    private route: ActivatedRoute
  ) {
    this.id = this.route.snapshot.params["id"] ? this.route.snapshot.params["id"] : 0;
    console.log("id:" + this.id);
  }

  ngOnInit() {
  }

  async ionViewWillEnter() {
    if (this.id > 0) {
      let l = await this.loading.create();
      l.present();
      await this.servProveedores.fun_ProveedoresxId(this.id).subscribe(
        (datos: any) => {
          l.dismiss();
          if (datos.proveedor_id > 0) {
            this.objProveedor = datos;
          } else {
            this.servG.fun_Mensaje(" El Proveedor no existe");
          }
        }, (error) => {
          l.dismiss();
          this.servG.fun_Mensaje("Error al consultar Proveedor");
          this.servG.irA('/proveedores');
        }
      );
    }

  }

  async Grabar() {
    if (!this.objProveedor.proveedor_ruc || this.objProveedor.proveedor_ruc.trim() === '') {
      this.servG.fun_Mensaje("Debe registrar RUC", 'warning');
      return;
    }

    if (!this.objProveedor.proveedor_codigo || this.objProveedor.proveedor_codigo.trim() === '') {
      this.servG.fun_Mensaje("Debe registrar Código asignado al Proveedor", 'warning');
      return;
    }

    if (!this.objProveedor.proveedor_nombre || this.objProveedor.proveedor_nombre.trim() === '') {
      this.servG.fun_Mensaje("Debe registrar el Nombre", 'warning');
      return;
    }

    if (!this.objProveedor.proveedor_camaronera || this.objProveedor.proveedor_camaronera.trim() === '') {
      this.servG.fun_Mensaje("Debe registrar la Camaronera", 'warning');
      return;
    }

    if (!this.objProveedor.proveedor_contacto || this.objProveedor.proveedor_contacto.trim() === '') {
      this.servG.fun_Mensaje("Debe registrar el Contacto", 'warning');
      return;
    }

    if (!this.objProveedor.chofer_direccion || this.objProveedor.chofer_direccion.trim() === '') {
      this.servG.fun_Mensaje("Debe registrar la Dirección", 'warning');
      return;
    }
    else {
      // si todos los datos fueron validados
      let l = await this.loading.create();
      l.present();
      await this.servProveedores.GrabarProveedores(this.objProveedor).subscribe(
        (datos: any) => {
          l.dismiss();
          this.servG.fun_Mensaje("Se registró con éxito");
          if (datos.proveedor_id > 0) {
            this.servG.irA('/proveedores');
          }
        }, (error) => {
          l.dismiss();
          this.servG.fun_Mensaje('Error al grabar Proveedor', 'danger')
        }
      );
    }
    this.servG.irA('/proveedores');
  }

}
