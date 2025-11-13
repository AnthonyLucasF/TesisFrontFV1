import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonBackButton, IonButtons, IonIcon, IonList, IonItemOptions, IonItemOption, IonItemSliding, IonItem, IonLabel } from '@ionic/angular/standalone';
import { GeneralService } from 'src/app/servicios/general.service';

import { AlertController, LoadingController } from '@ionic/angular';
import { ProveedoresService } from 'src/app/servicios/proveedores.service';

@Component({
  selector: 'app-proveedores',
  templateUrl: './proveedores.page.html',
  styleUrls: ['./proveedores.page.scss'],
  standalone: true,
  imports: [IonLabel, IonItem, IonItemOption, IonItemOptions, IonList, IonIcon, IonButtons, IonBackButton, IonButton, IonContent, IonHeader, IonTitle, IonToolbar, IonItemSliding, CommonModule, FormsModule]
})
export class ProveedoresPage implements OnInit {

  listaProveedores: any[] = [];

  constructor(
    public servG: GeneralService,
    private loading: LoadingController,
    private servProveedores: ProveedoresService,
    private alert: AlertController
  ) { }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.cargarProveedores();
  }

  async cargarProveedores() {
    let l = await this.loading.create();
    l.present();
    this.servProveedores.fun_listarProveedores().subscribe(
      (respuesta: any) => {
        this.listaProveedores = respuesta;
        console.log(this.listaProveedores);
        l.dismiss();
      }, (error: any) => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al recuperar los Proveedores", 'danger');
      }
    );
  }

  fun_editar(id: any, ionItemSliding: IonItemSliding) {
    ionItemSliding.close();
    console.log(id);
    this.servG.irA('/proveedor/' + id);
  }

  async fun_eliminar(proveedor: any, ionItemSliding: IonItemSliding) {
    console.log(proveedor);
    ionItemSliding.close();
    let alert = await this.alert.create({
      header: 'Confirmación',
      message: '¿Está seguro que desea eliminar al Proveedor [' + proveedor.proveedor_id + ']?',
      buttons: [
        {
          text: 'Si',
          handler: async () => {
            let l = await this.loading.create({
              message: 'Borrando...'
            });
            l.present();
            //borrar
            await this.servProveedores.Proveedores_Borrar(proveedor.proveedor_id).subscribe(
              (datos: any) => {
                l.dismiss();
                this.servG.fun_Mensaje(datos.message);
                this.cargarProveedores();
              }, (error) => {
                l.dismiss();
              }
            )
            this.cargarProveedores();
          }
        },
        {
          text: 'No',
          handler: () => { }
        }
      ]
    });
    alert.present();
  }


}
