import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeneralService } from 'src/app/servicios/general.service';

@Component({
  selector: 'app-errorxd',
  templateUrl: './errorxd.page.html',
  styleUrls: ['./errorxd.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ErrorxdPage {

constructor(public servG: GeneralService) { }

  volverInicio() {
    this.servG.irA('/principal');
  }

  reportarIncidencia() {
    console.log('%cIncidencia reportada: Página 404', 'color: yellow');
    this.servG.fun_Mensaje('Incidencia reportada con éxito', 'warning');
  }

}
