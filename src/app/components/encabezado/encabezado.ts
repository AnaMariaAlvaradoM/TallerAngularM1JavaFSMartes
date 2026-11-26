import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FavoritosStore } from '../../services/favoritos-store';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-encabezado',
  templateUrl: './encabezado.html',
})
export class Encabezado {
  readonly favoritos = inject(FavoritosStore);
}
