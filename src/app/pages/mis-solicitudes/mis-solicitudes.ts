import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { SolicitudRegistrada } from '../../models/solicitud-registrada';
import { SolicitudesApi } from '../../services/solicitudes-api';
import { mensajeDeError } from '../../shared/mensaje-error';

@Component({
  selector: 'app-mis-solicitudes',
  templateUrl: './mis-solicitudes.html',
})
export class MisSolicitudes {
  private readonly api = inject(SolicitudesApi);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly solicitudes = signal<SolicitudRegistrada[]>([]);
  protected readonly cargando = signal(true);
  protected readonly error = signal<string | null>(null);
  protected readonly retirando = signal<string | null>(null);

  constructor() {
    this.api
      .listar()
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: (solicitudes) => {
          this.solicitudes.set(solicitudes);
          this.cargando.set(false);
        },
        error: (error: HttpErrorResponse) => {
          this.error.set(this.mensajeDelServidor(error));
          this.cargando.set(false);
        },
      });
  }

  retirar(codigo: string): void {
    this.error.set(null);
    this.retirando.set(codigo);
    this.api
      .retirar(codigo)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        // Primero el servidor, después la pantalla: la fila se quita solo cuando la API confirma.
        next: () => {
          this.solicitudes.update((lista) => lista.filter((s) => s.codigo !== codigo));
          this.retirando.set(null);
        },
        error: (error: HttpErrorResponse) => {
          this.error.set(this.mensajeDelServidor(error));
          this.retirando.set(null);
        },
      });
  }

  // Si el servidor mandó { mensaje }, se muestra tal cual; si no, el mensaje general.
  private mensajeDelServidor(error: HttpErrorResponse): string {
    const mensaje: unknown = error.error?.mensaje;
    return typeof mensaje === 'string' && mensaje.trim() !== '' ? mensaje : mensajeDeError(error);
  }
}
