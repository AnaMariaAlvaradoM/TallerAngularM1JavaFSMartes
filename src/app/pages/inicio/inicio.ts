import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MASCOTAS } from '../../data/mascotas.mock';
import { Mascota } from '../../models/mascota';
import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink, TarjetaMascota],
  templateUrl: './inicio.html',
})
export class Inicio {
  readonly destacadas: Mascota[] = MASCOTAS.filter((m) => !m.adoptada).slice(0, 3);
}
