// src/app/m3-df-registrar-defecto/m3-df-registrar-defecto.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { LoadingController } from '@ionic/angular';
import { SocketService } from 'src/app/servicios/socket.service';
import { DefectosService } from 'src/app/servicios/defectos.service';
import { LotesService } from 'src/app/servicios/lotes.service';
import { UsuariosService } from 'src/app/servicios/usuarios.service';
import { TiposService } from 'src/app/servicios/tipos.service';
import { ClasesService } from 'src/app/servicios/clases.service';
import { ColoresService } from 'src/app/servicios/colores.service';

@Component({
  selector: 'app-m3-df-registrar-defecto',
  templateUrl: './m3-df-registrar-defecto.page.html',
  styleUrls: ['./m3-df-registrar-defecto.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M3DfRegistrarDefectoPage implements OnInit {

  id: number = 0;
  listaLotes: any[] = [];
  listaUsuarios: any[] = [];
  listaTipos: any[] = [];
  listaClases: any[] = [];
  listaColores: any[] = [];
  editCodigo: boolean = false; // Flag para edición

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
    defectos_observaciones: "Todo Perfecto :D",
    defectos_acciones_correctivas: "No necesario",
    lote_id: 0,
    usuario_id: 0,
    defectos_codigo: "Df-XXXX-20XX"
  };

  constructor(
    public servG: GeneralService,
    private servDefectos: DefectosService,
    private servLotes: LotesService,
    private servUsuarios: UsuariosService,
    private route: ActivatedRoute,
    private loading: LoadingController,
    private socketService: SocketService,

    private servTipos: TiposService,
    private servClases: ClasesService,
    private servColores: ColoresService,
  ) {
    this.id = this.route.snapshot.params['id'] ? +this.route.snapshot.params['id'] : 0;
  }

  ngOnInit() {
    this.cargarListas();
    this.socketService.listen('defecto_actualizado').subscribe(() => {
      if (this.id > 0) this.cargarDefecto();
    });
  }

  ionViewWillEnter() {
    if (this.id > 0) {
      this.cargarDefecto();
    }
  }

  async cargarListas() {
    const l = await this.loading.create({ message: 'Cargando listas...' });
    l.present();

    this.servLotes.fun_listarLotes().subscribe(res => this.listaLotes = res);
    this.servUsuarios.fun_listarUsuarios().subscribe(res => this.listaUsuarios = res);

    this.servTipos.fun_listarTipos().subscribe(res => this.listaTipos = res);
    this.servClases.fun_listarClases().subscribe(res => this.listaClases = res);
    this.servColores.fun_listarColores().subscribe(res => this.listaColores = res);

    l.dismiss();
  }

  async cargarDefecto() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servDefectos.fun_DefectosxId(this.id).subscribe(
      (res: any) => {
        this.objDefecto = res;
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar defecto', 'danger');
        this.servG.irA('/m3-df-listar-defectos');
      }
    );
  }

  calcularTotal() {
    const camposSumar = [
      'defectos_cabeza_roja', 'defectos_cabeza_naranja', 'defectos_cabeza_floja', 'defectos_hepato_reventado',
      'defectos_corbata', 'defectos_deformes', 'defectos_deshidratado_leve', 'defectos_deshidratado_moderado',
      'defectos_deterioro', 'defectos_rojo', 'defectos_juvenil', 'defectos_flacido', 'defectos_mudado',
      'defectos_mal_descabezado', 'defectos_mezclas_de_especies', 'defectos_necrosis_leve', 'defectos_necrosis_moderada',
      'defectos_quebrado', 'defectos_pequenios', 'defectos_melanosis', 'defectos_3er_segmento_separado',
      'defectos_porcentaje_cascara', 'defectos_porcentaje_intestino', 'defectos_porcentaje_sin_telon',
      'defectos_porcentaje_falta_de_corte', 'defectos_porcentaje_corte_profundo', 'defectos_porcentaje_corte_desviado',
      'defectos_basura'
    ];

    let total = 0;
    for (const campo of camposSumar) {
      total += Number(this.objDefecto[campo]) || 0;
    }
    this.objDefecto.defectos_total_defectos = total;
  }

  async Grabar() {
    if (this.objDefecto.lote_id <= 0) {
      this.servG.fun_Mensaje("Debe seleccionar un Lote", 'warning');
      return;
    }
    if (this.objDefecto.usuario_id <= 0) {
      this.servG.fun_Mensaje("Debe seleccionar un Responsable", 'warning');
      return;
    }
    if (this.objDefecto.defectos_total_defectos <= 0) {
      this.servG.fun_Mensaje("Debe registrar al menos un defecto", 'warning');
      return;
    }

    const l = await this.loading.create({ message: 'Guardando...' });
    l.present();
    this.servDefectos.GrabarDefectos(this.objDefecto).subscribe(
      (datos: any) => {
        l.dismiss();
        const defectoEmitido = { ...this.objDefecto, defectos_id: datos.id || this.objDefecto.defectos_id };
        if (this.id === 0) {
          this.socketService.emit("defecto_nuevo", defectoEmitido);
        } else {
          this.socketService.emit("defecto_actualizado", defectoEmitido);
        }
        this.servG.fun_Mensaje("Defecto registrado con éxito");
        this.servG.irA('/m3-df-listar-defectos');
      },
      () => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al grabar", 'danger');
      }
    );
  }

  enableEditCodigo() {
    this.editCodigo = true; // Habilitar edición on focus
  }

}