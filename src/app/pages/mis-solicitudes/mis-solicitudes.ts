import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { SolicitudRegistrada } from '../../models/solicitud-registrada';
import { SolicitudesApi } from '../../services/solicitudes-api';
import { mensajeDeError } from '../../shared/mensaje-error';

@Component({
  selector: 'app-mis-solicitudes',
  templateUrl: './mis-solicitudes.html',
})
export class MisSolicitudes {
  private readonly api = inject(SolicitudesApi);
  solicitudes = signal<SolicitudRegistrada[]>([]);
  cargando = signal(true);
  error = signal('');
  retirando = signal<string[]>([]);

  constructor() {
    this.api.listar().subscribe({
      next: (solicitudes) => {
        this.solicitudes.set(solicitudes);
        this.cargando.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.error.set(this.mensaje(error));
        this.cargando.set(false);
      },
    });
  }

  retirar(codigo: string): void {
    if (this.retirando().includes(codigo)) return;
    this.error.set('');
    this.retirando.update((codigos) => [...codigos, codigo]);
    this.api.retirar(codigo).subscribe({
      next: () => {
        this.solicitudes.update((solicitudes) => solicitudes.filter((solicitud) => solicitud.codigo !== codigo));
        this.retirando.update((codigos) => codigos.filter((actual) => actual !== codigo));
      },
      error: (error: HttpErrorResponse) => {
        this.error.set(this.mensaje(error));
        this.retirando.update((codigos) => codigos.filter((actual) => actual !== codigo));
      },
    });
  }

  private mensaje(error: HttpErrorResponse): string {
    const mensaje = error.error?.mensaje;
    return typeof mensaje === 'string' && mensaje.trim() ? mensaje : mensajeDeError(error);
  }
}
