import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonSelectOption, IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonButtons, IonBackButton, IonIcon, IonList, IonLabel, IonItem, IonInput } from '@ionic/angular/standalone';
import { ActivatedRoute } from '@angular/router';
import { AlertController, LoadingController, IonicModule } from '@ionic/angular';

import { Masterizado } from 'src/app/interfaces/interfaz';

import { SocketService } from 'src/app/servicios/socket.service';
import { GeneralService } from 'src/app/servicios/general.service';
import { ClasificacionService } from 'src/app/servicios/clasificacion.service';
import { UsuariosService } from 'src/app/servicios/usuarios.service';
import { MasterizadoService } from 'src/app/servicios/masterizado.service';
import { LotesService } from 'src/app/servicios/lotes.service';

@Component({
  selector: 'app-registrar-masterizado',
  templateUrl: './registrar-masterizado.page.html',
  styleUrls: ['./registrar-masterizado.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class RegistrarMasterizadoPage implements OnInit {

  public id: number = 0;

  public listaLotes: any[] = [];
  public listaClasificacion: any[] = [];
  public listaUsuarios: any[] = [];

  public objMasterizado: Masterizado = {
    masterizado_id: 0,
    lote_id: 0,
    clasificacion_id: 0,
    usuario_id: 0,
    masterizado_fecha: "",
    masterizado_turno: "",
    masterizado_total_libras: 0,
    masterizado_total_cajas: 0,
    masterizado_total_master: 0,
    masterizado_observaciones: 'Todo Perfecto :D',
  }

  constructor(
    public servG: GeneralService,
    //private servMasterizado: MasterizadoService,
    private servLotes: LotesService,
    private servClasificacion: ClasificacionService,
    private servUsuarios: UsuariosService,
    private loading: LoadingController,
    private alert: AlertController,
    private route: ActivatedRoute,

    private socketService: SocketService
  ) {
    console.log("id:" + this.id);
    this.id = parseInt(this.route.snapshot.params["id"] || '0', 10);

    // Si es nuevo registro con lote_id pasado por query:
    this.route.queryParams.subscribe(params => {
      if (params["lote_id"]) {
        this.objMasterizado.lote_id = parseInt(params["lote_id"], 10);
      }
    });
  }

  async ngOnInit() {
    await this.cargarUsuarios()
    await this.cargarLotes();
    await this.cargarClasificaciones();
    //await this.cargarOrdenes(), No necesario por ahora
    if (this.id > 0) {
      await this.cargarMasterizadoPorId();
    }
  }

  /*   async cargarLotes() {
      const l = await this.loading.create({ message: 'Cargando lotes...' });
      await l.present();
  
      this.servLotes.fun_listarLotes().subscribe(
        (lotes: any[]) => {
          this.listaLotes = lotes;
          l.dismiss();
        },
        () => {
          l.dismiss();
          this.servG.fun_Mensaje("Error al cargar lotes", "danger");
        }
      );
    } */

  async cargarLotes() {
    const loading = await this.loading.create({ message: 'Cargando lotes clasificados...' });
    await loading.present();

    try {
      const [lotes, clasificaciones] = await Promise.all([
        this.servLotes.fun_listarLotes().toPromise(),
        this.servClasificacion.fun_listarClasificacion().toPromise()
      ]);

      const lotesClasificados: any[] = [];

      for (const clasif of clasificaciones) {
        const yaAgregado = lotesClasificados.find((l: any) => l.lote_id === clasif.lote_id);
        const lote = lotes.find((l: any) => l.lote_id === clasif.lote_id);

        if (lote && !yaAgregado) {
          lote.clasificacion_codigo = clasif.clasificacion_codigo || 'Sin código';
          lote.lote_fecha_ingreso = clasif.clasificacion_coche_fecha;
          lote.lote_hora_ingreso = clasif.clasificacion_coche_hora;
          lote.lote_proveedor_nombre = clasif.proveedor_nombre;
          lotesClasificados.push(lote);
        }
      }

      this.listaLotes = lotesClasificados.sort((a, b) =>
        new Date(b.lote_fecha_ingreso).getTime() - new Date(a.lote_fecha_ingreso).getTime()
      );
    } catch (error) {
      this.servG.fun_Mensaje("Error al cargar los lotes clasificados", 'danger');
    } finally {
      loading.dismiss();
    }
  }


  async cargarClasificaciones() {
    const l = await this.loading.create({ message: 'Cargando clasificaciones...' });
    await l.present();

    this.servClasificacion.fun_listarClasificacion().subscribe(
      (clasif: any[]) => {
        this.listaClasificacion = clasif;
        l.dismiss();
      },
      () => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al cargar clasificaciones", "danger");
      }
    );
  }

  async cargarUsuarios() {
    let l = await this.loading.create();
    l.present();
    this.servUsuarios.fun_listarUsuarios().subscribe(
      (respuesta: any) => {
        // ✅ Solo mostrar usuarios con rol adecuado
        this.listaUsuarios = respuesta.filter((u: any) => u.usuario_rol === 'Masterizado');
        console.log("Usuarios cargados (filtrados):", this.listaUsuarios);
        l.dismiss();
      },
      (error: any) => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al cargar Usuarios", 'danger');
      }
    );
  }

  /*   recalcularTotalMaster() {
      const cajas = Number(this.objMasterizado.masterizado_total_cajas || 0);
      const libras = Number(this.objMasterizado.masterizado_total_libras || 0);
      this.objMasterizado.masterizado_total_master = cajas * libras;
    } */

  recalcularTotales() {
    const libras = Number(this.objMasterizado.masterizado_total_libras || 0);
    const cajas = Number(this.objMasterizado.masterizado_total_cajas || 0);
    this.objMasterizado.masterizado_total_master = libras * cajas;
  }


  async cargarMasterizadoPorId() {
/*     const l = await this.loading.create({ message: 'Cargando datos...' });
    await l.present();

    this.servMasterizado.fun_MasterizadoxId(this.id).subscribe(
      (data: Masterizado) => {
        this.objMasterizado = data;
        l.dismiss();
      },
      () => {
        l.dismiss();
        this.servG.fun_Mensaje("Error al cargar el registro", "danger");
      }
    ); */
  }

  async Grabar() {
    const l = await this.loading.create({ message: 'Guardando...' });
    await l.present();

    // Validación básica
    if (!this.objMasterizado.lote_id || !this.objMasterizado.clasificacion_id || !this.objMasterizado.usuario_id) {
      this.servG.fun_Mensaje("Complete los campos obligatorios", "warning");
      l.dismiss();
      return;
    }

    const camposNumericos: { campo: keyof Masterizado; etiqueta: string }[] = [
      { campo: 'masterizado_total_libras', etiqueta: 'Total Libras' },
      { campo: 'masterizado_total_cajas', etiqueta: 'Total Cajas' },
      { campo: 'masterizado_total_master', etiqueta: 'Total Master' }
    ];

    for (let item of camposNumericos) {
      const valor = Number(this.objMasterizado[item.campo]);
      if (valor < 0) {
        this.servG.fun_Mensaje(`El campo "${item.etiqueta}" no puede ser negativo`, "warning");
        l.dismiss();
        return;
      }
    }

    try {
/*       const response = await this.servMasterizado.GrabarMasterizado(this.objMasterizado).toPromise();
      const id = response.id || this.objMasterizado.masterizado_id;
      const masterizadoEmitido = { ...this.objMasterizado, masterizado_id: id };

      this.socketService.emit(this.id === 0 ? 'masterizado_nuevo' : 'masterizado_actualizado', masterizadoEmitido);

      this.servG.fun_Mensaje("Masterizado guardado con éxito");
      this.servG.irA('/mostrar-masterizado'); */
    } catch (error) {
      this.servG.fun_Mensaje("Error al guardar el masterizado", "danger");
      console.error(error);
    } finally {
      l.dismiss();
    }
  }

}
