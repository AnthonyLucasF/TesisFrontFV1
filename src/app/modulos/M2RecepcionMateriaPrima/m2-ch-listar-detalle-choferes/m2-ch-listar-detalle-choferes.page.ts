import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { ChoferesService } from 'src/app/servicios/choferes.service';
import { LoadingController, AlertController } from '@ionic/angular';

@Component({
  selector: 'app-m2-ch-listar-detalle-choferes',
  templateUrl: './m2-ch-listar-detalle-choferes.page.html',
  styleUrls: ['./m2-ch-listar-detalle-choferes.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M2ChListarDetalleChoferesPage implements OnInit {

  id: number = 0;

  objChofer: any = {
    chofer_id: 0,
    chofer_cedula: '',
    chofer_nombre: '',
    chofer_telefono: '',
    chofer_licencia: '',
    vehiculo_placa: ''
  };

  constructor(
    public servG: GeneralService,
    private servChoferes: ChoferesService,
    private route: ActivatedRoute,
    private loading: LoadingController,
    private alert: AlertController
  ) { }

  ngOnInit() {
    //const id = this.route.snapshot.params['id'];
    //this.cargarDetalle(id);
    this.id = this.route.snapshot.params['id'];
    this.cargarChofer();
  }

  /*   async cargarDetalle(id: number) {
      const l = await this.loading.create({ message: 'Cargando...' });
      l.present();
      this.servChoferes.fun_ChoferesxId(id).subscribe(
        (res: any) => {
          this.objChofer = res;
          l.dismiss();
        },
        (err) => {
          l.dismiss();
          this.servG.fun_Mensaje('Error al cargar detalle', 'danger');
          this.servG.irA('/m2-ch-listar-choferes');
        }
      );
    } */

  async cargarChofer() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servChoferes.fun_ChoferesxId(this.id).subscribe(
      (res: any) => {
        this.objChofer = res;
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar detalle', 'danger');
        this.servG.irA('/m2-ch-listar-choferes');
      }
    );
  }

  editar() {
    this.servG.irA(`/m2-ch-registrar-chofer/${this.objChofer.chofer_id}`);
  }

  async eliminar() {
    const alert = await this.alert.create({
      header: 'Confirmar',
      message: '¿Eliminar este chofer?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Sí',
          handler: async () => {
            const l = await this.loading.create({ message: 'Eliminando...' });
            l.present();
            this.servChoferes.Chofer_Borrar(this.objChofer.chofer_id).subscribe(
              () => {
                l.dismiss();
                this.servG.fun_Mensaje('Eliminado con éxito');
                this.servG.irA('/m2-ch-listar-choferes');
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