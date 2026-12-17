import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Mascota } from '../../models/mascota';
import { MascotasApi } from '../../services/mascotas-api';
import { Etiqueta } from '../../shared/etiqueta/etiqueta';
import { mensajeDeError } from '../../shared/mensaje-error';

@Component({
  selector: 'app-detalle-mascota',
  imports: [RouterLink, Etiqueta],
  templateUrl: './detalle-mascota.html',
  styleUrl: './detalle-mascota.css',
})
export class DetalleMascota implements OnInit {
  private readonly api = inject(MascotasApi);

  readonly id = input.required<string>();
  readonly mascota = signal<Mascota | null>(null);
  readonly cargando = signal(true);
  readonly noEncontrada = signal(false);
  readonly error = signal<string | null>(null);

  readonly nombreCompleto = signal('');
  readonly correo = signal('');
  readonly motivo = signal('');
  readonly enviando = signal(false);
  readonly solicitudExitosa = signal(false);
  readonly errorSolicitud = signal<string | null>(null);

  readonly formularioValido = computed(
    () =>
      this.nombreCompleto().trim().length > 0 &&
      this.correo().trim().length > 0 &&
      this.motivo().trim().length > 0,
  );

  ngOnInit(): void {
    const idNumerico = Number(this.id());
    this.api.obtener(idNumerico).subscribe({
      next: (dato) => {
        this.mascota.set(dato);
        this.cargando.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.cargando.set(false);
        if (err.status === 404) {
          this.noEncontrada.set(true);
        } else {
          this.error.set(mensajeDeError(err));
        }
      },
    });
  }

  actualizarCampo(destino: 'nombre' | 'correo' | 'motivo', evento: Event): void {
    const valor = (evento.target as HTMLInputElement | HTMLTextAreaElement).value;
    if (destino === 'nombre') {
      this.nombreCompleto.set(valor);
    } else if (destino === 'correo') {
      this.correo.set(valor);
    } else {
      this.motivo.set(valor);
    }
  }

  enviarSolicitud(evento: Event): void {
    evento.preventDefault();
    const actual = this.mascota();
    if (!actual || !this.formularioValido() || this.enviando()) {
      return;
    }

    this.enviando.set(true);
    this.errorSolicitud.set(null);

    this.api
      .enviarSolicitud({
        mascotaId: actual.id,
        nombreCompleto: this.nombreCompleto().trim(),
        correo: this.correo().trim(),
        motivo: this.motivo().trim(),
      })
      .subscribe({
        next: () => {
          this.enviando.set(false);
          this.solicitudExitosa.set(true);
          this.nombreCompleto.set('');
          this.correo.set('');
          this.motivo.set('');
        },
        error: (err: HttpErrorResponse) => {
          this.enviando.set(false);
          this.errorSolicitud.set(mensajeDeError(err));
        },
      });
  }
}