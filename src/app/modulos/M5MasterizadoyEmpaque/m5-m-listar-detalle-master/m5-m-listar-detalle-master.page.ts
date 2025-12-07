// src/app/modulos/M5MasterizadoyEmpaque/m5-m-listar-detalle-master/m5-m-listar-detalle-master.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule, LoadingController, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { MasterizadoService } from 'src/app/servicios/masterizado.service';
import { SocketService } from 'src/app/servicios/socket.service';

@Component({
  selector: 'app-m5-m-listar-detalle-master',
  templateUrl: './m5-m-listar-detalle-master.page.html',
  styleUrls: ['./m5-m-listar-detalle-master.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M5MListarDetalleMasterPage implements OnInit {

  objMaster: any = {
    masterizado_id: 0,
    lote_id: 0,
    lote_codigo: '',
    coche_id: 0,
    coche_descripcion: '',
    usuario_id: 0,
    usuario_nombre: '',
    master_type: '12',
    masterizado_fecha: '',
    masterizado_total_libras: 0,
    masterizado_total_cajas: 0,
    masterizado_total_master: 0,
    masterizado_observaciones: '',
    masterizado_estado: 'pendiente'
  };

  constructor(
    public servG: GeneralService,
    private servMasterizado: MasterizadoService,
    private route: ActivatedRoute,
    private loading: LoadingController,
    private alert: AlertController,
    private socketService: SocketService
  ) { }

  ngOnInit() {
    const id = Number(this.route.snapshot.params['id']);
    this.cargarMaster(id);

    this.socketService.listen('masterizado_actualizado')
      .subscribe((payload: any) => {
        if (payload?.masterizado_id === this.objMaster.masterizado_id) {
          this.cargarMaster(this.objMaster.masterizado_id);
        }
      });
  }

  async cargarMaster(id: number) {
    const l = await this.loading.create({ message: 'Cargando detalle...' });
    await l.present();

    this.servMasterizado.fun_MasterizadoxId(id).subscribe(
      (res: any) => {
        this.objMaster = res;
        l.dismiss();
      },
      err => {
        console.error(err);
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar detalle', 'danger');
        this.servG.irA('/m5-m-listar-master');
      }
    );
  }

  getMasterTypeLabel(): string {
    switch (this.objMaster.master_type) {
      case '6':  return '6 cajas por master';
      case '10': return '10 cajas por master';
      case '12': return '12 cajas por master';
      default:   return this.objMaster.master_type || 'N/D';
    }
  }

  editar() {
    this.servG.irA('/m5-m-registrar-master/' + this.objMaster.masterizado_id);
  }

  async eliminar() {
    const alert = await this.alert.create({
      header: 'Confirmar',
      message: `¿Eliminar master ID ${this.objMaster.masterizado_id}?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Sí',
          handler: async () => {
            const l = await this.loading.create({ message: 'Eliminando...' });
            await l.present();

            this.servMasterizado.Masterizado_Borrar(this.objMaster.masterizado_id)
              .subscribe(
                () => {
                  l.dismiss();
                  this.socketService.emit('masterizado_eliminado', { masterizado_id: this.objMaster.masterizado_id });
                  this.servG.fun_Mensaje('Eliminado con éxito');
                  this.servG.irA('/m5-m-listar-master');
                },
                err => {
                  console.error(err);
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
