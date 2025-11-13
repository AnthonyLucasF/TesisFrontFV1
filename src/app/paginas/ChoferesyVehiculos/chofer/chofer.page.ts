import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonButtons, IonBackButton, IonIcon, IonList, IonLabel, IonItem, IonInput } from '@ionic/angular/standalone';

import { LoadingController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { ChoferesService } from 'src/app/servicios/choferes.service';

@Component({
  selector: 'app-chofer',
  templateUrl: './chofer.page.html',
  styleUrls: ['./chofer.page.scss'],
  standalone: true,
  imports: [IonInput, IonItem, IonLabel, IonList, IonIcon, IonBackButton, IonButtons, IonButton, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class ChoferPage implements OnInit {

  public id: number = 0;

  objChofer: any = {
    chofer_id: 0,
    chofer_cedula: "",
    chofer_nombre: "",
    chofer_telefono: "",
    chofer_licencia: "",

  }

  constructor(
    public servG: GeneralService,
    private loading: LoadingController,
    private servChoferes: ChoferesService,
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
      await this.servChoferes.fun_ChoferesxId(this.id).subscribe(
        (datos: any) => {
          l.dismiss();
          if (datos.chofer_id > 0) {
            this.objChofer = datos;
          } else {
            this.servG.fun_Mensaje(" El Chofer no existe");
          }
        }, (error) => {
          l.dismiss();
          this.servG.fun_Mensaje("Error al consultar Chofer");
          this.servG.irA('/choferes');
        }
      );
    }
  }

  async Grabar() {
    if (!this.objChofer.chofer_cedula || this.objChofer.chofer_cedula.trim() === '') {
      this.servG.fun_Mensaje("Debe registrar la Cédula", 'warning');
      return;
    }

    if (!this.objChofer.chofer_nombre || this.objChofer.chofer_nombre.trim() === '') {
      this.servG.fun_Mensaje("Debe registrar el Nombre", 'warning');
      return;
    }

    if (!this.objChofer.chofer_telefono || this.objChofer.chofer_telefono.trim() === '') {
      this.servG.fun_Mensaje("Debe registrar el Teléfono", 'warning');
      return;
    }
    
    if (!this.objChofer.chofer_licencia || this.objChofer.chofer_licencia.trim() === '') {
      this.servG.fun_Mensaje("Debe registrar la Licencia", 'warning');
      return;
    }
    else {
      // si todos los datos fueron validados
      let l = await this.loading.create();
      l.present();
      await this.servChoferes.GrabarChofer(this.objChofer).subscribe(
        (datos: any) => {
          l.dismiss();
          this.servG.fun_Mensaje("Se registró con éxito");
          if (datos.chofer_id > 0) {
            this.servG.irA('/choferes');
          }
        }, (error) => {
          l.dismiss();
          this.servG.fun_Mensaje('Error al grabar Chofer', 'danger')
        }
      );
    }
    this.servG.irA('/choferes');
  }

}
