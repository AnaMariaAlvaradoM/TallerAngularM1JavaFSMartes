import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MASCOTAS } from '../../data/mascotas.mock';
import { Etiqueta } from '../../shared/etiqueta/etiqueta';

@Component({
  selector: 'app-detalle-mascota',
  imports: [RouterLink, Etiqueta],
  templateUrl: './detalle-mascota.html',
  styleUrl: './detalle-mascota.css',
})
export class DetalleMascota {
  readonly id = input.required<string>();
  readonly mascota = computed(() => MASCOTAS.find((m) => m.id === Number(this.id())));
}