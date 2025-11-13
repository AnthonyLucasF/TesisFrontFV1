/* import { Component, OnInit } from '@angular/core';
import { IonicModule, ToastController } from '@ionic/angular';
import { Pipe, PipeTransform } from '@angular/core';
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
  listaIngresoTunel: any[] = [];
  listaGrupos: any[] = [];
  listaMaquinas: any[] = [];
  listaProveedores: any[] = [];
  listaTipos: any[] = [];
  listaClases: any[] = [];
  listaColores: any[] = [];
  listaCortes: any[] = [];
  listaTallas: any[] = [];
  listaCortesFiltradas: any[] = [];
  listaTallasFiltradas: any[] = [];
  listaPesos: any[] = [];
  listaGlaseos: any[] = [];
  listaPresentaciones: any[] = [];
  listaCoches: any[] = [];
  listaDefectos: any[] = [];
  listaControlCalidad: any[] = [];
  listaOrdenes: any[] = [];
  listaOrdenesPendientes: any[] = []; // Pendientes por talla

  objIngreso: any = {
    clasificacion_id: 0,
    usuario_id: 0,
    orden_id: 0,
    grupo_id: 0,
    maquina_id: 0,
    lote_id: 0,
    proveedor_id: 0,
    tipo_id: 0,
    color_id: 0,
    coche_id: 0,
    clase_id: 0,
    corte_id: 0,
    talla_id: 0,
    peso_id: 0,
    glaseo_id: 0,
    presentacion_id: 0,
    clasificacion_peso_neto: 0,
    clasificacion_n_cajas: 0,
    clasificacion_libras_netas: 0,
    clasificacion_subtotales: 0,
    clasificacion_total: 0,
    clasificacion_observaciones: 'Todo Perfecto :D',
    c_calidad_id: 0,
    defectos_id: 0,
    clasificacion_coche_fecha: '',
    clasificacion_coche_hora: '',
    clasificacion_codigo: '',
    sobrantes_lb: 0,
    basura_lb: 0,
    clasificacion_rendimiento: 0
  };

  peso_cantidad: number = 0;

  constructor(
    public servG: GeneralService,
    private servIngresoTunel: IngresotunelService,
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
    private servControlCalidad: ControlCalidadService,
    private toast: ToastController,
    private route: ActivatedRoute,
    private loading: LoadingController,
    private socketService: SocketService,
    private servOrdenes: OrdenesService
  ) {
    this.id = this.route.snapshot.params['id'] ? +this.route.snapshot.params['id'] : 0;
  }

  ngOnInit() {
    this.cargarListas();
    this.socketService.listen('orden_cumplida').subscribe((data: any) => {
      this.servG.fun_Mensaje('Orden cumplida: ' + data.orden_id);
      if (this.objIngreso.talla_id) this.cargarOrdenesPendientes(this.objIngreso.talla_id);
    });
    this.socketService.listen('liquidacion_generada').subscribe((data: any) => {
      this.servG.fun_Mensaje('Liquidación generada auto: ' + data.liquidacion_id);
    });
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
    const l = await this.loading.create({ message: 'Cargando listas...' });
    l.present();

    this.servTallas.fun_listarTallas().subscribe(
      (res: any) => {
        this.listaTallas = res;
        this.onTipoChange(); // Initial
      }
    );
    this.servCortes.fun_listarCortes().subscribe(
      (res: any) => {
        this.listaCortes = res;
        this.onTipoChange(); // Initial
      }
    );

    this.servLotes.fun_listarLotes().subscribe(res => this.listaLotes = res);
    this.servUsuarios.fun_listarUsuarios().subscribe(res => this.listaUsuarios = res);
    this.servIngresoTunel.fun_listarIngresoTunel().subscribe(res => this.listaIngresoTunel = res);
    this.servGrupos.fun_listarGrupos().subscribe(res => this.listaGrupos = res);
    this.servMaquinas.fun_listarMaquinas().subscribe(res => this.listaMaquinas = res);
    this.servProveedores.fun_listarProveedores().subscribe(res => this.listaProveedores = res);
    this.servTipos.fun_listarTipos().subscribe(res => this.listaTipos = res);
    this.servClases.fun_listarClases().subscribe(res => this.listaClases = res);
    this.servColores.fun_listarColores().subscribe(res => this.listaColores = res);
    this.servCortes.fun_listarCortes().subscribe(res => this.listaCortes = res);
    this.servTallas.fun_listarTallas().subscribe(res => this.listaTallas = res);
    this.servPesos.fun_listarPesos().subscribe(res => this.listaPesos = res);
    this.servGlaseos.fun_listarGlaseos().subscribe(res => this.listaGlaseos = res);
    this.servPresentaciones.fun_listarPresentaciones().subscribe(res => this.listaPresentaciones = res);
    this.servCoches.fun_listarCoches().subscribe(res => this.listaCoches = res);
    this.servDefectos.fun_listarDefectos().subscribe(res => this.listaDefectos = res);
    this.servControlCalidad.fun_listarControlCalidad().subscribe(res => this.listaControlCalidad = res);
    this.servOrdenes.fun_listarOrdenes().subscribe(res => this.listaOrdenes = res);
    l.dismiss();
  }

  onTipoChange() {
    const isEntéro = this.objIngreso.tipo_id === 1; // Asumir 1=entero, 2=cola
    this.listaTallasFiltradas = this.listaTallas.filter(t => isEntéro ? t.talla_id >= 1 && t.talla_id <= 8 : t.talla_id >= 9 && t.talla_id <= 25);
    this.listaCortesFiltradas = this.listaCortes.filter(c => isEntéro ? c.corte_id === 1 : c.corte_id >= 2 && c.corte_id <= 12);
  }

  async cargarIngreso() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servIngresoTunel.fun_IngresoTunelxId(this.id).subscribe(
      (res: any) => {
        this.objIngreso = res;
        this.cargarOrdenesPendientes(res.talla_id);
        this.onTipoChange(); // Filter on load
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar', 'danger');
        this.servG.irA('/m4-clf-listar-ingreso-tunel');
      }
    );
  }

  onLoteChange() {
    this.servLotes.fun_LotesxId(this.objIngreso.lote_id).subscribe(
      (lote: any) => {
        this.objIngreso.proveedor_id = lote.proveedor_id;
        this.objIngreso.clase_id = lote.clase_id;
        this.objIngreso.color_id = lote.color_id;
        this.objIngreso.tipo_id = lote.tipo_id || this.objIngreso.tipo_id; // If lote has tipo, set; else keep selectable
        this.onTipoChange(); // Update filters
        // Coche count validation as prev
        this.servIngresoTunel.fun_listarPorLote(this.objIngreso.lote_id).subscribe(
          (ingresos: any[]) => {
            const count = ingresos.length;
            if (count >= 330) this.servG.fun_Mensaje('Máximo 330 coches por lote', 'danger');
          }
        );
      }
    );
  }

  onTallaChange() {
    this.cargarOrdenesPendientes(this.objIngreso.talla_id);
  }

  cargarOrdenesPendientes(talla_id: number) {
    this.servOrdenes.fun_OrdenesPendientes(talla_id).subscribe(
      (res: any[]) => {
        this.listaOrdenesPendientes = res;
        if (res.length > 0 && !this.objIngreso.orden_id) {
          this.objIngreso.orden_id = res[0].orden_id;
          this.objIngreso.orden_libras_pendientes = res[0].orden_libras_pendientes;
        }
      },
      (err) => this.servG.fun_Mensaje('Error al cargar órdenes pendientes', 'danger')
    );
  }

  onOrdenChange() {
    this.servOrdenes.fun_OrdenesxId(this.objIngreso.orden_id).subscribe(
      (res: any) => this.objIngreso.orden_libras_pendientes = res.orden_libras_pendientes
    );
  }

  calcularRendimiento() {
    const promedio = this.objIngreso.lote_peso_promedio || 0;
    if (promedio === 0) return;
    const empacadas = this.objIngreso.clasificacion_libras_netas || 0;
    const basura = this.objIngreso.clasificacion_basura || 0;
    this.objIngreso.clasificacion_rendimiento = ((empacadas - basura) / promedio * 100).toFixed(2);
  }

  async Grabar() {
    if (this.objIngreso.lote_id <= 0) {
      this.servG.fun_Mensaje("Lote requerido", 'warning');
      return;
    }
    if (this.objIngreso.orden_microlote <= 0) {
      this.servG.fun_Mensaje("Orden requerida", 'warning');
      return;
    }
    if (this.objIngreso.coche_id <= 0) {
      this.servG.fun_Mensaje("Coche requerido", 'warning');
      return;
    }
    // ... (otras validaciones)

    this.calcularRendimiento();
    if (this.objIngreso.clasificacion_rendimiento < 90) {
      const toast = await this.toast.create({
        message: 'Rendimiento bajo (<90%). Continuar?',
        buttons: [
          { text: 'Cancelar', role: 'cancel' },
          { text: 'Continuar', handler: () => this.guardar() }
        ]
      });
      toast.present();
      return;
    }

    this.guardar();
  }

  async guardar() {
    const l = await this.loading.create({ message: 'Guardando...' });
    l.present();
    this.servIngresoTunel.GrabarIngresoTunel(this.objIngreso).subscribe(
      (res: any) => {
        l.dismiss();
        this.servG.fun_Mensaje('Guardado con éxito');
        this.socketService.emit('ingreso_tunel_nuevo', res);
        this.servG.irA('/m4-clf-listar-ingreso-tunel');
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al guardar', 'danger');
      }
    );
  }

}
 
 */


import { Component, OnInit } from '@angular/core';
import { IonicModule, ToastController } from '@ionic/angular';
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

    lote_tipo: '', // Added for local calculation
    parent_lote_id: 0 // Added for local calculation
  };

  pesoDisabled: boolean = false;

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
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servLotes.fun_listarLotes().subscribe(res => this.listaLotes = res);
    this.servUsuarios.fun_listarUsuarios().subscribe(res => this.listaUsuarios = res);
    this.servGrupos.fun_listarGrupos().subscribe(res => this.listaGrupos = res);
    this.servMaquinas.fun_listarMaquinas().subscribe(res => this.listaMaquinas = res);
    this.servProveedores.fun_listarProveedores().subscribe(res => this.listaProveedores = res);
    this.servTipos.fun_listarTipos().subscribe(res => this.listaTipos = res);
    this.servClases.fun_listarClases().subscribe(res => this.listaClases = res);
    this.servColores.fun_listarColores().subscribe(res => this.listaColores = res);
    this.servCortes.fun_listarCortes().subscribe(res => {
      this.listaCortes = res;
      this.listaCortesFiltrados = res;
    });
    this.servTallas.fun_listarTallas().subscribe(res => {
      this.listaTallas = res;
      this.listaTallasFiltradas = res;
    });
    this.servPesos.fun_listarPesos().subscribe(res => this.listaPesos = res);
    this.servGlaseos.fun_listarGlaseos().subscribe(res => this.listaGlaseos = res);
    this.servPresentaciones.fun_listarPresentaciones().subscribe(res => this.listaPresentaciones = res);
    this.servCoches.fun_listarCoches().subscribe(res => this.listaCoches = res);
    this.servOrdenes.fun_listarOrdenes().subscribe(res => this.listaOrdenes = res);
    l.dismiss();
  }

  async cargarIngreso() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servIngreso.fun_IngresoTunelxId(this.id).subscribe(
      (res: any) => {
        this.objIngreso = res;
        this.onTipoChange();
        this.onLoteChange();
        this.onTallaChange();
        this.onPesoChange();
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar ingreso', 'danger');
        this.servG.irA('/m4-clf-listar-ingreso-tunel');
      }
    );
  }

  onTipoChange() {
    this.listaCortesFiltrados = this.listaCortes.filter(c => c.tipo_id === this.objIngreso.tipo_id);
    this.listaTallasFiltradas = this.listaTallas.filter(t => t.tipo_id === this.objIngreso.tipo_id);
  }

  onLoteChange() {
    this.servLotes.fun_LotesxId(this.objIngreso.lote_id).subscribe(
      (lote: any) => {
        this.objIngreso.proveedor_id = lote.proveedor_id;
        this.objIngreso.clase_id = lote.clase_id;
        this.objIngreso.color_id = lote.color_id;
        this.objIngreso.lote_peso_promedio = lote.lote_peso_promedio;
        this.objIngreso.parent_lote_id = lote.parent_lote_id || 0;
        this.objIngreso.lote_tipo = lote.lote_tipo || ''; // Assuming lote_tipo is returned as string (e.g., tipo_descripcion)
        this.calcularRendimiento(); // Update on lote
      }
    );
  }

  onTallaChange() {
    this.servOrdenes.fun_OrdenesPendientes(this.objIngreso.talla_id).subscribe(
      (res: any) => this.listaOrdenesFiltradas = res
    );
  } 

  onPesoChange() {
    this.servPesos.fun_PesosxId(this.objIngreso.peso_id).subscribe(
      (peso: any) => {
        if (peso.peso_id > 0 && peso.peso_descripcion !== 'Otro') {
          this.objIngreso.ingresotunel_peso_neto = peso.peso_descripcion;
          this.objIngreso.ingresotunel_libras_netas = peso.peso_cantidad;
          this.pesoDisabled = true;
        } else {
          this.pesoDisabled = false;
        }
        this.calcularSubtotalTotal();
      }
    );
  }

  calcularSubtotalTotal() {
    this.objIngreso.ingresotunel_subtotales = this.objIngreso.ingresotunel_n_cajas * this.objIngreso.ingresotunel_libras_netas;
    this.objIngreso.ingresotunel_total = this.objIngreso.ingresotunel_subtotales + this.objIngreso.ingresotunel_sobrante;
    this.calcularRendimiento();
  }

  async calcularRendimiento() {
    const promedio = this.objIngreso.lote_peso_promedio || 0;
    if (promedio === 0) return;
    const empacadas = this.objIngreso.ingresotunel_total || 0;
    const sobrante = this.objIngreso.ingresotunel_sobrante || 0;
    const basura = this.objIngreso.ingresotunel_basura || 0;
    let rendimiento = 0;
    const loteTipo = this.objIngreso.lote_tipo.toLowerCase();
    let parentBasura = 0;
    if (loteTipo.includes('cola') && this.objIngreso.parent_lote_id) {
      const parentIngresos = await firstValueFrom(this.servIngreso.fun_listarPorLote(this.objIngreso.parent_lote_id));
      parentBasura = parentIngresos.reduce((sum: number, item: any) => sum + (item.ingresotunel_basura || 0), 0);
    }
    if (loteTipo.includes('entero')) {
      rendimiento = ((empacadas - sobrante) / promedio * 100);
    } else {
      rendimiento = (empacadas / (promedio - parentBasura - basura) * 100);
    }
    rendimiento = Math.max(0, Math.min(100, parseFloat(rendimiento.toFixed(2))));
    this.objIngreso.ingresotunel_rendimiento = rendimiento;
    const minRend = loteTipo.includes('entero') ? 95 : 66;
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
    if (this.objIngreso.talla_id <= 0) {
      this.servG.fun_Mensaje("Talla requerida", 'warning');
      return;
    }
    if (this.objIngreso.orden_id <= 0) {
      this.servG.fun_Mensaje("Orden requerida", 'warning');
      return;
    }
    if (this.objIngreso.coche_id <= 0) {
      this.servG.fun_Mensaje("Coche requerido", 'warning');
      return;
    }
    if (this.objIngreso.ingresotunel_total <= 0) {
      this.servG.fun_Mensaje("Debe registrar al menos cajas, sobrante o basura", 'warning');
      return;
    }

    const l = await this.loading.create({ message: 'Guardando...' });
    l.present();
    this.servIngreso.GrabarIngresoTunel(this.objIngreso).subscribe(
      (res: any) => {
        l.dismiss();
        this.servG.fun_Mensaje('Guardado con éxito');
        this.socketService.emit('ingreso_nuevo', res);
        this.servG.irA('/m4-clf-listar-ingreso-tunel');
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al guardar', 'danger');
      }
    );
  }

  getProveedorDescripcion(id: number): string {
    const proveedor = this.listaProveedores.find(p => p.proveedor_id === id);
    return proveedor ? proveedor.proveedor_nombre : '';
  }

  getClaseDescripcion(id: number): string {
    const clase = this.listaClases.find(c => c.clase_id === id);
    return clase ? clase.clase_descripcion : '';
  }

  getColorDescripcion(id: number): string {
    const color = this.listaColores.find(c => c.color_id === id);
    return color ? color.color_descripcion : '';
  }

}