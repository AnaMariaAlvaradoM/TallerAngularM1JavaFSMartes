import { Component } from '@angular/core';
import { MASCOTAS } from '../../data/mascotas.mock';
import { Mascota } from '../../models/mascota';
import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';

@Component({
  selector: 'app-listado-mascotas',
  imports: [TarjetaMascota],
  templateUrl: './listado-mascotas.html',
})
export class ListadoMascotas {
  readonly mascotas: Mascota[] = MASCOTAS;
}
