import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Mascota } from '../../models/mascota';
import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';
import { FavoritosStore } from '../../services/favoritos-store';
import { MascotasApi } from '../../services/mascotas-api';
import { mensajeDeError } from '../../shared/mensaje-error';

@Component({
  selector: 'app-listado-mascotas',
  imports: [TarjetaMascota],
  templateUrl: './listado-mascotas.html',
})
export class ListadoMascotas {
  private readonly api = inject(MascotasApi);
  protected readonly favoritos = inject(FavoritosStore);

  private readonly mascotas = signal<Mascota[]>([]);
  protected readonly cargando = signal(true);
  protected readonly error = signal<string | null>(null);

  // Estado local: solo le importa al listado.
  protected readonly busqueda = signal('');
  protected readonly soloDisponibles = signal(false);

  protected readonly filtradas = computed(() => {
    const texto = this.busqueda().trim().toLowerCase();
    return this.mascotas().filter(
      (m) =>
        m.nombre.toLowerCase().includes(texto) && (!this.soloDisponibles() || !m.adoptada),
    );
  });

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
