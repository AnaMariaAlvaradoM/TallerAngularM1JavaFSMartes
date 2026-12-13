import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { SolicitudRegistrada } from '../../models/solicitud-registrada';
import { SolicitudesApi } from '../../services/solicitudes-api';

@Component({
  selector: 'app-mis-solicitudes',
  templateUrl: './mis-solicitudes.html',
})
export class MisSolicitudes {
  private readonly api = inject(SolicitudesApi);
  solicitudes = signal<SolicitudRegistrada[]>([]);
  cargando = signal(true);
  error = signal('');

  constructor() {
    this.api.listar().subscribe({
      next: (lista) => {
        this.solicitudes.set(lista);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No pudimos cargar tus solicitudes. Intenta más tarde.');
        this.cargando.set(false);
      },
    });
  }

  retirar(solicitud: SolicitudRegistrada): void {
    this.error.set('');
    this.api.retirar(solicitud.codigo).subscribe({
      next: () => this.solicitudes.update((lista) => lista.filter((p) => p.codigo !== solicitud.codigo)),
      error: (e: HttpErrorResponse) => this.error.set(e.error?.mensaje ?? 'No pudimos conectar con el servidor. Intenta más tarde.'),
    });
  }
}