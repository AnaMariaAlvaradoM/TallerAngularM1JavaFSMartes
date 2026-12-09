import { Component, input, output } from '@angular/core';
import { Mascota } from '../../models/mascota';
import { RouterLink } from '@angular/router';
import { Etiqueta } from '../../shared/etiqueta/etiqueta';

@Component({
  selector: 'app-tarjeta-mascota',
  imports: [Etiqueta, RouterLink],
  templateUrl: './tarjeta-mascota.html',
})
export class TarjetaMascota {
  readonly mascota = input.required<Mascota>();
  readonly esFavorita = input(false);
  readonly favoritoAlternado = output<number>();

  alternarFavorito(): void {
    this.favoritoAlternado.emit(this.mascota().id);
  }

  edadTexto(): string {
    const meses = this.mascota().edadMeses;
    if (meses < 12) {
      return meses === 1 ? '1 mes' : `${meses} meses`;
    }
    const anios = Math.floor(meses / 12);
    return anios === 1 ? '1 año' : `${anios} años`;
  }
}
