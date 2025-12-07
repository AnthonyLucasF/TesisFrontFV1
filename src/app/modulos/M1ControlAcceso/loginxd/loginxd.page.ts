// src/app/loginxd/loginxd.page.ts (ajustes ligeros: agregar validación básica y animación en login)
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonLabel, IonButton, IonInput, IonItem, IonIcon } from '@ionic/angular/standalone';
import { IonicModule } from '@ionic/angular';
import { GeneralService } from 'src/app/servicios/general.service';
import { HttpClientModule } from '@angular/common/http';
import { AnimationController } from '@ionic/angular';

@Component({
  selector: 'app-loginxd',
  templateUrl: './loginxd.page.html',
  styleUrls: ['./loginxd.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, HttpClientModule]
})
export class LoginxdPage implements OnInit {

  username = '';
  password = '';
  showPassword = false;

  constructor(
    private servG: GeneralService,
    private animationCtrl: AnimationController
  ) {}

  ngOnInit() {
    this.animateLoginForm();
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
    const eyeIcon = document.querySelector('#eye-icon');
    if (eyeIcon) {
      const animation = this.animationCtrl.create()
        .addElement(eyeIcon)
        .duration(300)
        .fromTo('transform', 'rotate(0deg)', 'rotate(180deg)')
        .fromTo('opacity', 1, 0.5)
        .fromTo('opacity', 0.5, 1);
      animation.play();
    }
  }

  animateLoginForm() {
    const formElement = document.querySelector('.login-card');
    if (formElement) {
      const animation = this.animationCtrl.create()
        .addElement(formElement)
        .duration(800)
        .fromTo('opacity', 0, 1)
        .fromTo('transform', 'translateY(50px)', 'translateY(0)')
        .easing('ease-out');
      animation.play();
    }
  }

  login() {
    if (!this.username || !this.password) {
      this.servG.fun_Mensaje('Por favor, ingrese usuario y contraseña.', 'danger');
      return;
    }

    if (this.servG.login(this.username, this.password)) {
      this.servG.irAPagina('/principal');
    } else {
      this.servG.fun_Mensaje('Usuario o Password incorrectos. Consulte en gerencia.', 'danger');
    }
    this.username = '';
    this.password = '';
  }
}