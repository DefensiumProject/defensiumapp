import { inject, Injectable } from '@angular/core';
import { UsuarioModel } from '../model/usuario.model';
import { environment } from 'src/environments/environment.prod';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  private URL = environment.url.concat("/usuario");

  private readonly httpClient = inject(HttpClient);

  constructor() { }

  public registrarUsuario(usuarioModel: UsuarioModel) {
    console.log(usuarioModel);
    return this.httpClient.post<UsuarioModel>(this.URL, usuarioModel);
  }

}
