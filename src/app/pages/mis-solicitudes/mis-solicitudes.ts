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
  readonly mensaje = signal('');
  readonly solicitudes = signal<SolicitudRegistrada[]>([]);

  private readonly fotosPorMascota: Record<number, string> = {
    1: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=85',
    2: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=900&q=85',
    3: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=900&q=85',
    4: 'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=900&q=85',
    5: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=900&q=85',
    6: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=85',
    7: 'https://images.unsplash.com/photo-1558788353-f76d92427f16?auto=format&fit=crop&w=900&q=85',
    8: 'https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?auto=format&fit=crop&w=900&q=85',
  };

  private readonly descripcionesPorMascota: Record<number, string> = {
    1: 'Juguetona y cariñosa; se lleva bien con niños.',
    2: 'Tranquilo, le encanta dormir al sol en la ventana.',
    3: 'Guardián noble; necesita patio y paseos largos.',
    4: 'Curiosa y activa; ideal para un hogar con tiempo para jugar.',
    5: 'Cachorro rescatado en Zipaquirá; aprende rápido.',
    6: 'Gata adulta, serena y muy agradecida.',
    7: 'Ya encontró familia en Chía.',
    8: 'Ya encontró familia en Bogotá.',
  };

  constructor() {
    this.api.listar().subscribe({
      next: (solicitudes) => this.solicitudes.set(solicitudes ?? []),
      error: (error: HttpErrorResponse) => {
        this.mensaje.set(error.error?.mensaje ?? mensajeDeError(error));
      },
    });
  }

  fotoMascota(id: number): string {
    return this.fotosPorMascota[id] ?? 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=900&q=85';
  }

  descripcionMascota(id: number): string {
    return this.descripcionesPorMascota[id] ?? 'Mascota disponible para adopción.';
  }

  retirar(codigo: string): void {
    this.mensaje.set('');

    this.api.retirar(codigo).subscribe({
      next: () => {
        this.solicitudes.update(lista =>
          lista.filter(solicitud => solicitud.codigo !== codigo)
        );
      },
      error: (error: HttpErrorResponse) => {
        const mensajeServidor = error.error?.mensaje;
        this.mensaje.set(mensajeServidor ?? mensajeDeError(error));
      },
    });
  }
}