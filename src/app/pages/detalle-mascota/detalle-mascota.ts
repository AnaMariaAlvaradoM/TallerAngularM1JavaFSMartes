import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Mascota } from '../../models/mascota';
import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';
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
  protected readonly favoritos = inject(FavoritosStore);
  private readonly api = inject(MascotasApi);

  id = input.required<string>();

  mascotaActual = signal<Mascota | undefined>(undefined);
  cargando = signal(true);
  error = signal('');

  nombreCompleto = signal('');
  correo = signal('');
  motivo = signal('');
  enviando = signal(false);
  solicitudExitosa = signal(false);
  errorSolicitud = signal('');
  formularioCompleto = computed(() =>
    this.nombreCompleto().trim() !== '' && this.correo().trim() !== '' && this.motivo().trim() !== '',
  );

  enviarSolicitud(): void {
    const mascota = this.mascotaActual();
    if (!mascota || mascota.adoptada || !this.formularioCompleto() || this.enviando()) return;
    this.enviando.set(true);
    this.errorSolicitud.set('');
    this.solicitudExitosa.set(false);
    this.api.enviarSolicitud({
      mascotaId: mascota.id,
      nombreCompleto: this.nombreCompleto().trim(),
      correo: this.correo().trim(),
      motivo: this.motivo().trim(),
    }).subscribe({
      next: () => {
        this.solicitudExitosa.set(true);
        this.enviando.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.errorSolicitud.set(mensajeDeError(error));
        this.enviando.set(false);
      },
    });
  }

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
