import { Component, signal, inject, input } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';
import { Mascota } from '../../models/mascota';
import { FavoritosStore } from '../../services/favoritos-store';
import { MascotasApi } from '../../services/mascotas-api';
import { mensajeDeError } from '../../shared/mensaje-error';

@Component({
  imports: [RouterLink, TarjetaMascota],
  selector: 'app-detalle-mascota',
  styleUrl: './detalle-mascota.css',
  templateUrl: './detalle-mascota.html',
})
export class DetalleMascota {
  protected readonly favorito = inject(FavoritosStore);
  private readonly api = inject(MascotasApi);

  id = input.required<string>();

  mascotaActual = signal<Mascota | undefined>(undefined);
  cargando = signal(true);
  error = signal('');

  ngOnInit(): void {
    this.api.obtener(Number(this.id())).subscribe({
      next: (mascota) => {
        this.mascotaActual.set(mascota);
        this.cargando.set(false);
      },
      error: (error: HttpErrorResponse) => {
        if (error.status !== 404) {
          this.error.set(mensajeDeError(error));
        }
        this.cargando.set(false);
      },
    });
  }
}
