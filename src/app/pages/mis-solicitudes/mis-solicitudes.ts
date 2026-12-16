import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { SolicitudRegistrada } from '../../models/solicitud-registrada';
import { SolicitudesApi } from '../../services/solicitudes-api';
import { mensajeDeError } from '../../shared/mensaje-error';

@Component({
  selector: 'app-mis-solicitudes',
  styleUrl: './mis-solicitudes.css',
  templateUrl: './mis-solicitudes.html',
})
export class MisSolicitudes {
  private readonly api = inject(SolicitudesApi);

  readonly solicitudes = signal<SolicitudRegistrada[]>([]);
  readonly cargando = signal(true);
  readonly error = signal('');

  constructor() {
    this.api.listar().subscribe({
      next: (solicitudes) => {
        this.solicitudes.set(solicitudes);
        this.cargando.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.error.set(mensajeDeError(error));
        this.cargando.set(false);
      },
    });
  }

  retirar(codigo: string): void {
    this.error.set('');
    this.api.retirar(codigo).subscribe({
      next: () => {
        this.solicitudes.update((lista) => lista.filter((solicitud) => solicitud.codigo !== codigo));
      },
      error: (error: HttpErrorResponse) => {
        const mensaje = error.error?.mensaje;
        this.error.set(
          typeof mensaje === 'string' && mensaje.trim().length > 0
            ? mensaje
            : mensajeDeError(error),
        );
      },
    });
  }
}
