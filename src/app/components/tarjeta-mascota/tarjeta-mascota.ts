import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Mascota } from '../../models/mascota';
import { Etiqueta } from '../../shared/etiqueta/etiqueta';

@Component({
  selector: 'app-tarjeta-mascota',
  imports: [Etiqueta, RouterLink],
  templateUrl: './tarjeta-mascota.html',
  styleUrl: './tarjeta-mascota.css',
})
export class TarjetaMascota {
  readonly mascota = input.required<Mascota>();
  readonly esFavorita = input(false);
  readonly favoritoAlternado = output<number>();

  edadFormateada(): string {
    const meses = this.mascota().edadMeses;
    if (meses === 1) {
      return '1 mes';
    }
    if (meses < 12) {
      return `${meses} meses`;
    }
    const anios = Math.floor(meses / 12);
    return anios === 1 ? '1 año' : `${anios} años`;
  }
}