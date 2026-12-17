import { Component, computed, inject, signal } from '@angular/core';
import { MASCOTAS } from '../../data/mascotas.mock';
import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';
import { FavoritosStore } from '../../services/favoritos-store';

@Component({
  selector: 'app-listado-mascotas',
  imports: [TarjetaMascota],
  templateUrl: './listado-mascotas.html',
  styleUrl: './listado-mascotas.css',
})
export class ListadoMascotas {
  private readonly favoritos = inject(FavoritosStore);
  readonly mascotas = MASCOTAS;

  readonly busqueda = signal('');
  readonly soloDisponibles = signal(false);

  readonly mascotasFiltradas = computed(() => {
    const texto = this.busqueda().trim().toLowerCase();
    const disponibles = this.soloDisponibles();

    return this.mascotas.filter((m) => {
      const coincideNombre = m.nombre.toLowerCase().includes(texto);
      const coincideDisponibilidad = !disponibles || !m.adoptada;
      return coincideNombre && coincideDisponibilidad;
    });
  });

  actualizarBusqueda(evento: Event): void {
    const valor = (evento.target as HTMLInputElement).value;
    this.busqueda.set(valor);
  }

  actualizarSoloDisponibles(evento: Event): void {
    const marcado = (evento.target as HTMLInputElement).checked;
    this.soloDisponibles.set(marcado);
  }

  esFavorita(id: number): boolean {
    return this.favoritos.esFavorita(id);
  }

  alternarFavorita(id: number): void {
    this.favoritos.alternar(id);
  }
}