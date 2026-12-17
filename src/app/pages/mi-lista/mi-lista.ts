import { Component, computed, inject } from '@angular/core';
import { MASCOTAS } from '../../data/mascotas.mock';
import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';
import { FavoritosStore } from '../../services/favoritos-store';

@Component({
  selector: 'app-mi-lista',
  imports: [TarjetaMascota],
  templateUrl: './mi-lista.html',
  styleUrl: './mi-lista.css',
})
export class MiLista {
  private readonly favoritos = inject(FavoritosStore);

  readonly mascotasFavoritas = computed(() => {
    const ids = this.favoritos.ids();
    return MASCOTAS.filter((m) => ids.includes(m.id));
  });

  quitarFavorita(id: number): void {
    this.favoritos.alternar(id);
  }
}