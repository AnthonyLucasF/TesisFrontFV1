import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonSelectOption, IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonButtons, IonBackButton, IonIcon, IonList, IonLabel, IonItem, IonInput } from '@ionic/angular/standalone';

import { AlertController, LoadingController, IonicModule } from '@ionic/angular';
import { GeneralService } from 'src/app/servicios/general.service';
import { ActivatedRoute } from '@angular/router';
import { DefectosService } from 'src/app/servicios/defectos.service';
import { LotesService } from 'src/app/servicios/lotes.service';
import { TiposService } from 'src/app/servicios/tipos.service';
import { UsuariosService } from 'src/app/servicios/usuarios.service';
import { SocketService } from 'src/app/servicios/socket.service';

@Component({
  selector: 'app-defecto',
  templateUrl: './defecto.page.html',
  styleUrls: ['./defecto.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class DefectoPage implements OnInit {

  public id: number = 0;
  public listaLotes: any[] = [];
  public listaTipos: any[] = [];
  public listaUsuarios: any[] = [];

  objDefecto: any = {
    defectos_id: 0,
    defectos_cabeza_roja: 0,
    defectos_cabeza_naranja: 0,
    defectos_cabeza_floja: 0,
    defectos_hepato_reventado: 0,
    defectos_corbata: 0,
    defectos_deformes: 0,
    defectos_deshidratado_leve: 0,
    defectos_deshidratado_moderado: 0,
    defectos_deterioro: 0,
    defectos_rojo: 0,
    defectos_juvenil: 0,
    defectos_flacido: 0,
    defectos_mudado: 0,
    defectos_mal_descabezado: 0,
    defectos_mezclas_de_especies: 0,
    defectos_necrosis_leve: 0,
    defectos_necrosis_moderada: 0,
    defectos_quebrado: 0,
    defectos_pequenios: 0,
    defectos_melanosis: 0,
    defectos_3er_segmento_separado: 0,
    defectos_porcentaje_cascara: 0,
    defectos_porcentaje_intestino: 0,
    defectos_porcentaje_sin_telon: 0,
    defectos_porcentaje_falta_de_corte: 0,
    defectos_porcentaje_corte_profundo: 0,
    defectos_porcentaje_corte_desviado: 0,
    defectos_basura: 0,
    defectos_total_defectos: 0,
    defectos_observaciones: "Todo Perfecto :D", //Respuesta por defecto
    defectos_acciones_correctivas: "",
    lote_id: 0,
    defectos_codigo: "", //Último agregado
  }

  constructor(
    public servG: GeneralService,
    private loading: LoadingController,
    private servDefectos: DefectosService,
    private servLotes: LotesService,
    private servTipos: TiposService,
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
        this.objDefecto.lote_id = parseInt(params["lote_id"], 10);
      }
    });
  }

  ngOnInit() {
    this.cargarLotes();
    this.cargarTipos();
    this.cargarUsuarios();
  }

  async ionViewWillEnter() {
    if (this.id > 0) {
      let l = await this.loading.create();
      l.present();
      await this.servDefectos.fun_DefectosxId(this.id).subscribe(
        (datos: any) => {
          l.dismiss();
          if (datos.defectos_id > 0) {
            this.objDefecto = datos;
          } else {
            this.servG.fun_Mensaje("El Defecto (de Materia Prima) no existe");
          }
        }, (error) => {
          l.dismiss();
          this.servG.fun_Mensaje("Error al consultar Defecto (de Materia Prima)");
          this.servG.irA('/defectos');
        }
      )

    }
  }

  async cargarLotes() {
    const l = await this.loading.create();
    l.present();
    this.servLotes.fun_listarLotes().subscribe(
      (respuesta: any[]) => {
        this.listaLotes = respuesta;
        l.dismiss();
      },
      (_) => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al cargar los lotes", "danger");
      }
    );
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

  calcularTotalDefectos(): number {
    const camposSumar = [
      'defectos_cabeza_roja', 'defectos_cabeza_naranja', 'defectos_cabeza_floja', 'defectos_hepato_reventado',
      'defectos_corbata', 'defectos_deformes', 'defectos_deshidratado_leve', 'defectos_deshidratado_moderado',
      'defectos_deterioro', 'defectos_rojo', 'defectos_juvenil', 'defectos_flacido', 'defectos_mudado',
      'defectos_mal_descabezado', 'defectos_mezclas_de_especies', 'defectos_necrosis_leve', 'defectos_necrosis_moderada',
      'defectos_quebrado', 'defectos_pequenios', 'defectos_melanosis', 'defectos_3er_segmento_separado',
      'defectos_basura'
    ];

    let total = 0;
    for (const campo of camposSumar) {
      total += Number(this.objDefecto[campo]) || 0;
    }
    return total;
  }

  async Grabar() {
    if (this.objDefecto.lote_id <= 0) {
      this.servG.fun_Mensaje("Debe seleccionar un Lote", 'warning');
      return;
    }
    if (!this.objDefecto.usuario_id || this.objDefecto.usuario_id <= 0) {
      this.servG.fun_Mensaje("Debe seleccionar un Responsable", 'warning');
      return;
    }

    this.objDefecto.defectos_total_defectos = this.calcularTotalDefectos();

    const l = await this.loading.create();
    l.present();

    this.servDefectos.GrabarDefectos(this.objDefecto).subscribe(
      (datos: any) => {
        l.dismiss();
        if (datos.id > 0 || this.objDefecto.defectos_id > 0) {
          const defectoEmitido = { ...this.objDefecto, defectos_id: datos.id || this.objDefecto.defectos_id };

          if (this.id === 0) {
            this.socketService.emit("defecto_nuevo", defectoEmitido);
          } else {
            this.socketService.emit("defecto_actualizado", defectoEmitido);
          }

          this.servG.fun_Mensaje("Defecto registrado con éxito");
          this.servG.irA('/defectos');
        }
      },
      (_) => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al grabar el Defecto", 'danger');
      }
    );
  }

}
