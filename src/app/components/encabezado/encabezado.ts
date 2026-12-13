import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { FavoritosStore } from '../../services/favoritos-store';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-encabezado',
  styleUrl: './encabezado.css',
  templateUrl: './encabezado.html',
})
export class Encabezado {
  readonly favoritos = inject(FavoritosStore);
  readonly auth = inject(AuthService);

  readonly primerNombre = computed(() => this.auth.usuario()?.nombre.split(' ')[0] ?? '');

  nombreApp = 'Huella Amiga';
  eslogan = 'Adopta una mascota y dale color a su vida y alegria a la tuya';
}