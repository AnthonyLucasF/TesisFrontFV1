import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

import { LoadingController } from '@ionic/angular';
import { GeneralService } from 'src/app/servicios/general.service';
import { ActivatedRoute } from '@angular/router';
import { UsuariosService } from 'src/app/servicios/usuarios.service';

@Component({
  selector: 'app-usuario',
  templateUrl: './usuario.page.html',
  styleUrls: ['./usuario.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class UsuarioPage implements OnInit {

  public id: number = 0;

  objUsuario: any = {
    usuario_id: 0,
    usuario_cedula: "",
    usuario_nombre: "",
    usuario_usuario: "",
    usuario_clave: "",
    usuario_estado: "",
    usuario_rol: ""

  }

  constructor(
    public servG: GeneralService,
    private loading: LoadingController,
    private servUsuarios: UsuariosService,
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
      await this.servUsuarios.fun_UsuariosxId(this.id).subscribe(
        (datos: any) => {
          l.dismiss();
          if (datos.usuario_id > 0) {
            this.objUsuario = datos;
          } else {
            this.servG.fun_Mensaje(" El Usuario no existe");
          }
        }, (error) => {
          l.dismiss();
          this.servG.fun_Mensaje("Error al consultar Usuario");
          this.servG.irA('/usuarios');
        }
      );
    }

  }
}
