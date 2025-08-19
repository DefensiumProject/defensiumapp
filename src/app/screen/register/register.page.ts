import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IonButton, IonContent, IonFooter, IonIcon, IonLabel, LoadingController } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { chevronBackOutline, closeOutline, cloudDoneOutline, eyeOffOutline, eyeOutline, linkOutline, lockClosedOutline, mailOpenOutline, mailOutline, personOutline, shieldOutline } from 'ionicons/icons';
import { UsuarioService } from 'src/app/service/usuario.service';
import { UsuarioModel } from './../../model/usuario.model';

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

  private usuarioService = inject(UsuarioService);

  private usuarioModel!: UsuarioModel;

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
    this.usuarioModel = this.usuarioFormulario.value as UsuarioModel;
    this.validarSenha(this.usuarioFormulario.value.senha, this.usuarioFormulario.value.confirmarSenha);
    if (!this.isApresetarErroCampoInput) {
      this.usuarioService.registrarUsuario(this.usuarioModel).subscribe({
        next: (response: any) => {
          console.log("Resposta: ", response);
          sessionStorage.setItem("defensium-service-token", response.token);
          sessionStorage.setItem("defensium-service-username", response.nome);
        },
        error: (response: any) => {
          console.error("[Registrar Usuário] Falha ao tentar Registrar o Usuário!");
        }
      });
    }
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
