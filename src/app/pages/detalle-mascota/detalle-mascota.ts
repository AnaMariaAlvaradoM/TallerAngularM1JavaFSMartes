import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, OnInit, computed, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { Mascota } from '../../models/mascota';
import { MascotasApi } from '../../services/mascotas-api';
import { Etiqueta } from '../../shared/etiqueta/etiqueta';
import { mensajeDeError } from '../../shared/mensaje-error';

@Component({
  selector: 'app-detalle-mascota',
  imports: [RouterLink, Etiqueta],
  templateUrl: './detalle-mascota.html',
})
export class DetalleMascota implements OnInit {
  private readonly api = inject(MascotasApi);
  private readonly destroyRef = inject(DestroyRef);

  // Llega desde la URL como texto (withComponentInputBinding).
  readonly id = input.required<string>();

  protected readonly mascota = signal<Mascota | null>(null);
  protected readonly cargando = signal(true);
  protected readonly error = signal<string | null>(null);

  // Formulario de solicitud
  protected readonly nombreCompleto = signal('');
  protected readonly correo = signal('');
  protected readonly motivo = signal('');
  protected readonly enviando = signal(false);
  protected readonly solicitudEnviada = signal(false);
  protected readonly errorSolicitud = signal<string | null>(null);

  protected readonly formularioCompleto = computed(
    () =>
      this.nombreCompleto().trim() !== '' &&
      this.correo().trim() !== '' &&
      this.motivo().trim() !== '',
  );

  ngOnInit(): void {
    this.api
      .obtener(Number(this.id()))
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (mascota) => {
          this.mascota.set(mascota);
          this.cargando.set(false);
        },
        error: (error: HttpErrorResponse) => {
          // Un 404 no es un error del servidor: la mascota simplemente no existe.
          if (error.status !== 404) {
            this.error.set(mensajeDeError(error));
          }
          this.cargando.set(false);
        },
      });
  }

  enviarSolicitud(mascotaId: number): void {
    if (!this.formularioCompleto() || this.enviando()) {
      return;
    }
    this.enviando.set(true);
    this.errorSolicitud.set(null);
    this.api
      .enviarSolicitud({
        mascotaId,
        nombreCompleto: this.nombreCompleto().trim(),
        correo: this.correo().trim(),
        motivo: this.motivo().trim(),
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.solicitudEnviada.set(true);
          this.enviando.set(false);
        },
        error: (error: HttpErrorResponse) => {
          this.errorSolicitud.set(mensajeDeError(error));
          this.enviando.set(false);
        },
      });
  }
}
