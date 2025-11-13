import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonIcon, IonButton, IonButtons, IonBackButton, IonList, IonLabel, IonItem } from '@ionic/angular/standalone';

import { LoadingController } from '@ionic/angular';
import { GeneralService } from 'src/app/servicios/general.service';
import { ActivatedRoute } from '@angular/router';
import { ProveedoresService } from 'src/app/servicios/proveedores.service';
import { MateriaprimaService } from 'src/app/servicios/materiaprima.service';
import { timeout } from 'rxjs';

@Component({
  selector: 'app-materiaprima',
  templateUrl: './materiaprima.page.html',
  styleUrls: ['./materiaprima.page.scss'],
  standalone: true,
  imports: [IonItem, IonLabel, IonList, IonBackButton, IonButtons, IonButton, IonIcon, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class MateriaprimaPage implements OnInit {

  public id: number = 0;
  public listaProveedores: any[] = []; 

  objMateriaPrima: any ={
    lote_id: 0,
    usuario_id: 2,
    tipo_id: 0,
    vehiculo_id: 0,
    chofer_id: 0,
    lote_codigo: "",
    lote_fecha_ingreso: new Date(),
    lote_hora_ingreso: "00:00",
    proveedor_id: 0,
    lote_libras_emitidas: 0,
    lote_peso_promedio: 0,
    lote_n_piscina: "",
    lote_n_bines: 0,
    lote_n_gavetas_conicas: 0,
    lote_n_gavetas_caladas: 0,
    lote_n_sacos_hielo: 0,
    lote_n_sacos_metabisulfito: 0,
    lote_n_sacos_sal: 0,
    lote_observaciones: "",
  }

  constructor(
    public servG: GeneralService,
    private servMP: MateriaprimaService,
    private servProveedores: ProveedoresService,
    private loading: LoadingController,
    private route: ActivatedRoute
  ) {
    this.id = this.route.snapshot.params["id"] ? this.route.snapshot.params["id"] : 0;
    console.log("id:" + this.id);
  }

/*   function getHoraActual(): string {
  const now = new Date();
  return now.toTimeString().slice(0, 5); // "HH:MM"
}

objMateriaPrima.lote_hora_ingreso = getHoraActual(); */

  ngOnInit() {
  }

  ionViewWillEnter(){

  }

  Grabar(){

  }

}
