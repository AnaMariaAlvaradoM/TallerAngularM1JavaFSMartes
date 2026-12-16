import { Component } from '@angular/core';
import { MASCOTAS } from '../../data/mascotas.mock';
import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';

@Component({
  selector: 'app-listado-mascotas',
  imports: [TarjetaMascota],
  templateUrl: './listado-mascotas.html',
  styleUrl: './listado-mascotas.css',
})
export class ListadoMascotas {
  readonly mascotas = MASCOTAS;
}
