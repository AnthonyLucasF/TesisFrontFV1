import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonSelectOption, IonDatetime, IonInput, IonItem, IonLabel, IonList, IonIcon, IonBackButton, IonButtons, IonButton, IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

import { GeneralService } from 'src/app/servicios/general.service';
import { AlertController, LoadingController, IonicModule } from '@ionic/angular';
import { LotesService } from 'src/app/servicios/lotes.service';
import { VehiculosService } from 'src/app/servicios/vehiculos.service';
import { ChoferesService } from 'src/app/servicios/choferes.service';
import { ProveedoresService } from 'src/app/servicios/proveedores.service';
import { UsuariosService } from 'src/app/servicios/usuarios.service';
import { ActivatedRoute } from '@angular/router';
import { TiposService } from 'src/app/servicios/tipos.service';
import { SocketService } from 'src/app/servicios/socket.service';

@Component({
  selector: 'app-lote',
  templateUrl: './lote.page.html',
  styleUrls: ['./lote.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class LotePage implements OnInit {

  public id: number = 0;
  public listaTipos: any[] = [];
  public listaVehiculos: any[] = [];
  public listaChoferes: any[] = [];
  public listaUsuarios: any[] = [];
  public listaProveedores: any[] = [];

  objLote: any = {
    lote_id: 0,
    tipo_id: 0,
    vehiculo_id: 0,
    chofer_id: 0,
    lote_codigo: "",
    lote_fecha_ingreso: "", //Date
    lote_hora_ingreso: "", //Time
    proveedor_id: 0,
    lote_libras_remitidas: 0,
    lote_peso_promedio: 0,
    lote_n_piscina: "",
    lote_n_bines: 0,
    lote_n_gavetas_conicas: 0,
    lote_n_gavetas_caladas: 0,
    lote_n_sacos_hielo: 0,
    lote_n_sacos_metasulfito: 0,
    lote_n_sacos_sal: 0,
    lote_observaciones: "",
    usuario_id: 0
  }

  constructor(
    public servG: GeneralService,
    private servLotes: LotesService,
    private servTipos: TiposService,
    private servVehiculos: VehiculosService,
    private servChoferes: ChoferesService,
    private servProveedores: ProveedoresService,
    private servUsuarios: UsuariosService,
    private alert: AlertController,
    private loading: LoadingController,
    private route: ActivatedRoute,

    private socketService: SocketService, // ⬅️ AÑADIDO
  ) {
    this.id = this.route.snapshot.params["id"] ? this.route.snapshot.params["id"] : 0;
    console.log("id:" + this.id);
  }

  ngOnInit() {
    this.cargarTipos();
    this.cargarVehiculos();
    this.cargarChoferes();
    this.cargarUsuarios();
    this.cargarProveedores();
  }

  async ionViewWillEnter() {
    if (this.id > 0) {
      let l = await this.loading.create();
      l.present();
      await this.servLotes.fun_LotesxId(this.id).subscribe(
        (datos: any) => {
          l.dismiss();
          if (datos.lote_id > 0) {
            this.objLote = datos;
          } else {
            this.servG.fun_Mensaje("El Lote (Materia Prima) no existe");
          }
        }, (error) => {
          l.dismiss();
          this.servG.fun_Mensaje("Error al consultar Lote (Materia Prima)");
          this.servG.irA('/lotes');
        }
      )

    }
  }

  async cargarTipos() {
    let l = await this.loading.create();
    l.present();
    this.servTipos.fun_listarTipos().subscribe(
      (respuesta: any) => {
        this.listaTipos = respuesta;
        console.log("Tipos de camarón cargados:", this.listaTipos);
        l.dismiss();
      },
      (error: any) => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al cargar Tipos de camarón", 'danger');
      }
    );
  }

  async cargarVehiculos() {
    let l = await this.loading.create();
    l.present();
    this.servVehiculos.fun_listarVehiculos().subscribe(
      (respuesta: any) => {
        this.listaVehiculos = respuesta;
        console.log("Vehículos cargados:", this.listaVehiculos);
        l.dismiss();
      },
      (error: any) => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al cargar Vehículos", 'danger');
      }
    );
  }

  async cargarChoferes() {
    let l = await this.loading.create();
    l.present();
    this.servChoferes.fun_listarChoferes().subscribe(
      (respuesta: any) => {
        this.listaChoferes = respuesta;
        console.log("Choferes cargados:", this.listaChoferes);
        l.dismiss();
      },
      (error: any) => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al cargar Choferes", 'danger');
      }
    );
  }

  /*   async cargarUsuarios(){
      let l = await this.loading.create();
      l.present();
      this.servUsuarios.fun_listarUsuarios().subscribe(
        (respuesta: any) => {
          this.listaUsuarios = respuesta;
          console.log("Usuarios cargados:", this.listaUsuarios);
          l.dismiss();
        },
        (error: any) => {
          l.dismiss();
          this.servG.fun_Mensaje("Error al cargar Usuarios", 'danger');
        }
      );
    } */

  async cargarUsuarios() {
    let l = await this.loading.create();
    l.present();
    this.servUsuarios.fun_listarUsuarios().subscribe(
      (respuesta: any) => {
        // ✅ Solo mostrar usuarios con rol adecuado
        this.listaUsuarios = respuesta.filter((u: any) => u.usuario_rol === 'RecepcionMateriaPrima');
        console.log("Usuarios cargados (filtrados):", this.listaUsuarios);
        l.dismiss();
      },
      (error: any) => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al cargar Usuarios", 'danger');
      }
    );
  }

  async cargarProveedores() {
    let l = await this.loading.create();
    l.present();
    this.servProveedores.fun_listarProveedores().subscribe(
      (respuesta: any) => {
        this.listaProveedores = respuesta;
        console.log("Proveedores cargados:", this.listaProveedores);
        l.dismiss();
      },
      (error: any) => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al cargar Proveedores", 'danger');
      }
    );
  }

  /*   async Grabar() {
      if (!this.objLote.lote_codigo || this.objLote.lote_codigo.trim() === '') {
        this.servG.fun_Mensaje("Debe registrar el Lote", 'warning');
        return;
      }
      if (!this.objLote.lote_fecha_ingreso || this.objLote.lote_fecha_ingreso.trim() === '') {
        this.servG.fun_Mensaje("Debe registrar la Fecha de recepcióhn", 'warning');
        return;
      }
      if (!this.objLote.lote_hora_ingreso || this.objLote.lote_hora_ingreso.trim() === '') {
        this.servG.fun_Mensaje("Debe registrar la Hora de recepción", 'warning');
        return;
      }
      if (this.objLote.lote_libras_remitidas <= 0) {
        this.servG.fun_Mensaje("La cantidad debe ser mayor a 0", 'warning');
        return;
      }
      if (this.objLote.lote_peso_promedio <= 0) {
        this.servG.fun_Mensaje("La cantidad debe ser mayor a 0", 'warning');
        return;
      }
      if (!this.objLote.lote_n_piscina || this.objLote.lote_n_piscina.trim() === '') {
        this.servG.fun_Mensaje("Debe registrar el Número de Piscina", 'warning');
        return;
      }
      if (this.objLote.lote_n_bines < 0) {
        this.servG.fun_Mensaje("La cantidad debe ser mayor o igual a 0", 'warning');
        return;
      }
      if (this.objLote.lote_n_gavetas_conicas < 0) {
        this.servG.fun_Mensaje("La cantidad debe ser mayor o igual a 0", 'warning');
        return;
      }
      if (this.objLote.lote_n_gavetas_caladas < 0) {
        this.servG.fun_Mensaje("La cantidad debe ser mayoro igual  a 0", 'warning');
        return;
      }
      if (this.objLote.lote_n_sacos_hielo < 0) {
        this.servG.fun_Mensaje("La cantidad debe ser mayoro igual  a 0", 'warning');
        return;
      }
      if (this.objLote.lote_n_sacos_metasulfito < 0) {
        this.servG.fun_Mensaje("La cantidad debe ser mayoro igual  a 0", 'warning');
        return;
      }
      if (!this.objLote.lote_observaciones || this.objLote.lote_observaciones.trim() === '') {
        this.servG.fun_Mensaje("Debe registrar Observaciones", 'warning');
        return;
      }
      if (this.objLote.tipo_id <= 0) {
        this.servG.fun_Mensaje("Debe seleccionar el Tipo de camarón", 'warning');
        return;
      }
      if (this.objLote.vehiculo_id <= 0) {
        this.servG.fun_Mensaje("Debe seleccionar el vehpiculo Proveedor", 'warning');
        return;
      }
      if (this.objLote.chofer_id <= 0) {
        this.servG.fun_Mensaje("Debe seleccionar un Chofer", 'warning');
        return;
      }
      if (this.objLote.proveedor_id <= 0) {
        this.servG.fun_Mensaje("Debe seleccionar un Proveedor", 'warning');
        return;
      }
      else {
        // si todos los datos fueron validados
        let l = await this.loading.create();
        l.present();
        await this.servLotes.GrabarLotes(this.objLote).subscribe(
          (datos: any) => {
            l.dismiss();
            this.servG.fun_Mensaje("Se registró con éxito");
            if (datos.lote_id > 0) {
              this.servG.irA('/lotes');
            }
          }, (error) => {
            l.dismiss();
            this.servG.fun_Mensaje('Error al grabar Lote (Materia Prima)', 'danger')
          }
        );
      }
    }
   */

  async Grabar() {
    if (!this.objLote.lote_codigo || this.objLote.lote_codigo.trim() === '') {
      this.servG.fun_Mensaje("Debe registrar el Lote", 'warning');
      return;
    }
    if (!this.objLote.lote_fecha_ingreso || this.objLote.lote_fecha_ingreso.trim() === '') {
      this.servG.fun_Mensaje("Debe registrar la Fecha de recepción", 'warning');
      return;
    }
    /*     if (!this.objLote.lote_hora_ingreso || this.objLote.lote_hora_ingreso.trim() === '') {
          this.servG.fun_Mensaje("Debe registrar la Hora de recepción", 'warning');
          return;
        } */
    if (this.objLote.lote_hora_ingreso.includes('T')) {
      this.objLote.lote_hora_ingreso = this.objLote.lote_hora_ingreso.split('T')[1];
    }
    if (this.objLote.lote_libras_remitidas <= 0) {
      this.servG.fun_Mensaje("La cantidad debe ser mayor a 0", 'warning');
      return;
    }
    if (this.objLote.lote_peso_promedio <= 0) {
      this.servG.fun_Mensaje("La cantidad debe ser mayor a 0", 'warning');
      return;
    }
    if (!this.objLote.lote_n_piscina || this.objLote.lote_n_piscina.trim() === '') {
      this.servG.fun_Mensaje("Debe registrar el Número de Piscina", 'warning');
      return;
    }
    if (this.objLote.tipo_id <= 0 || this.objLote.vehiculo_id <= 0 || this.objLote.chofer_id <= 0 || this.objLote.proveedor_id <= 0) {
      this.servG.fun_Mensaje("Debe completar todos los campos obligatorios", 'warning');
      return;
    }
    if (this.objLote.usuario_id <= 0) {
      this.servG.fun_Mensaje("Debe seleccionar un Responsable", 'warning');
      return;
    }

    let l = await this.loading.create();
    l.present();

    this.servLotes.GrabarLotes(this.objLote).subscribe(
      (datos: any) => {
        l.dismiss();
        if (datos.lote_id > 0) {
          // ✅ Emitir evento por WebSocket
          if (this.id === 0) {
            this.socketService.emit('nuevo_lote', { ...this.objLote, lote_id: datos.lote_id });
          } else {
            this.socketService.emit('lote_actualizado', this.objLote);
          }

          this.servG.fun_Mensaje("Se registró con éxito");
          this.servG.irA('/lotes');
        }
      },
      (error) => {
        l.dismiss();
        console.error("Error al insertar lote:", error);
        this.servG.fun_Mensaje('Error al grabar Lote (Materia Prima)', 'danger');
      }
    );
  }

}
