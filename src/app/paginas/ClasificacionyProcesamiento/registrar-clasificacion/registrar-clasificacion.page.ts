import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonSelectOption, IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonButtons, IonBackButton, IonIcon, IonList, IonLabel, IonItem, IonInput } from '@ionic/angular/standalone';
import { ActivatedRoute } from '@angular/router';
import { AlertController, LoadingController, IonicModule } from '@ionic/angular';

import { Clasificacion } from 'src/app/interfaces/interfaz';

import { GeneralService } from 'src/app/servicios/general.service';
import { DefectosService } from 'src/app/servicios/defectos.service';
import { LotesService } from 'src/app/servicios/lotes.service';
import { TiposService } from 'src/app/servicios/tipos.service';
import { UsuariosService } from 'src/app/servicios/usuarios.service';
import { SocketService } from 'src/app/servicios/socket.service';
import { OrdenesService } from 'src/app/servicios/ordenes.service';
import { GruposService } from 'src/app/servicios/grupos.service';
import { MaquinasService } from 'src/app/servicios/maquinas.service';
import { ProveedoresService } from 'src/app/servicios/proveedores.service';
import { ColoresService } from 'src/app/servicios/colores.service';
import { ClasesService } from 'src/app/servicios/clases.service';
import { CortesService } from 'src/app/servicios/cortes.service';
import { TallasService } from 'src/app/servicios/tallas.service';
import { PesosService } from 'src/app/servicios/pesos.service';
import { GlaseosService } from 'src/app/servicios/glaseos.service';
import { PresentacionesService } from 'src/app/servicios/presentaciones.service';
import { ControlCalidadService } from 'src/app/servicios/control-calidad.service';
import { ClasificacionService } from 'src/app/servicios/clasificacion.service';
import { CochesService } from 'src/app/servicios/coches.service';

@Component({
  selector: 'app-registrar-clasificacion',
  templateUrl: './registrar-clasificacion.page.html',
  styleUrls: ['./registrar-clasificacion.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class RegistrarClasificacionPage implements OnInit {

  public id: number = 0;

  public listaLotes: any[] = [];
  public listaClasificacion: any[] = [];
  public listaTipos: any[] = [];
  public listaOrdenes: any[] = [];
  public listaGrupos: any[] = [];
  public listaMaquinas: any[] = [];
  public listaProveedores: any[] = [];
  public listaColores: any[] = [];
  public listaClases: any[] = [];
  public listaCoches: any[] = [];
  public listaCortes: any[] = [];
  public listaTallas: any[] = [];
  public listaPesos: any[] = [];
  public listaGlaseos: any[] = [];
  public listaPresentaciones: any[] = [];
  public listaUsuarios: any[] = [];
  public listaDefectos: any[] = [];
  public listaControlCalidad: any[] = [];

  /*   objClasificacion: any = {
      clasificacion_id: 0,
      usuario_id: 0,
      orden_id: 0,
      grupo_id: 0,
      maquina_id: 0,
      lote_id: 0,
      proveedor_id: 0,
      tipo_id: 0,
      color_id: 0,
      coche_id: 0, //clasificacion_n_coche: "",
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
      clasificacion_observaciones: "Todo Perfecto :D", //Respuesta por defecto
      defectos_id: 0,
      c_calidad_id: 0,
      clasificacion_coche_fecha: "",
      clasificacion_coche_hora: "",
      clasificacion_fecha: "",
      clasificacion_codigo: "", //Último agregado
    }
   */

  public objClasificacion: Clasificacion = {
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
    defectos_id: 0,
    c_calidad_id: 0,
    clasificacion_coche_fecha: '',
    clasificacion_coche_hora: '',
    clasificacion_codigo: ''
  };

  constructor(
    public servG: GeneralService,
    private loading: LoadingController,
    private servClasificacion: ClasificacionService,
    private servDefectos: DefectosService,
    private servControlCalidad: ControlCalidadService,
    private servLotes: LotesService,
    private servOrdenes: OrdenesService,
    private servGrupos: GruposService,
    private servMaquina: MaquinasService,
    private servProveedores: ProveedoresService,
    private servTipos: TiposService,
    private servColores: ColoresService,
    private servClases: ClasesService,
    private servCoches: CochesService,
    private servCortes: CortesService,
    private servTallas: TallasService,
    private servPesos: PesosService,
    private servGlaseos: GlaseosService,
    private servPresentaciones: PresentacionesService,
    private servUsuarios: UsuariosService,
    private alert: AlertController,
    private route: ActivatedRoute,

    private socketService: SocketService
  ) {
    /* this.id = this.route.snapshot.params["id"] ? this.route.snapshot.params["id"] : 0; */
    console.log("id:" + this.id);
    this.id = parseInt(this.route.snapshot.params["id"] || '0', 10);

    // Si es nuevo registro con lote_id pasado por query:
    this.route.queryParams.subscribe(params => {
      if (params["lote_id"]) {
        this.objClasificacion.lote_id = parseInt(params["lote_id"], 10);
      }
    });
  }

  /*   ngOnInit() {
      this.cargarLotes();
      this.cargarTipos();
      this.cargarUsuarios();
      this.cargarOrdenes();
      this.cargarGrupos();
      this.cargarMaquinas();
      this.cargarProveedores();
      this.cargarColores();
      this.cargarClases();
      this.cargarCortes();
      this.cargarTallas();
      this.cargarPesos();
      this.cargarGlaseos();
      this.cargarPresentaciones();
    } */

  async ngOnInit() {
    await Promise.all([
      this.cargarTipos(),
      this.cargarUsuarios()
    ]);

    await this.cargarLotes(); // luego de tener las listas base
    await Promise.all([
      this.cargarOrdenes(),
      this.cargarGrupos(),
      this.cargarMaquinas(),
      this.cargarProveedores(),
      this.cargarColores(),
      this.cargarClases(),
      this.cargarCoches(),
      this.cargarCortes(),
      this.cargarTallas(),
      this.cargarPesos(),
      this.cargarGlaseos(),
      this.cargarPresentaciones(),
    ]);

    if (this.id > 0) {
      await this.cargarClasificacionPorId();
    }

  }

  async cargarClasificacionPorId() {
    const l = await this.loading.create({ message: 'Cargando clasificación...' });
    await l.present();

    try {
      const clasificacion = await this.servClasificacion.fun_ClasificacionxId(this.id).toPromise();
      this.objClasificacion = clasificacion;
    } catch (error) {
      this.servG.fun_Mensaje("Error al cargar la clasificación", "danger");
      console.error(error);
    } finally {
      l.dismiss();
    }
  }

  // Se ejecuta cuando se selecciona un lote
  onLoteSeleccionado() {
    const loteSel = this.listaLotes.find(l => l.lote_id === this.objClasificacion.lote_id);
    const control = this.listaControlCalidad.find(c => c.lote_id === loteSel?.lote_id);
    const defecto = this.listaDefectos.find(d => d.lote_id === loteSel?.lote_id);

    if (!loteSel || !control || !defecto) {
      this.servG.fun_Mensaje("Este lote no tiene análisis de defectos o control de calidad", 'warning');
      this.objClasificacion.lote_id = 0;
      return;
    }

    this.objClasificacion.proveedor_id = loteSel.proveedor_id;
    this.objClasificacion.tipo_id = control.tipo_id;
    this.objClasificacion.clase_id = control.clase_id;
    this.objClasificacion.defectos_id = defecto.defectos_id;
    this.objClasificacion.c_calidad_id = control.c_calidad_id;
    this.objClasificacion.color_id = control.color_id;
  }

  // Se ejecuta cuando se selecciona un peso
  onPesoSeleccionado() {
    const pesoSel = this.listaPesos.find(p => p.peso_id === this.objClasificacion.peso_id);
    if (pesoSel) {
      const libras = Number(pesoSel.peso_cantidad);
      this.objClasificacion.clasificacion_libras_netas = libras;
      this.objClasificacion.clasificacion_peso_neto = libras; // 🔁 regla añadida
      this.recalcularTotales();
    }
  }


  // Recalcula subtotal y total
  recalcularTotales() {
    const cajas = Number(this.objClasificacion.clasificacion_n_cajas || 0);
    const libras = Number(this.objClasificacion.clasificacion_libras_netas || 0);
    const subtotal = cajas * libras;

    this.objClasificacion.clasificacion_subtotales = subtotal;
    this.objClasificacion.clasificacion_total = subtotal;
  }

  /*   async cargarLotes() {
      const l = await this.loading.create({ message: 'Cargando lotes...' });
      await l.present();
  
      try {
        this.servLotes.fun_listarLotes().subscribe(
          (lotes: any[]) => {
            this.listaLotes = lotes;
            l.dismiss();
          },
          (_) => {
            l.dismiss();
            this.servG.fun_Mensaje("Error al cargar los lotes", "danger");
          }
        );
      } catch (error) {
        l.dismiss();
        this.servG.fun_Mensaje("Error general al cargar lotes", "danger");
      }
    } */

  async cargarLotes() {
    const l: HTMLIonLoadingElement = await this.loading.create({ message: 'Cargando lotes...' });
    await l.present();

    try {
      const [lotes, controles, defectos] = await Promise.all([
        this.servLotes.fun_listarLotes().toPromise(),
        this.servControlCalidad.fun_listarControlCalidad().toPromise(),
        this.servDefectos.fun_listarDefectos().toPromise()
      ]);

      this.listaControlCalidad = controles;
      this.listaDefectos = defectos;

      const loteIdsConControl = new Set(controles.map((c: any) => c.lote_id));
      const loteIdsConDefectos = new Set(defectos.map((d: any) => d.lote_id));

      this.listaLotes = lotes.filter((l: any) =>
        loteIdsConControl.has(l.lote_id) && loteIdsConDefectos.has(l.lote_id)
      );
    } catch (_) {
      this.servG.fun_Mensaje("Error al cargar lotes válidos", "danger");
    } finally {
      l.dismiss();
    }
  }

  /*   async cargarTipos() {
      let l = await this.loading.create();
      l.present();
      this.servTipos.fun_listarTipos().subscribe(
        (respuesta: any) => {
          this.listaTipos = respuesta;
          console.log("Tipos de camarón cargadas:", this.listaTipos);
          l.dismiss();
        },
        (error: any) => {
          l.dismiss();
          this.servG.fun_Mensaje("Error al cargar Tipos de camarón", 'danger');
        }
      );
    } */

  async cargarTipos() {
    const l: HTMLIonLoadingElement = await this.loading.create();
    l.present();
    this.servTipos.fun_listarTipos().subscribe(
      (respuesta: any[]) => {
        this.listaTipos = respuesta;
        l.dismiss();
      },
      () => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al cargar Tipos de camarón", 'danger');
      }
    );
  }

  async cargarCoches() {
    let l = await this.loading.create();
    l.present();
    this.servCoches.fun_listarCoches().subscribe(
      (respuesta: any) => {
        this.listaCoches = respuesta;
        console.log("Coches cargadas:", this.listaCoches);
        l.dismiss();
      },
      (error: any) => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al cargar Coches", 'danger');
      }
    );
  }

  async cargarOrdenes() {
    let l = await this.loading.create();
    l.present();
    this.servOrdenes.fun_listarOrdenes().subscribe(
      (respuesta: any) => {
        this.listaOrdenes = respuesta;
        console.log("Órdenes cargadas:", this.listaOrdenes);
        l.dismiss();
      },
      (error: any) => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al cargar Órdenes", 'danger');
      }
    );
  }

  async cargarGrupos() {
    let l = await this.loading.create();
    l.present();
    this.servGrupos.fun_listarGrupos().subscribe(
      (respuesta: any) => {
        this.listaGrupos = respuesta;
        console.log("Grupos de trabajo cargadas:", this.listaGrupos);
        l.dismiss();
      },
      (error: any) => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al cargar Grupos de trabajo", 'danger');
      }
    );
  }

  async cargarMaquinas() {
    let l = await this.loading.create();
    l.present();
    this.servMaquina.fun_listarMaquinas().subscribe(
      (respuesta: any) => {
        this.listaMaquinas = respuesta;
        console.log("Máquinas Clasificadoras cargadas:", this.listaMaquinas);
        l.dismiss();
      },
      (error: any) => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al cargar Máquinas Clasificadoras", 'danger');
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

  async cargarColores() {
    let l = await this.loading.create();
    l.present();
    this.servColores.fun_listarColores().subscribe(
      (respuesta: any) => {
        this.listaColores = respuesta;
        console.log("Colores del camarón cargadas:", this.listaColores);
        l.dismiss();
      },
      (error: any) => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al cargar Colores del camarón", 'danger');
      }
    );
  }

  async cargarClases() {
    let l = await this.loading.create();
    l.present();
    this.servClases.fun_listarClases().subscribe(
      (respuesta: any) => {
        this.listaClases = respuesta;
        console.log("Clases de camarón cargadas:", this.listaClases);
        l.dismiss();
      },
      (error: any) => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al cargar Clases de camarón", 'danger');
      }
    );
  }

  async cargarCortes() {
    let l = await this.loading.create();
    l.present();
    this.servCortes.fun_listarCortes().subscribe(
      (respuesta: any) => {
        this.listaCortes = respuesta;
        console.log("Cortes cargadas:", this.listaCortes);
        l.dismiss();
      },
      (error: any) => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al cargar Cortes", 'danger');
      }
    );
  }

  async cargarTallas() {
    let l = await this.loading.create();
    l.present();
    this.servTallas.fun_listarTallas().subscribe(
      (respuesta: any) => {
        this.listaTallas = respuesta;
        console.log("Tallas cargadas:", this.listaTallas);
        l.dismiss();
      },
      (error: any) => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al cargar Tallas", 'danger');
      }
    );
  }

  async cargarPesos() {
    let l = await this.loading.create();
    l.present();
    this.servPesos.fun_listarPesos().subscribe(
      (respuesta: any) => {
        this.listaPesos = respuesta;
        console.log("Pesos cargadas:", this.listaPesos);
        l.dismiss();
      },
      (error: any) => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al cargar Pesos", 'danger');
      }
    );
  }

  async cargarGlaseos() {
    let l = await this.loading.create();
    l.present();
    this.servGlaseos.fun_listarGlaseos().subscribe(
      (respuesta: any) => {
        this.listaGlaseos = respuesta;
        console.log("Glasesos cargadas:", this.listaGlaseos);
        l.dismiss();
      },
      (error: any) => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al cargar Glasesos", 'danger');
      }
    );
  }

  async cargarPresentaciones() {
    let l = await this.loading.create();
    l.present();
    this.servPresentaciones.fun_listarPresentaciones().subscribe(
      (respuesta: any) => {
        this.listaPresentaciones = respuesta;
        console.log("Presentaciones cargadas:", this.listaPresentaciones);
        l.dismiss();
      },
      (error: any) => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al cargar Presentaciones", 'danger');
      }
    );
  }

  async cargarUsuarios() {
    let l = await this.loading.create();
    l.present();
    this.servUsuarios.fun_listarUsuarios().subscribe(
      (respuesta: any) => {
        // ✅ Solo mostrar usuarios con rol adecuado
        this.listaUsuarios = respuesta.filter((u: any) => u.usuario_rol === 'ClasificacionyProcesamiento');
        console.log("Usuarios cargados (filtrados):", this.listaUsuarios);
        l.dismiss();
      },
      (error: any) => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al cargar Usuarios", 'danger');
      }
    );
  }

  asignarFecha(valor: string | string[] | null | undefined, tipo: 'fecha' | 'hora') {
    const fecha = Array.isArray(valor) ? valor[0] : (valor ?? '');
    if (tipo === 'fecha') {
      this.objClasificacion.clasificacion_coche_fecha = fecha;
    } else {
      this.objClasificacion.clasificacion_coche_hora = fecha;
    }
  }

  /*   async Grabar() {
      const l = await this.loading.create({ message: 'Guardando...' });
      await l.present();
  
      try {
        const response = await this.servClasificacion.GrabarClasificacion(this.objClasificacion).toPromise();
        const id = response.id || this.objClasificacion.clasificacion_id;
  
        const clasificacionEmitida = { ...this.objClasificacion, clasificacion_id: id };
  
        this.socketService.emit(this.id === 0 ? 'clasificacion_nueva' : 'clasificacion_actualizada', clasificacionEmitida);
  
        this.servG.fun_Mensaje("Clasificación registrada con éxito");
        this.servG.irA('/mostrar-clasificacion');
      } catch (error) {
        this.servG.fun_Mensaje("Error al registrar la clasificación", 'danger');
        console.error("Error al grabar:", error);
      } finally {
        l.dismiss();
      }
    } */

  async Grabar() {
    const l: HTMLIonLoadingElement = await this.loading.create({ message: 'Guardando...' });
    await l.present();

    if (!this.objClasificacion.lote_id || !this.objClasificacion.coche_id || !this.objClasificacion.usuario_id) {
      this.servG.fun_Mensaje("Complete todos los campos obligatorios", "warning");
      l.dismiss(); return;
    }

    /* const camposNumericos: { campo: keyof typeof this.objClasificacion, etiqueta: string }[] = [ */
    const camposNumericos: { campo: keyof Clasificacion, etiqueta: string }[] = [
      { campo: "clasificacion_peso_neto", etiqueta: "Peso Neto" },
      { campo: "clasificacion_n_cajas", etiqueta: "N° Cajas" },
      { campo: "clasificacion_libras_netas", etiqueta: "Libras Netas" },
      { campo: "clasificacion_subtotales", etiqueta: "Subtotal" },
      { campo: "clasificacion_total", etiqueta: "Total" }
    ];

    for (let item of camposNumericos) {
      const valor = Number(this.objClasificacion[item.campo]);
      if (valor < 0) {
        this.servG.fun_Mensaje(`El campo "${item.etiqueta}" no puede ser negativo`, "warning");
        l.dismiss(); return;
      }
    }

    try {
      const response = await this.servClasificacion.GrabarClasificacion(this.objClasificacion).toPromise();
      const id = response.id || this.objClasificacion.clasificacion_id;
      const clasificacionEmitida = { ...this.objClasificacion, clasificacion_id: id };

      this.socketService.emit(this.id === 0 ? 'clasificacion_nueva' : 'clasificacion_actualizada', clasificacionEmitida);

      this.servG.fun_Mensaje("Clasificación registrada con éxito");
      this.servG.irA('/mostrar-clasificacion');
    } catch (error) {
      this.servG.fun_Mensaje("Error al registrar la clasificación", 'danger');
      console.error("Error al grabar:", error);
    } finally {
      l.dismiss();
    }
  }

}
