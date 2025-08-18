import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonButton, IonContent, IonFooter, IonIcon, IonLabel, LoadingController } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { cloudDoneOutline, eyeOffOutline, eyeOutline, linkOutline, lockClosedOutline, mailOpenOutline, mailOutline, personOutline, shieldOutline } from 'ionicons/icons';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonFooter, IonIcon, IonLabel, IonContent, CommonModule, FormsModule, IonButton]
})
export class LoginPage implements OnInit {

  public isApresentarSenha: boolean = false;

  public tipoCampoInput: string = "password";

  private loadingController = inject(LoadingController);

  private router = inject(Router);

  constructor() {
    addIcons({mailOpenOutline,shieldOutline,eyeOffOutline,eyeOutline,linkOutline,lockClosedOutline,cloudDoneOutline,personOutline,mailOutline});
  }

  ngOnInit() {}

  public apresentarSenha() {
    if (!this.isApresentarSenha) {
      this.isApresentarSenha = true;
      this.tipoCampoInput = "text";
    } else {
      this.isApresentarSenha = false;
      this.tipoCampoInput = "password";
    }
  }

  public async apresentarLoad() {
    const loading = await this.loadingController.create({
      message: "Realizando Login...",
    });
    loading.present();
    setTimeout(() => {
      loading.dismiss();
    }, 3000);
  }

  public redirecionarTelaRegister() {
    this.router.navigateByUrl("register");
  }

}
