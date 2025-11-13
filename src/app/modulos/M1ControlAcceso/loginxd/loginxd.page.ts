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
  showPassword = false; // Nueva variable para toggle

  constructor(
    private servG: GeneralService,
    private animationCtrl: AnimationController // Para animaciones
  ) {}

  ngOnInit() {
    this.animateLoginForm(); // Animación de entrada al cargar
  }

  // Función toggle para mostrar/ocultar contraseña con animación
  togglePassword() {
    this.showPassword = !this.showPassword;
    const eyeIcon = document.querySelector('#eye-icon');
    if (eyeIcon) {
      const animation = this.animationCtrl.create()
        .addElement(eyeIcon)
        .duration(300)
        .fromTo('transform', 'rotate(0deg)', 'rotate(180deg)') // Animación de rotación
        .fromTo('opacity', 1, 0.5) // Fade sutil
        .fromTo('opacity', 0.5, 1);
      animation.play();
    }
  }

  // Animación de fade-in para el formulario (dinámico y premium)
  animateLoginForm() {
    const formElement = document.querySelector('.login-card');
    if (formElement) {
      const animation = this.animationCtrl.create()
        .addElement(formElement)
        .duration(800)
        .fromTo('opacity', 0, 1) // Fade-in
        .fromTo('transform', 'translateY(50px)', 'translateY(0)') // Slide-up
        .easing('ease-out');
      animation.play();
    }
  }

  login() {
    if (this.servG.login(this.username, this.password)) {
      this.servG.irAPagina('/principal');
    } else {
      this.servG.fun_Mensaje('Usuario o Password incorrectos. Consulte en gerencia.', 'danger'); // Usamos toast en vez de alert para premium
    }
    // Limpiar campos
    this.username = '';
    this.password = '';
  }
}
