import { Component, computed, inject, signal } from '@angular/core';
import { FavoritosStore } from '../../services/favoritos-store';
import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';
import { Mascota } from '../../models/mascota';
import { MascotasApi } from '../../services/mascotas-api';
import { mensajeDeError } from '../../shared/mensaje-error';

@Component({
  selector: 'app-listado-mascotas',
  standalone: true,
  imports: [TarjetaMascota],
  templateUrl: './listado-mascotas.html',
})
export class ListadoMascotas {
  protected readonly favoritosStore = inject(FavoritosStore);
  private readonly mascotasApi = inject(MascotasApi);

  readonly mascotas = signal<Mascota[]>([]);
  readonly cargando = signal<boolean>(true);
  readonly error = signal<string | null>(null);
  readonly busqueda = signal('');
  readonly soloDisponibles = signal(false);

  constructor() {
    this.cargarMascotas();
  }

  cargarMascotas(): void {
    this.cargando.set(true);
    this.error.set(null);

    this.mascotasApi.listar().subscribe({
      next: (lista) => {
        this.mascotas.set(lista);
        this.cargando.set(false);
      },
      error: (err) => {
        this.error.set(mensajeDeError(err));
        this.cargando.set(false);
      },
    
    });
  }  

  readonly mascotasFiltradas = computed(() => {
    const termino = this.busqueda().trim().toLowerCase();
    const filtrarDisponibles = this.soloDisponibles();

    return this.mascotas().filter((mascota) =>
      (!termino || mascota.nombre.toLowerCase().includes(termino)) &&
      (!filtrarDisponibles || !mascota.adoptada)
    );
  });

  readonly totalMascotas = computed(
    () => this.mascotasFiltradas().length
  );
}