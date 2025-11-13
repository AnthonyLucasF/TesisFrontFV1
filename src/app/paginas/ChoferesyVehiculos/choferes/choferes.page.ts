import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonBackButton, IonButtons, IonIcon, IonList, IonItemOptions, IonItemOption, IonItemSliding, IonItem, IonLabel } from '@ionic/angular/standalone';

import { AlertController, LoadingController } from '@ionic/angular';
import { GeneralService } from 'src/app/servicios/general.service';
import { ChoferesService } from 'src/app/servicios/choferes.service';

@Component({
  selector: 'app-choferes',
  templateUrl: './choferes.page.html',
  styleUrls: ['./choferes.page.scss'],
  standalone: true,
  imports: [IonLabel, IonItem, IonItemOption, IonItemOptions, IonList, IonIcon, IonButtons, IonBackButton, IonButton, IonContent, IonHeader, IonTitle, IonToolbar, IonItemSliding, CommonModule, FormsModule]
})
export class ChoferesPage implements OnInit {

  listaChoferes: any[] = [];

  constructor(
    public servG: GeneralService,
    private loading: LoadingController,
    private servChoferes: ChoferesService,
    private alert: AlertController
  ) { }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.cargarChoferes();
  }

  async cargarChoferes() {
    let l = await this.loading.create();
    l.present();
    this.servChoferes.fun_listarChoferes().subscribe(
      (respuesta: any) => {
        this.listaChoferes = respuesta;
        console.log(this.listaChoferes);
        l.dismiss();
      }, (error: any) => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al recuperar los Choferes", 'danger');
      }
    );
  }

  fun_editar(id: any, ionItemSliding: IonItemSliding) {
    ionItemSliding.close();
    console.log(id);
    this.servG.irA('/chofer/' + id);
  }

  async fun_eliminar(chofer: any, ionItemSliding: IonItemSliding) {
    console.log(chofer);
    ionItemSliding.close();
    let alert = await this.alert.create({
      header: 'Confirmación',
      message: '¿Está seguro que desea eliminar al Chofer [' + chofer.chofer_nombre + ']?',
      buttons: [
        {
          text: 'Si',
          handler: async () => {
            let l = await this.loading.create({
              message: 'Borrando...'
            });
            l.present();
            //borrar
            await this.servChoferes.Chofer_Borrar(chofer.chofer_id).subscribe(
              (datos: any) => {
                l.dismiss();
                this.servG.fun_Mensaje(datos.message);
                this.cargarChoferes();
              }, (error) => {
                l.dismiss();
              }
            )
            this.cargarChoferes();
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
