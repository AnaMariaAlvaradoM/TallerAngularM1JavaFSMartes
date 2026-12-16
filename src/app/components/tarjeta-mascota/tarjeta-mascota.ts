import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Mascota } from '../../models/mascota';
import { Etiqueta } from '../../shared/etiqueta/etiqueta';

@Component({
  imports: [Etiqueta, RouterLink],
  selector: 'app-tarjeta-mascota',
  styleUrl: './tarjeta-mascota.css',
  templateUrl: './tarjeta-mascota.html',
})
export class TarjetaMascota {
  mascota = input.required<Mascota>();
  esFavorita = input(false);
  favoritoAlternado = output<number>();
  mostrarDescripcion = false;

  estaAdoptada(): boolean {
    return this.mascota().adoptada;
  }

  edadTexto(): string {
    const meses = this.mascota().edadMeses;
    if (meses === 1) return '1 mes';
    if (meses < 12) return meses + ' meses';
    const anios = Math.floor(meses / 12);
    return anios === 1 ? '1 año' : anios + ' años';
  }

  alternarDescripcion(): void {
    this.mostrarDescripcion = !this.mostrarDescripcion;
  }
}
