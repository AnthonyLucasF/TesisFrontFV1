import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonBackButton, IonButtons, IonIcon, IonList, IonItemOptions, IonItemOption, IonItemSliding, IonItem, IonLabel } from '@ionic/angular/standalone';

import { GeneralService } from 'src/app/servicios/general.service';
import { LotesService } from 'src/app/servicios/lotes.service';
import { ProveedoresService } from 'src/app/servicios/proveedores.service';
import { ChoferesService } from 'src/app/servicios/choferes.service';
import { VehiculosService } from 'src/app/servicios/vehiculos.service';
import { UsuariosService } from 'src/app/servicios/usuarios.service';
import { TiposService } from 'src/app/servicios/tipos.service';

import { AlertController, LoadingController, ToastController } from '@ionic/angular';
import { SocketService } from 'src/app/servicios/socket.service';
import { DefectosService } from 'src/app/servicios/defectos.service';

@Component({
  selector: 'app-lotes',
  templateUrl: './lotes.page.html',
  styleUrls: ['./lotes.page.scss'],
  standalone: true,
  imports: [IonLabel, IonItem, IonItemOption, IonItemOptions, IonList, IonIcon, IonButtons, IonBackButton, IonButton, IonContent, IonHeader, IonTitle, IonToolbar, IonItemSliding, CommonModule, FormsModule]
})
export class LotesPage implements OnInit {

  listaLotes: any[] = [];
  public listaTipos: any[] = [];
  public listaVehiculos: any[] = [];
  public listaChoferes: any[] = [];
  public listaProveedores: any[] = [];
  public listaUsuarios: any[] = [];

  constructor(
    public servG: GeneralService,
    private loading: LoadingController,
    private servLotes: LotesService,
    private servTipos: TiposService,
    private servVehiculos: VehiculosService,
    private servChoferes: ChoferesService,
    private servProveedores: ProveedoresService,
    private servUsuarios: UsuariosService,
    private servDefectos: DefectosService,
    private alert: AlertController,
    private socketService: SocketService,
    private toastCtrl: ToastController
  ) { }

  ngOnInit() {
    // Socket se moverá a ionViewWillEnter después de cargar todos los datos
  }

// defects.page.ts (actualizado para listar lotes)
ionViewWillEnter() {
  this.cargarLotesConDefectos();
}

async cargarLotesConDefectos() {
  const l = await this.loading.create();
  l.present();
  this.servDefectos.fun_listarDefectos().subscribe(
    (defectos: any[]) => {
      const loteIdsUnicos = [...new Set(defectos.map(d => d.lote_id))];
      this.servLotes.fun_listarLotes().subscribe((lotes: any[]) => {
        this.listaLotes = lotes.filter(l => loteIdsUnicos.includes(l.lote_id));
        l.dismiss();
      });
    },
    (error) => {
      l.dismiss();
      this.servG.fun_Mensaje("Error al recuperar lotes con defectos", 'danger');
    }
  );
}

fun_irADefectosPorLote(lote_id: number) {
  this.servG.irA('/defectos-lote/' + lote_id); // 👉 Navega a la nueva página
}

  escucharWebSocket() {
    this.socketService.listen("nuevo_lote").subscribe(async (nuevo: any) => {
      const tipo = this.listaTipos.find(t => t.tipo_id === nuevo.tipo_id);
      const vehiculo = this.listaVehiculos.find(v => v.vehiculo_id === nuevo.vehiculo_id);
      const chofer = this.listaChoferes.find(c => c.chofer_id === nuevo.chofer_id);
      const proveedor = this.listaProveedores.find(p => p.proveedor_id === nuevo.proveedor_id);
      const usuario = this.listaUsuarios.find(u => u.usuario_id === nuevo.usuario_id);

      const loteFormateado = {
        ...nuevo,
        lote_tipo_descripcion: tipo ? tipo.tipo_descripcion : 'Desconocido',
        lote_vehiculo_placa: vehiculo ? vehiculo.vehiculo_placa : 'Desconocido',
        lote_chofer_nombre: chofer ? chofer.chofer_nombre : 'Desconocido',
        lote_proveedor_nombre: proveedor ? proveedor.proveedor_nombre : 'Desconocido',
        lote_usuario_nombre: usuario ? usuario.usuario_nombre : 'Desconocido',
      };

      const existe = this.listaLotes.some(l => l.lote_id === nuevo.lote_id);
      if (!existe) {
        this.listaLotes.unshift(loteFormateado);
        console.log("✅ Nuevo lote recibido en tiempo real:", loteFormateado);

        const toast = await this.toastCtrl.create({
          message: `📦 Nuevo lote [${loteFormateado.lote_codigo}] recibido`,
          duration: 3000,
          color: 'success',
          position: 'top'
        });
        toast.present();

        const audio = new Audio('assets/sounds/notificacion.mp3');
        audio.play().catch(err => console.warn('No se pudo reproducir el sonido:', err));
      }
    });

    this.socketService.listen("lote_actualizado").subscribe(async (actualizado: any) => {
      const index = this.listaLotes.findIndex(l => l.lote_id === actualizado.lote_id);
      if (index !== -1) {
        const tipo = this.listaTipos.find(t => t.tipo_id === actualizado.tipo_id);
        const vehiculo = this.listaVehiculos.find(v => v.vehiculo_id === actualizado.vehiculo_id);
        const chofer = this.listaChoferes.find(c => c.chofer_id === actualizado.chofer_id);
        const proveedor = this.listaProveedores.find(p => p.proveedor_id === actualizado.proveedor_id);
        const usuario = this.listaUsuarios.find(u => u.usuario_id === actualizado.usuario_id);

        this.listaLotes[index] = {
          ...actualizado,
          lote_tipo_descripcion: tipo ? tipo.tipo_descripcion : 'Desconocido',
          lote_vehiculo_placa: vehiculo ? vehiculo.vehiculo_placa : 'Desconocido',
          lote_chofer_nombre: chofer ? chofer.chofer_nombre : 'Desconocido',
          lote_proveedor_nombre: proveedor ? proveedor.proveedor_nombre : 'Desconocido',
          lote_usuario_nombre: usuario ? usuario.usuario_nombre : 'Desconocido',
        };

        console.log("🔄 Lote actualizado en tiempo real:", this.listaLotes[index]);

        const toast = await this.toastCtrl.create({
          message: `✅ Lote [${actualizado.lote_codigo}] actualizado`,
          duration: 2500,
          color: 'tertiary',
          position: 'top'
        });
        toast.present();
      }
    });
  }

  async cargarTipos() {
    const l = await this.loading.create();
    l.present();
    this.servTipos.fun_listarTipos().subscribe(
      (respuesta) => { this.listaTipos = respuesta; l.dismiss(); },
      (_) => { l.dismiss(); this.servG.fun_Mensaje("Error al cargar Tipos", 'danger'); }
    );
  }

  async cargarVehiculos() {
    const l = await this.loading.create();
    l.present();
    this.servVehiculos.fun_listarVehiculos().subscribe(
      (respuesta) => { this.listaVehiculos = respuesta; l.dismiss(); },
      (_) => { l.dismiss(); this.servG.fun_Mensaje("Error al cargar Vehículos", 'danger'); }
    );
  }

  async cargarChoferes() {
    const l = await this.loading.create();
    l.present();
    this.servChoferes.fun_listarChoferes().subscribe(
      (respuesta) => { this.listaChoferes = respuesta; l.dismiss(); },
      (_) => { l.dismiss(); this.servG.fun_Mensaje("Error al cargar Choferes", 'danger'); }
    );
  }

  async cargarUsuarios() {
    const l = await this.loading.create();
    l.present();
    this.servUsuarios.fun_listarUsuarios().subscribe(
      (respuesta) => { this.listaUsuarios = respuesta; l.dismiss(); },
      (_) => { l.dismiss(); this.servG.fun_Mensaje("Error al cargar Usuarios", 'danger'); }
    );
  }

  async cargarProveedores() {
    const l = await this.loading.create();
    l.present();
    this.servProveedores.fun_listarProveedores().subscribe(
      (respuesta) => { this.listaProveedores = respuesta; l.dismiss(); },
      (_) => { l.dismiss(); this.servG.fun_Mensaje("Error al cargar Proveedores", 'danger'); }
    );
  }

  async cargarLotes() {
    const l = await this.loading.create();
    l.present();
    this.servLotes.fun_listarLotes().subscribe(
      (respuesta) => {
        this.listaLotes = respuesta.map((lote: any) => {
          const tipo = this.listaTipos.find(t => t.tipo_id === lote.tipo_id);
          const vehiculo = this.listaVehiculos.find(v => v.vehiculo_id === lote.vehiculo_id);
          const chofer = this.listaChoferes.find(c => c.chofer_id === lote.chofer_id);
          const proveedor = this.listaProveedores.find(p => p.proveedor_id === lote.proveedor_id);
          const usuario = this.listaUsuarios.find(u => u.usuario_id === lote.usuario_id);

          return {
            ...lote,
            lote_tipo_descripcion: tipo ? tipo.tipo_descripcion : 'Desconocido',
            lote_vehiculo_placa: vehiculo ? vehiculo.vehiculo_placa : 'Desconocido',
            lote_chofer_nombre: chofer ? chofer.chofer_nombre : 'Desconocido',
            lote_proveedor_nombre: proveedor ? proveedor.proveedor_nombre : 'Desconocido',
            lote_usuario_nombre: usuario ? usuario.usuario_nombre : 'Desconocido',
          };
        });
        console.log(this.listaLotes);
        l.dismiss();
      },
      (_) => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al recuperar Lotes (Materia Prima)", 'danger');
      }
    );
  }

  fun_editar(id: any, ionItemSliding: IonItemSliding) {
    ionItemSliding.close();
    this.servG.irA('/lote/' + id);
  }

  async fun_eliminar(lote: any, ionItemSliding: IonItemSliding) {
    ionItemSliding.close();
    const alert = await this.alert.create({
      header: 'Confirmación',
      message: `¿Está seguro que desea eliminar Lote [${lote.lote_codigo}]?`,
      buttons: [
        {
          text: 'Sí',
          handler: async () => {
            const l = await this.loading.create({ message: 'Borrando...' });
            l.present();
            this.servLotes.Lotes_Borrar(lote.lote_id).subscribe(
              (res) => {
                l.dismiss();
                this.servG.fun_Mensaje(res.message);
                this.cargarLotes();
              },
              (_) => l.dismiss()
            );
            this.cargarLotes();
          }
        },
        { text: 'No', role: 'cancel' }
      ]
    });
    alert.present();
  }
}
