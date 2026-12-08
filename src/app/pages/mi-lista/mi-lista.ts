import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FavoritosStore } from '../../services/favoritos-store';
import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';
import { MascotasApi } from '../../services/mascotas-api';
import { mensajeDeError } from '../../shared/mensaje-error';

@Component({
  imports: [RouterLink, TarjetaMascota],
  selector: 'app-mi-lista',
  styleUrl: './mi-lista.css',
  templateUrl: './mi-lista.html',
})
export class MiLista {
  protected readonly favorito = inject(FavoritosStore);
  private readonly api = inject(MascotasApi);

  mascotaId = signal<number | undefined>(undefined);
  nombreCompleto = signal('');
  correo = signal('');
  motivo = signal('');

  enviando = signal(false);
  codigoSolicitud = signal('');
  errorSolicitud = signal('');

  formularioCompleto = computed(
    () => this.nombreCompleto().trim() !== '' && this.correo().trim() !== '',
  );

  enviarSolicitud(): void {
    this.enviando.set(true);
    this.errorSolicitud.set('');
    const favoritas = this.favorito.mascotasFavoritas().map((item) => ({
      mascotaId: item.id,
    }));
    this.api
      .enviarSolicitud({
        mascotaId: this.mascotaId() ?? 0,
        nombreCompleto: this.nombreCompleto().trim(),
        correo: this.correo().trim(),
        motivo: this.motivo().trim(),
      })
      .subscribe({
        next: (confirmacion) => {
          this.codigoSolicitud.set(String(confirmacion.mascotaId));
          this.favorito.vaciar();
          this.enviando.set(false);
        },
        error: (error: HttpErrorResponse) => {
          this.errorSolicitud.set(mensajeDeError(error));
          this.enviando.set(false);
        },
      });
  }
}
