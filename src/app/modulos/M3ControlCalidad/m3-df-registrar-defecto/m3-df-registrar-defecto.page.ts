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
import { TiposService } from 'src/app/servicios/tipos.service';
import { UsuariosService } from 'src/app/servicios/usuarios.service';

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
  listaTipos: any[] = [];
  listaUsuarios: any[] = [];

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
    defectos_codigo: ""
  };

  constructor(
    public servG: GeneralService,
    private servDefectos: DefectosService,
    private servLotes: LotesService,
    private servTipos: TiposService,
    private servUsuarios: UsuariosService,
    private route: ActivatedRoute,
    private loading: LoadingController,
    private socketService: SocketService
  ) {
    this.id = this.route.snapshot.params['id'] ? +this.route.snapshot.params['id'] : 0;
  }

  ngOnInit() {
    // Listeners WS para refresh si se edita desde otro dispositivo
    this.socketService.listen('defecto_actualizado').subscribe(() => {
      if (this.id > 0) this.cargarDefecto(); // Refresh si editing
    });
    this.cargarListas();
  }

  ionViewWillEnter() {
    if (this.id > 0) {
      this.cargarDefecto();
    }
  }

  async cargarListas() {
    const l = await this.loading.create({ message: 'Cargando listas...' });
    l.present();

    // Carga lotes
    this.servLotes.fun_listarLotes().subscribe(
      (res: any) => this.listaLotes = res,
      () => this.servG.fun_Mensaje('Error al cargar lotes', 'danger')
    );

    // Carga tipos (si necesario para defectos)
    this.servTipos.fun_listarTipos().subscribe(
      (res: any) => this.listaTipos = res,
      () => this.servG.fun_Mensaje('Error al cargar tipos', 'danger')
    );

    // Carga usuarios (filtrado por rol para calidad)
    /*     this.servUsuarios.fun_listarUsuarios().subscribe(
          (res: any) => {
            this.listaUsuarios = res.filter((u: any) => u.usuario_rol === 'ControlCalidad' || u.usuario_rol === 'Administrador');
            console.log("Usuarios cargados (filtrados para Calidad):", this.listaUsuarios);
            if (this.listaUsuarios.length === 0) {
              this.servG.fun_Mensaje('No hay usuarios para Calidad. Chequea BD.', 'danger');
            }
          },
          () => this.servG.fun_Mensaje('Error al cargar usuarios', 'danger')
        ); */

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
    // Otras validaciones si quieres (ej. código único)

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
        this.servG.fun_Mensaje("Error al grabar el Defecto", 'danger');
      }
    );
  }

}