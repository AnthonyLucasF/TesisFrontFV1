// src/app/m3-cc-registrar-controlcalidad/m3-cc-registrar-controlcalidad.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { ControlCalidadService } from 'src/app/servicios/control-calidad.service';
import { LotesService } from 'src/app/servicios/lotes.service';
import { UsuariosService } from 'src/app/servicios/usuarios.service';
import { TiposService } from 'src/app/servicios/tipos.service';
import { ClasesService } from 'src/app/servicios/clases.service';
import { ColoresService } from 'src/app/servicios/colores.service';
import { DefectosService } from 'src/app/servicios/defectos.service';
import { TallasService } from 'src/app/servicios/tallas.service';
import { LoadingController } from '@ionic/angular';
import { SocketService } from 'src/app/servicios/socket.service';

@Component({
  selector: 'app-m3-cc-registrar-controlcalidad',
  templateUrl: './m3-cc-registrar-controlcalidad.page.html',
  styleUrls: ['./m3-cc-registrar-controlcalidad.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M3CcRegistrarControlcalidadPage implements OnInit {

  id: number = 0;
  listaLotes: any[] = [];
  listaUsuarios: any[] = [];
  listaTipos: any[] = [];
  listaClases: any[] = [];
  listaColores: any[] = [];
  listaDefectos: any[] = [];
  listaTallas: any[] = [];
  listaTallasFiltradas: any[] = [];
  editCodigo: boolean = false;

  objControlCalidad: any = {
    c_calidad_id: 0,
    usuario_id: 0,
    lote_id: 0,
    tipo_id: 0,
    clase_id: 0,
    c_calidad_hora_control: '',
    c_calidad_talla_real: 0,
    c_calidad_talla_marcada: 0,
    c_calidad_peso_bruto: 0,
    c_calidad_peso_neto: 0,
    c_calidad_cuenta_x_libra: 0,
    c_calidad_total: 0,
    c_calidad_uniformidad: 'Ok',
    c_calidad_olor: 'Ok',
    c_calidad_sabor: 'Ok',
    c_calidad_observaciones: 'Todo Perfecto :D',
    defectos_id: 0,
    color_id: 0,
    c_calidad_codigo: 'Cc-XXXX-20XX',
  };

  constructor(
    public servG: GeneralService,
    private servControlCalidad: ControlCalidadService,
    private servLotes: LotesService,
    private servUsuarios: UsuariosService,
    private servTipos: TiposService,
    private servClases: ClasesService,
    private servColores: ColoresService,
    private servDefectos: DefectosService,
    private servTallas: TallasService,
    private route: ActivatedRoute,
    private loading: LoadingController,
    private socketService: SocketService
  ) {
    this.id = this.route.snapshot.params['id'] ? +this.route.snapshot.params['id'] : 0;
  }

  ngOnInit() {
    this.cargarListas();
  }

  ionViewWillEnter() {
    if (this.id > 0) {
      this.cargarControlCalidad();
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
    this.servDefectos.fun_listarDefectos().subscribe(res => this.listaDefectos = res);
    this.servTallas.fun_listarTallas().subscribe(res => {
      this.listaTallas = res;
      this.listaTallasFiltradas = res;
    });
    l.dismiss();
  }

  async cargarControlCalidad() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servControlCalidad.fun_ControlCalidadxId(this.id).subscribe(
      (res: any) => {
        this.objControlCalidad = res;
        this.onTipoChange();
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar', 'danger');
        this.servG.irA('/m3-cc-listar-controlcalidad');
      }
    );
  }

  onTipoChange() {
    this.listaTallasFiltradas = this.listaTallas.filter(t => t.tipo_id === this.objControlCalidad.tipo_id);
  }

  /*   calcularTotal() {
      this.objControlCalidad.c_calidad_total = this.objControlCalidad.c_calidad_peso_bruto - this.objControlCalidad.c_calidad_peso_neto;
    } */

  calcularTotal() {
    const bruto = Number(this.objControlCalidad.c_calidad_peso_bruto) || 0;
    const neto = Number(this.objControlCalidad.c_calidad_peso_neto) || 0;
    this.objControlCalidad.c_calidad_total = bruto - neto;
  }


  async Grabar() {
    if (this.objControlCalidad.lote_id <= 0) {
      this.servG.fun_Mensaje("Debe seleccionar un Lote", 'warning');
      return;
    }
    if (this.objControlCalidad.usuario_id <= 0) {
      this.servG.fun_Mensaje("Debe seleccionar un Responsable", 'warning');
      return;
    }
    if (this.objControlCalidad.tipo_id <= 0) {
      this.servG.fun_Mensaje("Debe seleccionar un Tipo de Camarón", 'warning');
      return;
    }
    if (this.objControlCalidad.clase_id <= 0) {
      this.servG.fun_Mensaje("Debe seleccionar una Clase", 'warning');
      return;
    }
    if (this.objControlCalidad.color_id <= 0) {
      this.servG.fun_Mensaje("Debe seleccionar un Color", 'warning');
      return;
    }
    if (!this.objControlCalidad.c_calidad_hora_control) {
      this.servG.fun_Mensaje("Hora de Control requerida", 'warning');
      return;
    }
    if (this.objControlCalidad.c_calidad_talla_real <= 0) {
      this.servG.fun_Mensaje("Talla Real requerida", 'warning');
      return;
    }
    if (this.objControlCalidad.c_calidad_talla_marcada <= 0) {
      this.servG.fun_Mensaje("Talla Marcada requerida", 'warning');
      return;
    }
    if (this.objControlCalidad.c_calidad_peso_bruto <= 0) {
      this.servG.fun_Mensaje("Peso Bruto debe ser > 0", 'warning');
      return;
    }
    if (this.objControlCalidad.c_calidad_peso_neto <= 0) {
      this.servG.fun_Mensaje("Peso Neto debe ser > 0", 'warning');
      return;
    }
    if (this.objControlCalidad.c_calidad_cuenta_x_libra <= 0) {
      this.servG.fun_Mensaje("Cuenta por Libra debe ser > 0", 'warning');
      return;
    }
    if (!this.objControlCalidad.c_calidad_uniformidad) {
      this.servG.fun_Mensaje("Uniformidad requerida", 'warning');
      return;
    }
    if (!this.objControlCalidad.c_calidad_olor) {
      this.servG.fun_Mensaje("Olor requerido", 'warning');
      return;
    }
    if (!this.objControlCalidad.c_calidad_sabor) {
      this.servG.fun_Mensaje("Sabor requerido", 'warning');
      return;
    }
    /*     if (this.objControlCalidad.defectos_id <= 0) {
          this.servG.fun_Mensaje("Debe asociar un Defecto", 'warning');
          return;
        } */

    this.calcularTotal();

    const l = await this.loading.create({ message: 'Guardando...' });
    l.present();
    this.servControlCalidad.GrabarControlCalidad(this.objControlCalidad).subscribe(
      (datos: any) => {
        l.dismiss();
        const evento = this.id === 0 ? "control_calidad_nuevo" : "control_calidad_actualizado";
        this.socketService.emit(evento, { ...this.objControlCalidad, c_calidad_id: datos.id || this.objControlCalidad.c_calidad_id });
        this.servG.fun_Mensaje("Análisis registrado con éxito");
        this.servG.irA('/m3-cc-listar-controlcalidad');
      },
      () => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al grabar", 'danger');
      }
    );
  }

  enableEditCodigo() {
    this.editCodigo = true;
  }

  getLoteCodigo(loteId: number): string {
    const lote = this.listaLotes.find(l => l.lote_id === loteId);
    return lote ? lote.lote_codigo : 'N/A';
  }
}