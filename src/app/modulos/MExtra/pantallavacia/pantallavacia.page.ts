import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeneralService } from 'src/app/servicios/general.service';

@Component({
  selector: 'app-pantallavacia',
  templateUrl: './pantallavacia.page.html',
  styleUrls: ['./pantallavacia.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})

export class PantallavaciaPage {

constructor(public servG: GeneralService) { }

  volverInicio() {
    this.servG.irA('/principal');
  }

  reportarIncidencia() {
    console.log('%cIncidencia reportada: Página en desarrollo', 'color: yellow');
    this.servG.fun_Mensaje('Incidencia reportada con éxito', 'warning');
  }
}
