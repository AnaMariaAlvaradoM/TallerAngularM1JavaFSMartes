import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MASCOTAS } from '../../data/mascotas.mock';

@Component({
  imports: [RouterLink],
  selector: 'app-detalle-mascota',
  templateUrl: './detalle-mascota.html',
})
export class DetalleMascota {
  readonly id = input.required<string>();
  readonly mascota = computed(() => MASCOTAS.find((mascota) => mascota.id === Number(this.id())));
}
