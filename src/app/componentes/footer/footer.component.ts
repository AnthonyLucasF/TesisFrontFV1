import { GeneralService } from './../../servicios/general.service';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular'

import { IMenuItem } from 'src/app/interfaces/interfaz';
@Component({
  selector: 'app-menu',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
  imports: [IonicModule, CommonModule]
})
export class MenuComponent implements OnInit {

  constructor(
    public servG: GeneralService,
  ) { }

  ngOnInit() {
  }

}
