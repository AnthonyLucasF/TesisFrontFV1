// src/app/m4-va-listar-detalle-descabezado/m4-va-listar-detalle-descabezado.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { DescabezadoService } from 'src/app/servicios/descabezado.service';
import { LoadingController, AlertController } from '@ionic/angular';
import { SocketService } from 'src/app/servicios/socket.service';

@Component({
  selector: 'app-m4-va-listar-detalle-descabezado',
  templateUrl: './m4-va-listar-detalle-descabezado.page.html',
  styleUrls: ['./m4-va-listar-detalle-descabezado.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M4VAListarDetalleDescabezadoPage implements OnInit {

  objDescabezado: any = {};

  constructor(
    public servG: GeneralService,
    private servDescabezado: DescabezadoService,
    private route: ActivatedRoute,
    private loading: LoadingController,
    private alert: AlertController,
    private socketService: SocketService
  ) { }

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.cargarDescabezado(id);
  }

  async cargarDescabezado(id: number) {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servDescabezado.fun_DescabezadoxId(id).subscribe(
      (res: any) => {
        this.objDescabezado = res;
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar detalle', 'danger');
        this.servG.irA('/m4-va-listar-descabezado');
      }
    );
  }

  editar() {
    this.servG.irA(`/m4-va-registrar-descabezado/${this.objDescabezado.descabezado_id}`);
  }

  async eliminar() {
    const alert = await this.alert.create({
      header: 'Confirmar',
      message: `¿Eliminar descabezado ID ${this.objDescabezado.descabezado_id}?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Sí',
          handler: async () => {
            const l = await this.loading.create({ message: 'Eliminando...' });
            l.present();
            this.servDescabezado.Descabezado_Borrar(this.objDescabezado.descabezado_id).subscribe(
              () => {
                l.dismiss();
                this.socketService.emit('descabezado_eliminado', { descabezado_id: this.objDescabezado.descabezado_id });
                this.servG.fun_Mensaje('Eliminado con éxito');
                this.servG.irA('/m4-va-listar-descabezado');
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