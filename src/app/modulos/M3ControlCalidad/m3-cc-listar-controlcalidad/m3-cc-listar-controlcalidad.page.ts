import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeneralService } from 'src/app/servicios/general.service';
import { ControlCalidadService } from 'src/app/servicios/control-calidad.service';
import { LoadingController } from '@ionic/angular';
import { SocketService } from 'src/app/servicios/socket.service';

@Component({
  selector: 'app-m3-cc-listar-controlcalidad',
  templateUrl: './m3-cc-listar-controlcalidad.page.html',
  styleUrls: ['./m3-cc-listar-controlcalidad.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M3CcListarControlcalidadPage implements OnInit {

  listaControles: any[] = [];
  fechaActual: string = new Date().toISOString().slice(0, 10);
  listaFiltrada: any[] = [];
  fechaUsada: string = '';
  query: string = '';
  showAll: boolean = false; // Default: último

  constructor(
    public servG: GeneralService,
    private servControlCalidad: ControlCalidadService,
    private loading: LoadingController,
    private socketService: SocketService
  ) { }

  ngOnInit() {
    // Listeners WS para refresh
    this.socketService.listen('control_calidad_nuevo').subscribe(() => this.cargarControles());
    this.socketService.listen('control_calidad_actualizado').subscribe(() => this.cargarControles());
    this.socketService.listen('control_calidad_eliminado').subscribe(() => this.cargarControles());
  }

  ionViewWillEnter() {
    this.cargarControles();
  }

    cambiarDia(dias: number) {
    const fecha = new Date();
    fecha.setDate(fecha.getDate() + dias);
    this.fechaActual = fecha.toISOString().slice(0, 10);
    this.cargarControles();
  }

  /*   async cargarControles() {
      const l = await this.loading.create({ message: 'Cargando...' });
      l.present();
      try {
        this.servControlCalidad.fun_listarControlCalidad().subscribe(
          (res: any) => {
            this.listaControles = res;
            console.log('Controles cargados con JOINs:', this.listaControles); // Debug
            if (this.listaControles.length === 0) {
              this.servG.fun_Mensaje('No hay análisis de calidad registrados', 'warning');
            }
            l.dismiss();
          },
          (err) => {
            l.dismiss();
            this.servG.fun_Mensaje('Error al cargar controles', 'danger');
            console.error('Error API:', err); // Debug
          }
        );
      } catch (error) {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar controles', 'danger');
        console.error('Error catch:', error); // Debug
      }
    } */

  async cargarControles() {
    const l = await this.loading.create({ message: 'Cargando...' });
    l.present();
    this.servControlCalidad.fun_listarControlCalidad().subscribe(
      (res: any) => {
        this.listaControles = res.data || res;
        this.fechaUsada = res.fecha || this.fechaActual;
        console.log('Controles cargados para fecha:', this.fechaUsada);
        l.dismiss();
      },
      (err) => {
        l.dismiss();
        this.servG.fun_Mensaje('Error al cargar controles', 'danger');
      }
    );
  }

  toggleShowAll() {
    this.showAll = !this.showAll;
    this.filtrar({ target: { value: this.query } });
  }

  filtrar(event: any) {
    this.query = event.target.value.toLowerCase();
    let lista = this.listaControles;
    if (!this.showAll && lista.length > 0) {
      lista = [lista[lista.length - 1]]; // Último (más reciente, asumiendo ordered ASC)
    }
    this.listaFiltrada = lista.filter(c => 
      c.c_calidad_codigo.toLowerCase().includes(this.query)
    );
  }

  irADetalle(c_calidad_id: number) {
    this.servG.irA(`/m3-cc-listar-detalle-controlcalidad/${c_calidad_id}`);
  }

  fun_nuevoControl() {
    this.servG.irA('/m3-cc-registrar-controlcalidad/0');
  }
}