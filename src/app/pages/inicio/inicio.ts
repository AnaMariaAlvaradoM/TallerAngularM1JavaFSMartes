import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';
import { MASCOTAS } from '../../data/mascotas.mock';
import { FavoritosStore } from '../../services/favoritos-store';

@Component({
  imports: [RouterLink, TarjetaMascota],
  selector: 'app-inicio',
  templateUrl: './inicio.html',
})
export class Inicio {
  readonly favoritos = inject(FavoritosStore);
  readonly mascotasDestacadas = MASCOTAS.filter((mascota) => !mascota.adoptada).slice(0, 3);
}
