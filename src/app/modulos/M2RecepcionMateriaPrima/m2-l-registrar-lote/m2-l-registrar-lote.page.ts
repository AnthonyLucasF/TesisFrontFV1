import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { LoadingController } from '@ionic/angular';
import { SocketService } from 'src/app/servicios/socket.service';

import { LotesService } from 'src/app/servicios/lotes.service';
import { VehiculosService } from 'src/app/servicios/vehiculos.service';
import { ChoferesService } from 'src/app/servicios/choferes.service';
import { ProveedoresService } from 'src/app/servicios/proveedores.service';
import { UsuariosService } from 'src/app/servicios/usuarios.service';
import { TiposService } from 'src/app/servicios/tipos.service';

@Component({
  selector: 'app-m2-l-registrar-lote',
  templateUrl: './m2-l-registrar-lote.page.html',
  styleUrls: ['./m2-l-registrar-lote.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M2LRegistrarLotePage implements OnInit {

  id: number = 0;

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
    lote_fecha_ingreso: new Date().toISOString().split('T')[0],
    lote_hora_ingreso: new Date().toISOString().split('T')[1].slice(0, 5) + ':00',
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
    lote_observaciones: "Todo Perfecto :D",
    usuario_id: 0
  };

  vehiculoSeleccionado: string = ''; // Para show placa read-only

  constructor(
    public servG: GeneralService,
    private servLotes: LotesService,
    private servTipos: TiposService,
    private servVehiculos: VehiculosService,
    private servChoferes: ChoferesService,
    private servProveedores: ProveedoresService,
    private servUsuarios: UsuariosService,
    private route: ActivatedRoute,
    private loading: LoadingController,
    private socketService: SocketService
  ) {
    this.id = this.route.snapshot.params['id'] ? +this.route.snapshot.params['id'] : 0;
  }

  ngOnInit() {
    this.cargarListas(); // Carga listas al init
  }

  ionViewWillEnter() {
    if (this.id > 0) {
      this.cargarLote();
    }
  }

  async cargarListas() {
    const l = await this.loading.create({ message: 'Cargando listas...' });
    l.present();

    // Carga tipos
    this.servTipos.fun_listarTipos().subscribe(
      (res: any) => this.listaTipos = res,
      () => this.servG.fun_Mensaje('Error al cargar tipos', 'danger')
    );

    // Carga vehículos
    this.servVehiculos.fun_listarVehiculos().subscribe(
      (res: any) => this.listaVehiculos = res,
      () => this.servG.fun_Mensaje('Error al cargar vehículos', 'danger')
    );

    // Carga choferes
    this.servChoferes.fun_listarChoferes().subscribe(
      (res: any) => this.listaChoferes = res,
      () => this.servG.fun_Mensaje('Error al cargar choferes', 'danger')
    );

    // Carga usuarios (comenté filtro para debug – descomenta si BD tiene roles correctos)
    this.servUsuarios.fun_listarUsuarios().subscribe(
      (res: any) => {
        console.log("Usuarios crudos de API:", res); // Debug: ve qué retorna API
        this.listaUsuarios = res; // Sin filtro para test – lista todos
        // this.listaUsuarios = res.filter((u: any) => u.usuario_rol === 'RecepcionMateriaPrima'); // Filtro original
        console.log("Usuarios cargados (post-filtro):", this.listaUsuarios); // Debug
        if (this.listaUsuarios.length === 0) {
          this.servG.fun_Mensaje('No hay usuarios responsables. Revisa BD o API (rol "RecepcionMateriaPrima").', 'danger');
        }
      },
      () => this.servG.fun_Mensaje('Error al cargar usuarios – chequea conexión/API', 'danger')
    );

    // Carga proveedores
    this.servProveedores.fun_listarProveedores().subscribe(
      (res: any) => this.listaProveedores = res,
      () => this.servG.fun_Mensaje('Error al cargar proveedores', 'danger')
    );

    l.dismiss();
  }

  async cargarLote() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servLotes.fun_LotesxId(this.id).subscribe( // Corregí typo: servLotes (no servLotes en constructor, pero consistente)
      (res: any) => {
        this.objLote = res;
        // Ajusta hora si incluye 'T'
        if (this.objLote.lote_hora_ingreso.includes('T')) {
          this.objLote.lote_hora_ingreso = this.objLote.lote_hora_ingreso.split('T')[1];
        }
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar lote', 'danger');
        this.servG.irA('/m2-l-listar-lotes');
      }
    );
  }

  autoFillVehiculo() {
    const chofer = this.listaChoferes.find(c => c.chofer_id === this.objLote.chofer_id);
    if (chofer && chofer.vehiculo_id) {
      this.objLote.vehiculo_id = chofer.vehiculo_id;
      this.vehiculoSeleccionado = chofer.vehiculo_placa || 'Desconocido';
    } else {
      this.objLote.vehiculo_id = 0;
      this.vehiculoSeleccionado = '';
    }
  }

  async Grabar() {
    // Validaciones completas – expandí basándome en contexto/ILote (todos obligatorios)
    if (!this.objLote.lote_codigo.trim()) {
      this.servG.fun_Mensaje("Código de lote requerido", 'warning');
      return;
    }
    if (this.objLote.tipo_id <= 0) {
      this.servG.fun_Mensaje("Tipo de camarón requerido", 'warning');
      return;
    }
    /*     if (this.objLote.vehiculo_id <= 0) {
          this.servG.fun_Mensaje("Vehículo requerido", 'warning');
          return;
        } */
    if (this.objLote.vehiculo_id <= 0) {
      this.servG.fun_Mensaje('Vehículo requerido (selecciona chofer)', 'warning');
      return;
    }
    if (this.objLote.chofer_id <= 0) {
      this.servG.fun_Mensaje("Chofer requerido", 'warning');
      return;
    }
    if (!this.objLote.lote_fecha_ingreso.trim()) {
      this.servG.fun_Mensaje("Fecha de ingreso requerida", 'warning');
      return;
    }
    if (!this.objLote.lote_hora_ingreso.trim()) {
      this.servG.fun_Mensaje("Hora de ingreso requerida", 'warning');
      return;
    }
    if (this.objLote.proveedor_id <= 0) {
      this.servG.fun_Mensaje("Proveedor requerido", 'warning');
      return;
    }
    if (this.objLote.lote_libras_remitidas <= 0) {
      this.servG.fun_Mensaje("Libras remitidas deben ser > 0", 'warning');
      return;
    }
    if (this.objLote.lote_peso_promedio <= 0) {
      this.servG.fun_Mensaje("Peso promedio debe ser > 0", 'warning');
      return;
    }
    if (!this.objLote.lote_n_piscina.trim()) {
      this.servG.fun_Mensaje("N° de piscina requerido", 'warning');
      return;
    }
    if (this.objLote.usuario_id <= 0) {
      this.servG.fun_Mensaje("Responsable requerido", 'warning');
      return;
    }
    // Campos opcionales como bines, gavetas, sacos, observaciones – no valido, pero puedes agregar si mandatory

    const l = await this.loading.create({ message: 'Guardando...' });
    l.present();
    this.servLotes.GrabarLotes(this.objLote).subscribe(
      (res: any) => {
        l.dismiss();
        this.servG.fun_Mensaje('Guardado con éxito');
        // Emit WS
        if (this.id === 0) {
          this.socketService.emit('nuevo_lote', { ...this.objLote, lote_id: res.lote_id });
        } else {
          this.socketService.emit('lote_actualizado', this.objLote);
        }
        this.servG.irA('/m2-l-listar-lotes');
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al guardar', 'danger');
      }
    );
  }

}