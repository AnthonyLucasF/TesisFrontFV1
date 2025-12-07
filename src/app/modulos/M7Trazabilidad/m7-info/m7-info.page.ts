// src/app/modulos/M7Trazabilidad/m7-info/m7-info.page.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-m7-info',
  templateUrl: './m7-info.page.html',
  styleUrls: ['./m7-info.page.scss'],
  standalone: false
})
export class M7InfoPage implements OnInit {

  etapa: string = "";
  data: any;

  constructor(private route: ActivatedRoute){ }

  ngOnInit() {
    this.etapa = this.route.snapshot.queryParamMap.get("etapa") || "";
    let raw = this.route.snapshot.queryParamMap.get("data");
    this.data = raw ? JSON.parse(raw) : null;
  }

}
