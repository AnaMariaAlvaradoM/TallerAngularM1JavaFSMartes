import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { Mascota } from '../../models/mascota';
import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';
import { FavoritosStore } from '../../services/favoritos-store';
import { MascotasApi } from '../../services/mascotas-api';
import { mensajeDeError } from '../../shared/mensaje-error';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink, TarjetaMascota],
  templateUrl: './inicio.html',
})
export class Inicio {
  private readonly api = inject(MascotasApi);
  protected readonly favoritos = inject(FavoritosStore);

  private readonly mascotas = signal<Mascota[]>([]);
  protected readonly cargando = signal(true);
  protected readonly error = signal<string | null>(null);

  protected readonly destacadas = computed(() =>
    this.mascotas()
      .filter((m) => !m.adoptada)
      .slice(0, 3),
  );

  constructor() {
    this.api
      .listar()
      .pipe(takeUntilDestroyed())
      .subscribe({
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
}
