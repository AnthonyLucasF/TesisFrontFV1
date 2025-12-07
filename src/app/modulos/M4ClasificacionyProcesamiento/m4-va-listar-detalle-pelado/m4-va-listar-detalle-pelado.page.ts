// src/app/m4-va-listar-detalle-pelado/m4-va-listar-detalle-pelado.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { PeladoService } from 'src/app/servicios/pelado.service';
import { LoadingController, AlertController } from '@ionic/angular';
import { SocketService } from 'src/app/servicios/socket.service';

@Component({
  selector: 'app-m4-va-listar-detalle-pelado',
  templateUrl: './m4-va-listar-detalle-pelado.page.html',
  styleUrls: ['./m4-va-listar-detalle-pelado.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M4VAListarDetallePeladoPage implements OnInit {

  objPelado: any = {};

  constructor(
    public servG: GeneralService,
    private servPelado: PeladoService,
    private route: ActivatedRoute,
    private loading: LoadingController,
    private alert: AlertController,
    private socketService: SocketService
  ) { }

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.cargarPelado(id);
  }

  async cargarPelado(id: number) {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servPelado.fun_PeladoxId(id).subscribe(
      (res: any) => {
        this.objPelado = res;
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar detalle', 'danger');
        this.servG.irA('/m4-va-listar-pelado');
      }
    );
  }

  editar() {
    this.servG.irA(`/m4-va-registrar-pelado/${this.objPelado.pelado_id}`);
  }

  async eliminar() {
    const alert = await this.alert.create({
      header: 'Confirmar',
      message: `¿Eliminar pelado ID ${this.objPelado.pelado_id}?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Sí',
          handler: async () => {
            const l = await this.loading.create({ message: 'Eliminando...' });
            l.present();
            this.servPelado.Pelado_Borrar(this.objPelado.pelado_id).subscribe(
              () => {
                l.dismiss();
                this.socketService.emit('pelado_eliminado', { pelado_id: this.objPelado.pelado_id });
                this.servG.fun_Mensaje('Eliminado con éxito');
                this.servG.irA('/m4-va-listar-pelado');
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