import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { Mascota } from '../../models/mascota';
import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';
import { FavoritosStore } from '../../services/favoritos-store';
import { MascotasApi } from '../../services/mascotas-api';
import { mensajeDeError } from '../../shared/mensaje-error';

@Component({
  imports: [TarjetaMascota],
  selector: 'app-listado-mascotas',
  styleUrl: './listado-mascotas.css',
  templateUrl: './listado-mascotas.html',
})
export class ListadoMascotas {
  protected readonly favoritos = inject(FavoritosStore);
  private readonly api = inject(MascotasApi);

  mascotas = signal<Mascota[]>([]);
  cargando = signal(true);
  error = signal('');


  busqueda = signal('');
  soloDisponibles = signal(false);

  mascotasFiltradas = computed(() => {
    const texto = this.busqueda().trim().toLowerCase();
    const disponibles = this.soloDisponibles();
    return this.mascotas().filter(
      (mascota) =>
        mascota.nombre.toLowerCase().includes(texto) &&
        (!disponibles || !mascota.adoptada),
    );
  });

  constructor() {
    this.api.listar().subscribe({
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

  alternarFavorito(id: number): void {
    this.favoritos.alternar(id);
  }
}
