import { Component, computed, inject } from '@angular/core';
import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';
import { MASCOTAS } from '../../data/mascotas.mock';
import { FavoritosStore } from '../../services/favoritos-store';

@Component({
  imports: [TarjetaMascota],
  selector: 'app-mi-lista',
  templateUrl: './mi-lista.html',
})
export class MiLista {
  readonly favoritos = inject(FavoritosStore);
  readonly mascotasFavoritas = computed(() => {
    const ids = this.favoritos.ids();
    return MASCOTAS.filter((mascota) => ids.includes(mascota.id));
  });
}
