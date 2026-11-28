import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';
import { Mascota } from '../../models/mascota';
import { FavoritosStore } from '../../services/favoritos-store';
import { MascotasApi } from '../../services/mascotas-api';

@Component({
  selector: 'app-mi-lista',
  standalone: true,
  imports: [TarjetaMascota, RouterLink],
  templateUrl: './mi-lista.html',
})
export class MiLista {
  private readonly favoritos = inject(FavoritosStore);
  private readonly mascotasApi = inject(MascotasApi);

  readonly mascotas = signal<Mascota[]>([]);

  constructor() {
    this.mascotasApi.listar().subscribe({
      next: (mascotas) => this.mascotas.set(mascotas ?? []),
      error: () => this.mascotas.set([]),
    });
  }

  readonly misMascotas = computed(() => {
    const ids = this.favoritos.ids();
    return this.mascotas().filter((mascota) => ids.includes(mascota.id));
  });

  quitar(id: number): void {
    this.favoritos.alternar(id);
  }
}