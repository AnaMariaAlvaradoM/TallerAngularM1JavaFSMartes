import { Component, computed, inject } from '@angular/core';
import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';
import { MASCOTAS } from '../../data/mascotas.mock';
import { FavoritosStore } from '../../services/favoritos-store';

@Component({
  selector: 'app-mi-lista',
  standalone: true,
  imports: [TarjetaMascota],
  templateUrl: './mi-lista.html',
})
export class MiLista {
  private readonly favoritos = inject(FavoritosStore);

  readonly misMascotas = computed(() => {
    const ids = this.favoritos.ids();
    return MASCOTAS.filter((mascota) => ids.includes(mascota.id));
  });

  quitar(id: number): void {
    this.favoritos.alternar(id);
  }
}