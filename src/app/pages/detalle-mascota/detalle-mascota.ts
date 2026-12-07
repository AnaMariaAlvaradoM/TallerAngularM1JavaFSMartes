import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MASCOTAS } from '../../data/mascotas.mock';
import { Mascota } from '../../models/mascota';
import { Etiqueta } from '../../shared/etiqueta/etiqueta';

@Component({
  selector: 'app-detalle-mascota',
  imports: [RouterLink, Etiqueta],
  templateUrl: './detalle-mascota.html',
})
export class DetalleMascota {
  // Llega desde la URL como texto (withComponentInputBinding).
  readonly id = input.required<string>();

  readonly mascota = computed<Mascota | undefined>(() =>
    MASCOTAS.find((m) => m.id === Number(this.id())),
  );
}
