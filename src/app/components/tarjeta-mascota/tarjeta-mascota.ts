import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Mascota } from '../../models/mascota';
import { Etiqueta } from '../../shared/etiqueta/etiqueta';

@Component({
  imports: [Etiqueta, RouterLink],
  selector: 'app-tarjeta-mascota',
  templateUrl: './tarjeta-mascota.html',
})
export class TarjetaMascota {
  readonly mascota = input.required<Mascota>();
  readonly esFavorita = input(false);
  readonly favoritoAlternado = output<number>();

  formatearEdad(): string {
    const edadMeses = this.mascota().edadMeses;

    if (edadMeses === 1) {
      return '1 mes';
    }

    if (edadMeses < 12) {
      return `${edadMeses} meses`;
    }

    const edadAnios = Math.floor(edadMeses / 12);
    return edadAnios === 1 ? '1 año' : `${edadAnios} años`;
  }

  alternarFavorito(): void {
    this.favoritoAlternado.emit(this.mascota().id);
  }
}
