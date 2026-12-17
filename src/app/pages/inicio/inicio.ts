import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MASCOTAS } from '../../data/mascotas.mock';
import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';
import { FavoritosStore } from '../../services/favoritos-store';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink, TarjetaMascota],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {
  private readonly favoritos = inject(FavoritosStore);
  readonly mascotasDisponibles = MASCOTAS.filter((m) => !m.adoptada).slice(0, 3);

  esFavorita(id: number): boolean {
    return this.favoritos.esFavorita(id);
  }

  alternarFavorita(id: number): void {
    this.favoritos.alternar(id);
  }
}