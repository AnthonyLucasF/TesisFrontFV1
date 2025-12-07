import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-m7-r-listar-reporte',
  templateUrl: './m7-r-listar-reporte.page.html',
  styleUrls: ['./m7-r-listar-reporte.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class M7RListarReportePage implements OnInit {

  reportes = [
    { id: 'rendimiento', titulo: 'Rendimiento por Proceso', icon: 'stats-chart-outline' },
    { id: 'perdidas',    titulo: 'Pérdidas (Basura y Sobrante)', icon: 'trash-outline' },
    { id: 'produccion',  titulo: 'Producción (Libras Netas)', icon: 'cube-outline' },
    { id: 'calidad',     titulo: 'Control de Calidad y Defectos', icon: 'alert-circle-outline' },
    { id: 'proveedores', titulo: 'Ranking de Proveedores', icon: 'people-outline' }
  ];

  constructor(private router: Router) {}

  ngOnInit() {}

  abrir(reporte: string) {
    this.router.navigate(['/m7-r-listar-detalle-reporte', reporte]);
  }

}
