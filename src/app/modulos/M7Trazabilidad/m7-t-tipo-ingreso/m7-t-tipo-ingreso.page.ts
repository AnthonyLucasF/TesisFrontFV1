import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/servicios/general.service';
import { LotesService } from 'src/app/servicios/lotes.service';
import { IngresotunelService } from 'src/app/servicios/ingresotunel.service';
import { IonHeader } from "@ionic/angular/standalone";
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  selector: 'app-m7-t-tipo-ingreso',
  templateUrl: './m7-t-tipo-ingreso.page.html',
  styleUrls: ['./m7-t-tipo-ingreso.page.scss'],
})
export class M7TTipoIngresoPage implements OnInit {

  loteId = 0;
  loteCodigo = '';
  librasRemitidas = 0;
  librasProcesadas = 0;
  procEntero = 0;
  procCola = 0;
  rendimiento = 0;

  constructor(
    private route: ActivatedRoute,
    private servG: GeneralService,
    private servLotes: LotesService,
    private servIngreso: IngresotunelService
  ) {}

  ngOnInit() {
    this.loteId = +this.route.snapshot.params['id'];
    this.cargar();
  }

  async cargar() {
    const lote: any = await this.servLotes.fun_LotesxId(this.loteId).toPromise();
    this.loteCodigo = lote.lote_codigo;
    this.librasRemitidas = lote.lote_libras_remitidas;

    const ingresos = await this.servIngreso.fun_listarPorLote(this.loteId).toPromise();

    this.librasProcesadas = ingresos.reduce((a:any, b:any) => a + b.ingresotunel_total, 0);
    this.procEntero = ingresos.filter((i:any) => i.tipo_id === 1).reduce((a:any, b:any) => a + b.ingresotunel_total, 0);
    this.procCola = ingresos.filter((i:any) => i.tipo_id === 2).reduce((a:any, b:any) => a + b.ingresotunel_total, 0);

    const rr = await this.servIngreso.fun_getRendimientoLote(this.loteId).toPromise();
    this.rendimiento = rr.rendimiento;
  }

  goTipo(tipo: string) {
    if (tipo === 'entero')
      this.servG.irA('/m4-clf-listadogeneral-ingreso-tunel-entero/' + this.loteId);
    else
      this.servG.irA('/m4-clf-listadogeneral-ingreso-tunel-cola/' + this.loteId);
  }
}
