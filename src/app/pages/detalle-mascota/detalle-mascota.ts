import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, input, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Mascota } from '../../models/mascota';
import { MascotasApi } from '../../services/mascotas-api';
import { mensajeDeError } from '../../shared/mensaje-error';

@Component({
  imports: [RouterLink],
  selector: 'app-detalle-mascota',
  templateUrl: './detalle-mascota.html',
})
export class DetalleMascota implements OnInit {
  private readonly api = inject(MascotasApi);

  readonly id = input.required<string>();
  readonly mascota = signal<Mascota | null>(null);
  readonly cargando = signal(true);
  readonly error = signal('');
  readonly noEncontrada = signal(false);

  readonly nombreCompleto = signal('');
  readonly correo = signal('');
  readonly motivo = signal('');
  readonly enviandoSolicitud = signal(false);
  readonly solicitudExitosa = signal(false);
  readonly errorSolicitud = signal('');
  readonly formularioValido = computed(
    () =>
      this.nombreCompleto().trim().length > 0 &&
      this.correo().trim().length > 0 &&
      this.motivo().trim().length > 0,
  );

  ngOnInit(): void {
    this.api.obtener(Number(this.id())).subscribe({
      next: (mascota) => {
        this.mascota.set(mascota);
        this.cargando.set(false);
      },
      error: (error: HttpErrorResponse) => {
        if (error.status === 404) {
          this.noEncontrada.set(true);
        } else {
          this.error.set(mensajeDeError(error));
        }
        this.cargando.set(false);
      },
    });
  }

  actualizarNombre(evento: Event): void {
    this.nombreCompleto.set((evento.target as HTMLInputElement).value);
  }

  actualizarCorreo(evento: Event): void {
    this.correo.set((evento.target as HTMLInputElement).value);
  }

  actualizarMotivo(evento: Event): void {
    this.motivo.set((evento.target as HTMLTextAreaElement).value);
  }

  enviarSolicitud(): void {
    const mascota = this.mascota();
    if (!mascota || !this.formularioValido() || this.enviandoSolicitud()) {
      return;
    }

    this.enviandoSolicitud.set(true);
    this.errorSolicitud.set('');
    this.solicitudExitosa.set(false);

    this.api
      .enviarSolicitud({
        mascotaId: mascota.id,
        nombreCompleto: this.nombreCompleto().trim(),
        correo: this.correo().trim(),
        motivo: this.motivo().trim(),
      })
      .subscribe({
        next: () => {
          this.solicitudExitosa.set(true);
          this.enviandoSolicitud.set(false);
        },
        error: (error: HttpErrorResponse) => {
          this.errorSolicitud.set(mensajeDeError(error));
          this.enviandoSolicitud.set(false);
        },
      });
  }
}
