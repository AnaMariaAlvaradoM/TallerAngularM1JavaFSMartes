import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Mascota } from '../../models/mascota';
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

  onAlternarFavorito(): void {
    this.favoritoAlternado.emit(this.mascota().id);
  }

  edadEnTexto(): string {
    const edadMeses = this.mascota().edadMeses;

    if (edadMeses === 1) {
      return '1 mes';
    }

    if (edadMeses >= 2 && edadMeses <= 11) {
      return `${edadMeses} meses`;
    }

    if (edadMeses >= 12 && edadMeses <= 23) {
      return '1 año';
    }

    const años = Math.floor(edadMeses / 12);
    return `${años} años`;
  }

  imagenMascota(): string {
    const esPerro = this.mascota().especie.toLowerCase() === 'perro';
    const fotosPerro = [
      'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=900&q=85',
    ];
    const fotosGato = [
      'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=85',
    ];
    const fotos = esPerro ? fotosPerro : fotosGato;
    return fotos[(this.mascota().id - 1) % fotos.length];
  }
}