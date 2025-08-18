import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonButton, IonContent, IonFooter, IonIcon, IonLabel, LoadingController } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { cloudDoneOutline, eyeOffOutline, eyeOutline, linkOutline, lockClosedOutline, mailOpenOutline, mailOutline, personOutline, shieldOutline, closeOutline, chevronBackOutline } from 'ionicons/icons';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [IonFooter, IonButton, IonIcon, IonLabel, IonContent, CommonModule, FormsModule]
})
export class RegisterPage implements OnInit {

  public isApresentarSenha: boolean = false;

  public tipoCampoInput: string = "password";

  private loadingController = inject(LoadingController);

  private router = inject(Router);

  constructor() {
    addIcons({chevronBackOutline,mailOpenOutline,shieldOutline,eyeOffOutline,eyeOutline,closeOutline,linkOutline,lockClosedOutline,cloudDoneOutline,personOutline,mailOutline});
  }

  ngOnInit() { }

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

  public redirecionarTelaLogin() {
    this.router.navigateByUrl("login");
  }

}
