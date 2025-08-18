import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonButton, IonContent, IonIcon, IonLabel, IonFooter } from '@ionic/angular/standalone';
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

}
