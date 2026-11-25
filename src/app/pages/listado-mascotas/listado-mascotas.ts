import { Component } from '@angular/core';
import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';
import { MASCOTAS } from '../../data/mascotas.mock';

@Component({
  imports: [TarjetaMascota],
  selector: 'app-listado-mascotas',
  templateUrl: './listado-mascotas.html',
})
export class ListadoMascotas {
  readonly mascotas = MASCOTAS;
}
