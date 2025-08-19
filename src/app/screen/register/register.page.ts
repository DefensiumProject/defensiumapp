import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IonButton, IonContent, IonFooter, IonIcon, IonLabel, LoadingController } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { chevronBackOutline, closeOutline, cloudDoneOutline, eyeOffOutline, eyeOutline, linkOutline, lockClosedOutline, mailOpenOutline, mailOutline, personOutline, shieldOutline } from 'ionicons/icons';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [IonFooter, IonButton, IonIcon, IonLabel, IonContent, CommonModule, FormsModule, ReactiveFormsModule]
})
export class RegisterPage implements OnInit {

  public isApresentarSenha: boolean = false;

  public tipoCampoInput: string = "password";

  private loadingController = inject(LoadingController);

  private router = inject(Router);

  public usuarioFormulario!: FormGroup;

  private formBuilder = inject(FormBuilder);

  public isApresetarErroCampoInput: boolean = false;

  constructor() {
    addIcons({chevronBackOutline,mailOpenOutline,shieldOutline,eyeOffOutline,eyeOutline,closeOutline,linkOutline,lockClosedOutline,cloudDoneOutline,personOutline,mailOutline});
  }

  ngOnInit() {
    this.configurarUsuarioFormulario();
  }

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

  public configurarUsuarioFormulario() {
    this.usuarioFormulario = this.formBuilder.group({
      nome: ["", Validators.required],
      usuario: ["", Validators.required],
      senha: ["", Validators.required],
      confirmarSenha: ["", Validators.required]
    });
  }

  public registrarUsuario() {
    this.validarSenha(this.usuarioFormulario.value.senha, this.usuarioFormulario.value.confirmarSenha);
  }

  private validarSenha(senha: string, confirmarSenha: string) {
    if (senha !== confirmarSenha) {
      this.isApresetarErroCampoInput = true;
    } else {
      this.isApresetarErroCampoInput = false;
    }
  }

  public validarCampoInvalido(campoInput: string, tipoErro: string) {
    const control = this.usuarioFormulario.get(campoInput);
    return (control?.hasError(tipoErro) && (control.touched || control.dirty));
  }

}
