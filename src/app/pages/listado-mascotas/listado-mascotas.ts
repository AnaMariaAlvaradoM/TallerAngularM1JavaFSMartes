import { Component, computed, inject, signal } from '@angular/core';
import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';
import { MASCOTAS } from '../../data/mascotas.mock';
import { FavoritosStore } from '../../services/favoritos-store';

@Component({
  imports: [TarjetaMascota],
  selector: 'app-listado-mascotas',
  templateUrl: './listado-mascotas.html',
})
export class ListadoMascotas {
  readonly favoritos = inject(FavoritosStore);
  readonly busqueda = signal('');
  readonly soloDisponibles = signal(false);
  readonly mascotasFiltradas = computed(() => {
    const texto = this.busqueda().trim().toLowerCase();

    return MASCOTAS.filter((mascota) => {
      const coincideNombre = mascota.nombre.toLowerCase().includes(texto);
      const coincideDisponibilidad = !this.soloDisponibles() || !mascota.adoptada;

      return coincideNombre && coincideDisponibilidad;
    });
  });

  actualizarBusqueda(evento: Event): void {
    this.busqueda.set((evento.target as HTMLInputElement).value);
  }

  actualizarSoloDisponibles(evento: Event): void {
    this.soloDisponibles.set((evento.target as HTMLInputElement).checked);
  }
}
