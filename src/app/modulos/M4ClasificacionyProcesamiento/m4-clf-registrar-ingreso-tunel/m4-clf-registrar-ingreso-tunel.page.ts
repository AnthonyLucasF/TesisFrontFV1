// src/app/modulos/M4ClasificacionyProcesamiento/m4-clf-registrar-ingreso-tunel/m4-clf-registrar-ingreso-tunel.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule, ToastController, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { LoadingController } from '@ionic/angular';
import { SocketService } from 'src/app/servicios/socket.service';
import { LotesService } from 'src/app/servicios/lotes.service';
import { UsuariosService } from 'src/app/servicios/usuarios.service';
import { GruposService } from 'src/app/servicios/grupos.service';
import { MaquinasService } from 'src/app/servicios/maquinas.service';
import { ProveedoresService } from 'src/app/servicios/proveedores.service';
import { TiposService } from 'src/app/servicios/tipos.service';
import { ClasesService } from 'src/app/servicios/clases.service';
import { ColoresService } from 'src/app/servicios/colores.service';
import { CortesService } from 'src/app/servicios/cortes.service';
import { TallasService } from 'src/app/servicios/tallas.service';
import { PesosService } from 'src/app/servicios/pesos.service';
import { GlaseosService } from 'src/app/servicios/glaseos.service';
import { PresentacionesService } from 'src/app/servicios/presentaciones.service';
import { CochesService } from 'src/app/servicios/coches.service';
import { DefectosService } from 'src/app/servicios/defectos.service';
import { ControlCalidadService } from 'src/app/servicios/control-calidad.service';
import { OrdenesService } from 'src/app/servicios/ordenes.service';
import { IngresotunelService } from 'src/app/servicios/ingresotunel.service';

import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-m4-clf-registrar-ingreso-tunel',
  templateUrl: './m4-clf-registrar-ingreso-tunel.page.html',
  styleUrls: ['./m4-clf-registrar-ingreso-tunel.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M4ClfRegistrarIngresoTunelPage implements OnInit {

  id: number = 0;
  listaLotes: any[] = [];
  listaUsuarios: any[] = [];
  listaGrupos: any[] = [];
  listaMaquinas: any[] = [];
  listaProveedores: any[] = [];
  listaTipos: any[] = [];
  listaClases: any[] = [];
  listaColores: any[] = [];
  listaCortes: any[] = [];
  listaCortesFiltrados: any[] = [];
  listaTallas: any[] = [];
  listaTallasFiltradas: any[] = [];
  listaPesos: any[] = [];
  listaGlaseos: any[] = [];
  listaPresentaciones: any[] = [];
  listaCoches: any[] = [];
  listaOrdenes: any[] = [];
  listaOrdenesFiltradas: any[] = [];

  objIngreso: any = {
    ingresotunel_id: 0,
    lote_id: 0,
    usuario_id: 0,
    proveedor_id: 0,
    tipo_id: 0,
    clase_id: 0,
    color_id: 0,
    corte_id: 0,
    talla_id: 0,
    peso_id: 0,
    glaseo_id: 0,
    presentacion_id: 0,
    orden_id: 0,
    maquina_id: 0,
    grupo_id: 0,
    coche_id: 0,
    c_calidad_id: 0,
    defectos_id: 0,
    ingresotunel_fecha: new Date().toISOString().slice(0, 19).replace('T', ' '),
    ingresotunel_peso_neto: 0,
    ingresotunel_n_cajas: 0,
    ingresotunel_libras_netas: 0,
    ingresotunel_subtotales: 0,
    ingresotunel_total: 0,
    ingresotunel_sobrante: 0,
    ingresotunel_basura: 0,
    ingresotunel_rendimiento: 0,
    ingresotunel_observaciones: 'Todo Perfecto :D',

    lote_peso_promedio: '', // Added for local calculation
    parent_lote_id: 0 // Added for local calculation
  };

  pesoDisabled: boolean = false;
  librasPendientes: number = 0;

  constructor(
    public servG: GeneralService,
    private servIngreso: IngresotunelService,
    private servLotes: LotesService,
    private servUsuarios: UsuariosService,
    private servGrupos: GruposService,
    private servMaquinas: MaquinasService,
    private servProveedores: ProveedoresService,
    private servTipos: TiposService,
    private servClases: ClasesService,
    private servColores: ColoresService,
    private servCortes: CortesService,
    private servTallas: TallasService,
    private servPesos: PesosService,
    private servGlaseos: GlaseosService,
    private servPresentaciones: PresentacionesService,
    private servCoches: CochesService,
    private servDefectos: DefectosService,
    private servCalidad: ControlCalidadService,
    private servOrdenes: OrdenesService,
    private toast: ToastController,
    private loading: LoadingController,
    private socketService: SocketService,
    private alertController: AlertController,
    private route: ActivatedRoute
  ) {
    this.id = this.route.snapshot.params['id'] ? +this.route.snapshot.params['id'] : 0;
  }

  ngOnInit() {
    this.cargarListas();
    this.socketService.listen('ingreso_tunel_actualizado').subscribe(() => {
      if (this.id > 0) this.cargarIngreso();
    });
  }

  ionViewWillEnter() {
    if (this.id > 0) {
      this.cargarIngreso();
    }
  }

  async cargarListas() {
    let l;
    try {
      l = await this.loading.create({ message: 'Cargando...', duration: 5000 });
      l.present();
      // Paralelizar
      const [lotes, usuarios, grupos, maquinas, proveedores, tipos, clases, colores, cortes, tallas, pesos, glaseos, presentaciones, coches, ordenes] = await Promise.all([
        this.servLotes.fun_listarLotes().toPromise(),
        this.servUsuarios.fun_listarUsuarios().toPromise(),
        this.servGrupos.fun_listarGrupos().toPromise(),
        this.servMaquinas.fun_listarMaquinas().toPromise(),
        this.servProveedores.fun_listarProveedores().toPromise(),
        this.servTipos.fun_listarTipos().toPromise(),
        this.servClases.fun_listarClases().toPromise(),
        this.servColores.fun_listarColores().toPromise(),
        this.servCortes.fun_listarCortes().toPromise(),
        this.servTallas.fun_listarTallas().toPromise(),
        this.servPesos.fun_listarPesos().toPromise(),
        this.servGlaseos.fun_listarGlaseos().toPromise(),
        this.servPresentaciones.fun_listarPresentaciones().toPromise(),
        this.servCoches.fun_listarCoches().toPromise(),
        this.servOrdenes.fun_listarOrdenes().toPromise()
      ]);
      this.listaLotes = lotes;
      this.listaUsuarios = usuarios;
      this.listaGrupos = grupos;
      this.listaMaquinas = maquinas;
      this.listaProveedores = proveedores;
      this.listaTipos = tipos;
      this.listaClases = clases;
      this.listaColores = colores;
      this.listaCortes = cortes;
      this.listaCortesFiltrados = cortes;
      this.listaTallas = tallas;
      this.listaTallasFiltradas = tallas;
      this.listaPesos = pesos;
      this.listaGlaseos = glaseos;
      this.listaPresentaciones = presentaciones;
      this.listaCoches = coches;
      this.listaOrdenes = ordenes;
    } catch (err) {
      this.servG.fun_Mensaje('Error cargando listas', 'danger');
    } finally {
      if (l) l.dismiss();
    }
  }

  async cargarIngreso() {
    let l;
    try {
      l = await this.loading.create({ message: 'Cargando...', duration: 5000 });
      l.present();
      const res = await this.servIngreso.fun_IngresoTunelxId(this.id).toPromise();
      this.objIngreso = res;
      this.onTipoChange();
      this.onLoteChange();
      this.onTallaChange();
      this.onPesoChange();
    } catch (err) {
      this.servG.fun_Mensaje('Error al cargar ingreso', 'danger');
      this.servG.irA('/m4-clf-listar-ingreso-tunel');
    } finally {
      if (l) l.dismiss();
    }
  }

  onTipoChange() {
    this.listaCortesFiltrados = this.listaCortes.filter(c => c.tipo_id === this.objIngreso.tipo_id);
    this.listaTallasFiltradas = this.listaTallas.filter(t => t.tipo_id === this.objIngreso.tipo_id);
  }

  onLoteChange() {
    this.servLotes.fun_LotesxId(this.objIngreso.lote_id).subscribe(
      (lote: any) => {
        this.objIngreso.proveedor_id = lote.proveedor_id || 0; // Fix NULL
        this.objIngreso.clase_id = lote.clase_id || 0; // Fix NULL
        this.objIngreso.color_id = lote.color_id || 0; // Fix NULL
        this.objIngreso.lote_peso_promedio = lote.lote_peso_promedio || 0;
        this.objIngreso.parent_lote_id = lote.parent_lote_id || 0;
        this.calcularRendimiento();
      }
    );
  }

  async onTallaChange() {
    if (this.objIngreso.talla_id <= 0) return;
    this.servOrdenes.fun_OrdenesPendientes(this.objIngreso.talla_id).subscribe(
      async (res: any) => {
        this.listaOrdenesFiltradas = res;
        if (this.listaOrdenesFiltradas.length === 0) {
          const toast = await this.toast.create({
            message: 'No existe orden creada para esa talla',
            duration: 3000,
            color: 'warning'
          });
          toast.present();
        }
      }
    );
  }

  async onOrdenChange() {
    if (this.objIngreso.orden_id <= 0) {
      this.librasPendientes = 0;
      return;
    }
    this.servOrdenes.fun_OrdenesxId(this.objIngreso.orden_id).subscribe(
      (res: any) => {
        this.librasPendientes = res.orden_libras_pendientes || 0;

        // Actualizar sobrante automáticamente cada vez que cambia total
        this.actualizarSobrante();
      },
      err => {
        console.error('Error cargando pendientes:', err);
        this.servG.fun_Mensaje('Error cargando pendientes de orden', 'danger');
      }
    );
  }

  // Método para actualizar sobrante y libras pendientes en tiempo real
  actualizarSobrante() {
    const totalIngreso = this.objIngreso.ingresotunel_total || 0;
    let pendientes = this.librasPendientes - totalIngreso;

    if (pendientes < 0) {
      this.objIngreso.ingresotunel_sobrante = Math.abs(pendientes);
      pendientes = 0;
    } else {
      this.objIngreso.ingresotunel_sobrante = 0;
    }

    this.librasPendientes = pendientes;
    this.calcularRendimiento();
  }

  // Llamar desde HTML cada vez que el usuario cambie "ingresotunel_total"
  onTotalChange() {
    this.actualizarSobrante();
  }

  onPesoChange() {
    this.servPesos.fun_PesosxId(this.objIngreso.peso_id).subscribe(
      (peso: any) => {
        if (peso.peso_id > 0 && peso.peso_descripcion !== 'Otro') {
          // EXTRAEMOS SOLO EL NÚMERO del string "1.358 Kg"
          const numeroStr = peso.peso_descripcion.replace(/[^\d.,-]/g, '').replace(',', '.');
          const numero = parseFloat(numeroStr);
          this.objIngreso.ingresotunel_peso_neto = isNaN(numero) ? 0 : numero;

          // libras_netas viene limpio desde la BD (peso_cantidad es DECIMAL)
          this.objIngreso.ingresotunel_libras_netas = peso.peso_cantidad || 0;
          this.pesoDisabled = true;
        } else {
          this.pesoDisabled = false;
          this.objIngreso.ingresotunel_peso_neto = 0;
          this.objIngreso.ingresotunel_libras_netas = 0;
        }
        this.calcularSubtotalTotal();
      },
      err => {
        this.pesoDisabled = false;
        console.error('Error cargando peso:', err);
      }
    );
  }

  calcularSubtotalTotal() {
    const cajas = parseFloat(this.objIngreso.ingresotunel_n_cajas) || 0;
    const librasNetas = parseFloat(this.objIngreso.ingresotunel_libras_netas) || 0;
    this.objIngreso.ingresotunel_subtotales = cajas * librasNetas;
    this.objIngreso.ingresotunel_total = this.objIngreso.ingresotunel_subtotales + (parseFloat(this.objIngreso.ingresotunel_sobrante) || 0);
    this.calcularRendimiento();
  }

  async calcularRendimiento() {
    const promedio = this.objIngreso.lote_peso_promedio || 0;
    if (promedio === 0) return;
    const empacadas = this.objIngreso.ingresotunel_total || 0;
    const sobrante = this.objIngreso.ingresotunel_sobrante || 0;
    const basura = this.objIngreso.ingresotunel_basura || 0;
    let rendimiento = 0;
    const loteTipo = this.objIngreso.tipo_id; // Fix: Use tipo_id (1=entero, 2=cola)
    let parentBasura = 0;
    if (loteTipo === 2 && this.objIngreso.parent_lote_id) {
      const parentIngresos = await firstValueFrom(this.servIngreso.fun_listarPorLote(this.objIngreso.parent_lote_id));
      parentBasura = parentIngresos.reduce((sum: number, item: any) => sum + (item.ingresotunel_basura || 0), 0);
    }
    if (loteTipo === 1) { // entero
      rendimiento = ((empacadas - sobrante) / promedio * 100);
    } else {
      rendimiento = (empacadas / (promedio - parentBasura - basura) * 100);
    }
    rendimiento = Math.max(0, Math.min(100, parseFloat(rendimiento.toFixed(2))));
    this.objIngreso.ingresotunel_rendimiento = rendimiento;
    const minRend = loteTipo === 1 ? 95 : 66;
    if (rendimiento < minRend) {
      const toast = await this.toast.create({
        message: `Rendimiento menor al ${minRend}%`,
        duration: 3000,
        color: 'warning'
      });
      toast.present();
    }
  }

  async Grabar() {
    if (this.objIngreso.lote_id <= 0) {
      this.servG.fun_Mensaje("Lote requerido", 'warning');
      return;
    }
    if (this.objIngreso.tipo_id <= 0) {
      this.servG.fun_Mensaje("Tipo requerido", 'warning');
      return;
    }
    if (this.objIngreso.clase_id <= 0) {
      this.servG.fun_Mensaje("Clase requerida", 'warning');
      return;
    }
    if (this.objIngreso.color_id <= 0) {
      this.servG.fun_Mensaje("Color requerido", 'warning');
      return;
    }
    if (this.objIngreso.usuario_id <= 0) {
      this.servG.fun_Mensaje("Usuario requerido", 'warning');
      return;
    }
    if (this.objIngreso.grupo_id <= 0) {
      this.servG.fun_Mensaje("Grupo requerido", 'warning');
      return;
    }
    if (this.objIngreso.maquina_id <= 0) {
      this.servG.fun_Mensaje("Máquina requerida", 'warning');
      return;
    }
    if (this.objIngreso.corte_id <= 0) {
      this.servG.fun_Mensaje("Corte requerido", 'warning');
      return;
    }
    if (this.objIngreso.talla_id <= 0) {
      this.servG.fun_Mensaje("Talla requerida", 'warning');
      return;
    }
    if (this.objIngreso.peso_id <= 0) {
      this.servG.fun_Mensaje("Peso requerido", 'warning');
      return;
    }
    if (this.objIngreso.glaseo_id <= 0) {
      this.servG.fun_Mensaje("Glaseo requerido", 'warning');
      return;
    }
    if (this.objIngreso.presentacion_id <= 0) {
      this.servG.fun_Mensaje("Presentación requerida", 'warning');
      return;
    }
    if (this.objIngreso.coche_id <= 0) {
      this.servG.fun_Mensaje("Coche requerido", 'warning');
      return;
    }
    if (this.objIngreso.ingresotunel_n_cajas <= 0) {
      this.servG.fun_Mensaje("# Cajas requerido", 'warning');
      return;
    }
    if (this.objIngreso.ingresotunel_libras_netas <= 0) {
      this.servG.fun_Mensaje("Libras Netas requeridas", 'warning');
      return;
    }

    if (this.objIngreso.orden_id === 0) {
      const alert = await this.alertController.create({
        header: 'Confirmar',
        message: '¿Continuar sin orden? (Solicitado por gerencia)',
        buttons: [
          {
            text: 'Cancelar',
            role: 'cancel'
          }, {
            text: 'Sí',
            handler: () => {
              this.guardarIngreso();
            }
          }
        ]
      });
      await alert.present();
    } else {
      this.guardarIngreso();
    }
  }

  private async guardarIngreso() {
    let l;
    try {
      l = await this.loading.create({ message: 'Guardando...', duration: 15000 });
      l.present();

      // USUARIO LOGUEADO
      const usuarioLogueado = this.servG.getUsuarioLogueado();
      this.objIngreso.usuario_id = usuarioLogueado?.usuario_id || 1;

      // ENVIAR SOLO LO NECESARIO (c_calidad_id lo calcula el backend)
      const payload = {
        ...this.objIngreso,
        usuario_id: this.objIngreso.usuario_id,
        proveedor_id: this.objIngreso.proveedor_id || 0,
        clase_id: this.objIngreso.clase_id || 0,
        color_id: this.objIngreso.color_id || 0,
        corte_id: this.objIngreso.corte_id || 0,
        glaseo_id: this.objIngreso.glaseo_id || 0,
        presentacion_id: this.objIngreso.presentacion_id || 0,
        maquina_id: this.objIngreso.maquina_id || 0,
        grupo_id: this.objIngreso.grupo_id || 0,
        c_calidad_id: null,  // ← Backend lo asigna
        defectos_id: null,   // ← Backend lo asigna
        ingresotunel_observaciones: this.objIngreso.ingresotunel_observaciones || 'Todo Perfecto :D'
      };

      const res = await this.servIngreso.GrabarIngresoTunel(payload).toPromise();
      this.servG.fun_Mensaje('Ingreso guardado con éxito', 'success');
      this.socketService.emit(this.id === 0 ? 'ingreso_tunel_nuevo' : 'ingreso_tunel_actualizado', res);
      this.servG.irA('/m4-clf-listadogeneral-ingreso-tunel');

    } catch (err: any) {
      console.error('Error:', err);
      this.servG.fun_Mensaje(err.error?.message || 'Error al guardar', 'danger');
    } finally {
      l?.dismiss();
    }
  }

  getProveedorDescripcion(id: number): string {
    const proveedor = this.listaProveedores.find(p => p.proveedor_id === id);
    return proveedor ? proveedor.proveedor_nombre : '';
  }
}

// Breve explicación: Promise.all en cargarListas (optimiza demora). Set defaults in guardarIngreso (fix NULL). Rendimiento con tipo_id (1/2). Validaciones full in Grabar.