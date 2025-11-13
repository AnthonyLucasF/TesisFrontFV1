import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonBackButton, IonButtons, IonIcon } from '@ionic/angular/standalone';

import { LoadingController, IonicModule } from '@ionic/angular';
import { GeneralService } from 'src/app/servicios/general.service';
import { ActivatedRoute } from '@angular/router';
import { LotesService } from 'src/app/servicios/lotes.service';
import { TiposService } from 'src/app/servicios/tipos.service';
import { ClasesService } from 'src/app/servicios/clases.service';
import { TallasService } from 'src/app/servicios/tallas.service';
import { UsuariosService } from 'src/app/servicios/usuarios.service';
import { SocketService } from 'src/app/servicios/socket.service';
import { ControlCalidadService } from 'src/app/servicios/control-calidad.service';
import { DefectosService } from 'src/app/servicios/defectos.service';
import { ColoresService } from 'src/app/servicios/colores.service';

@Component({
  selector: 'app-registrar-analisis',
  templateUrl: './registrar-analisis.page.html',
  styleUrls: ['./registrar-analisis.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class RegistrarAnalisisPage implements OnInit {

  public id: number = 0;
  public listaLotes: any[] = [];
  public listaTipos: any[] = [];
  public listaClases: any[] = [];
  public listaColores: any[] = [];
  public listaTallas: any[] = [];
  public listaUsuarios: any[] = [];
  private defectos: any[] = [];

  objControlCalidad: any = {
    c_calidad_id: 0,
    usuario_id: 0,
    lote_id: 0,
    tipo_id: 0,
    clase_id: 0,
    c_calidad_hora_control: "",
    c_calidad_talla_real: "",
    c_calidad_talla_marcada: "",
    c_calidad_peso_bruto: 0,
    c_calidad_peso_neto: 0,
    c_calidad_cuenta_x_libra: 0,
    c_calidad_total: 0,
    c_calidad_uniformidad: "Ok",
    c_calidad_olor: "Ok",
    c_calidad_sabor: "Ok",
    c_calidad_observaciones: "STodo Perfecto :D",
    defectos_id: 0,
    c_calidad_codigo: "", //Último agregado
    color_id: 0, //El último último agregado xd
  }

  constructor(
    public servG: GeneralService,
    private loading: LoadingController,
    private servControlCalidad: ControlCalidadService,
    private servLotes: LotesService,
    private servTipos: TiposService,
    private servClases: ClasesService,
    private servColores: ColoresService,
    private servTallas: TallasService,
    private servUsuarios: UsuariosService,
    private servDefectos: DefectosService,
    private route: ActivatedRoute,
    private socketService: SocketService
  ) {
    this.id = parseInt(this.route.snapshot.params["id"] || '0', 10);

    this.route.queryParams.subscribe(params => {
      if (params["lote_id"]) {
        this.objControlCalidad.lote_id = parseInt(params["lote_id"], 10);
      }
    });
  }

  async ngOnInit() {
    this.cargarLotes();

    await Promise.all([
      this.cargarTipos(),
      this.cargarClases(),
      this.cargarColores(),
      this.cargarTallas(),
      this.cargarUsuarios(),
    ]);

  }

  async ionViewWillEnter() {
    if (this.id > 0) {
      const l = await this.loading.create();
      await l.present();
      this.servControlCalidad.fun_ControlCalidadxId(this.id).subscribe(
        (datos: any) => {
          this.objControlCalidad = datos;
          l.dismiss();
        },
        (_) => {
          l.dismiss();
          this.servG.fun_Mensaje("Error al consultar Control de Calidad");
          this.servG.irA('/mostrar-analisis');
        }
      );
    }
  }

  async cargarLotes() {
    const l = await this.loading.create();
    await l.present();

    try {
      const [todosLotes, defectos] = await Promise.all([
        this.servLotes.fun_listarLotes().toPromise(),
        this.servDefectos.fun_listarDefectos().toPromise()
      ]);

      this.defectos = defectos;
      const idsConDefectos = new Set<number>(defectos.map((d: any) => d.lote_id));
      this.listaLotes = todosLotes.filter((lote: any) => idsConDefectos.has(lote.lote_id));

      this.asignarDefectoAlLoteSeleccionado();
    } catch (_) {
      this.servG.fun_Mensaje("Error al cargar lotes con defectos", 'danger');
    } finally {
      l.dismiss();
    }
  }

  asignarDefectoAlLoteSeleccionado() {
    if (this.objControlCalidad.lote_id > 0) {
      const defecto = this.defectos.find(d => d.lote_id === this.objControlCalidad.lote_id);
      this.objControlCalidad.defectos_id = defecto?.defectos_id || 0;
      console.log("Defecto asignado automáticamente:", this.objControlCalidad.defectos_id);
    }
  }

  async cargarTipos() {
    const l = await this.loading.create();
    l.present();
    this.servTipos.fun_listarTipos().subscribe(
      res => { this.listaTipos = res; l.dismiss(); },
      _ => { l.dismiss(); this.servG.fun_Mensaje("Error al cargar Tipos", 'danger'); }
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
    const l = await this.loading.create();
    l.present();
    this.servClases.fun_listarClases().subscribe(
      res => { this.listaClases = res; l.dismiss(); },
      _ => { l.dismiss(); this.servG.fun_Mensaje("Error al cargar Clases", 'danger'); }
    );
  }

  async cargarTallas() {
    const l = await this.loading.create();
    l.present();
    this.servTallas.fun_listarTallas().subscribe(
      res => { this.listaTallas = res; l.dismiss(); },
      _ => { l.dismiss(); this.servG.fun_Mensaje("Error al cargar Tallas", 'danger'); }
    );
  }

  async cargarUsuarios() {
    let l = await this.loading.create();
    l.present();
    this.servUsuarios.fun_listarUsuarios().subscribe(
      (respuesta: any) => {
        // ✅ Solo mostrar usuarios con rol adecuado
        this.listaUsuarios = respuesta.filter((u: any) => u.usuario_rol === 'ControlCalidad');
        console.log("Usuarios cargados (filtrados):", this.listaUsuarios);
        l.dismiss();
      },
      (error: any) => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al cargar Usuarios", 'danger');
      }
    );
  }

  normalizarCamposNumericos() {
    const camposNumericos = [
      'c_calidad_peso_bruto', 'c_calidad_peso_neto', 'c_calidad_cuenta_x_libra', 'c_calidad_total'
    ];
    camposNumericos.forEach(campo => {
      this.objControlCalidad[campo] = Number(this.objControlCalidad[campo]) || 0;
    });
  }

  completarHoraSiFalta() {
    if (!this.objControlCalidad.c_calidad_hora_control) {
      const ahora = new Date();
      this.objControlCalidad.c_calidad_hora_control = ahora.toTimeString().slice(0, 5);
    }
  }

  async Grabar() {
    if (this.objControlCalidad.lote_id <= 0) {
      return this.servG.fun_Mensaje("Debe seleccionar un Lote", 'warning');
    }
    if (!this.objControlCalidad.usuario_id || this.objControlCalidad.usuario_id <= 0) {
      return this.servG.fun_Mensaje("Debe seleccionar un Responsable", 'warning');
    }
    if (!this.objControlCalidad.defectos_id || this.objControlCalidad.defectos_id <= 0) {
      return this.servG.fun_Mensaje("No se encontró un análisis previo de defectos para este lote", 'warning');
    }

    this.normalizarCamposNumericos();
    this.completarHoraSiFalta();

    const l = await this.loading.create();
    await l.present();

    this.servControlCalidad.GrabarControlCalidad(this.objControlCalidad).subscribe(
      (datos: any) => {
        l.dismiss();
        const id = datos.id || this.objControlCalidad.c_calidad_id;
        const evento = this.id === 0 ? "control_calidad_nuevo" : "control_calidad_actualizado";

        this.socketService.emit(evento, { ...this.objControlCalidad, c_calidad_id: id });
        this.servG.fun_Mensaje("Control de Calidad registrado con éxito");
        this.servG.irA('/mostrar-analisis');
      },
      (error) => {
        l.dismiss();
        console.error("Error al grabar:", error);
        this.servG.fun_Mensaje("Error al grabar el Control de Calidad", 'danger');
      }
    );
  }
}
