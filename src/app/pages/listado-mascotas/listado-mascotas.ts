import { Component, computed, signal, inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Mascota } from '../../models/mascota';
import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';
import { FavoritosStore } from '../../services/favoritos-store'
import { MascotasApi } from '../../services/mascotas-api';
import { mensajeDeError } from '../../shared/mensaje-error';

@Component({
  imports: [TarjetaMascota],
  selector: 'app-listado-mascotas',
  styleUrl: './listado-mascotas.css',
  templateUrl: './listado-mascotas.html',
})

export class ListadoMascotas {
  mascotas = signal<Mascota[]>([]);

  cargando = signal(true);
  error = signal('');

  private readonly favorito = inject(FavoritosStore);
  private readonly mascotasApi = inject(MascotasApi);

  soloDisponibles = signal(false);
  busqueda = signal('');

  mascotasFiltrados = computed(() => {
    const texto = this.busqueda().trim().toLowerCase();

    return this.mascotas().filter(
      (mascota) =>
        mascota.nombre.toLowerCase().includes(texto) &&
        (!this.soloDisponibles() || !mascota.adoptada),
    );
  });

  constructor() {
    this.mascotasApi.listar().subscribe({
      next: (mascotas) => {
        this.mascotas.set(mascotas);
        this.cargando.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.error.set(mensajeDeError(error));
        this.cargando.set(false);
      },
    });
  }

  agregarAFavorito(mascota: Mascota): void {
    this.favorito.alternar(mascota.id);
  }

}
