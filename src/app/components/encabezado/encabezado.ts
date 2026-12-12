import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FavoritosStore } from '../../services/favoritos-store';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-encabezado',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './encabezado.html',
})
export class Encabezado {
  protected readonly favoritosStore = inject(FavoritosStore);
  readonly auth = inject(AuthService);
}