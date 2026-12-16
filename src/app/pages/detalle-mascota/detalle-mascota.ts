import { Component, computed, inject, input, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Mascota } from '../../models/mascota';
import { MascotasApi } from '../../services/mascotas-api';
import { HttpErrorResponse } from '@angular/common/http';
import { mensajeDeError } from '../../shared/mensaje-error';

@Component({
  imports: [RouterLink],
  selector: 'app-detalle-mascota',
  styleUrl: './detalle-mascota.css',
  templateUrl: './detalle-mascota.html',
})
export class DetalleMascota implements OnInit {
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
  errorEnvio = signal('');

  formularioValido = computed(
    () =>
      this.nombreCompleto().trim().length > 0 &&
      this.correo().trim().length > 0 &&
      this.motivo().trim().length > 0,
  );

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

  enviarSolicitud(): void {
    const mascota = this.mascotaActual();
    if (!mascota || mascota.adoptada || !this.formularioValido() || this.enviando()) return;

    this.enviando.set(true);
    this.errorEnvio.set('');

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
          this.enviando.set(false);
        },
        error: (error: HttpErrorResponse) => {
          this.errorEnvio.set(mensajeDeError(error));
          this.enviando.set(false);
        },
      });
  }
}
