import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';
import { FavoritosStore } from '../../services/favoritos-store';
import { Mascota } from '../../models/mascota';
import { MascotasApi } from '../../services/mascotas-api';

@Component({
  imports: [RouterLink, TarjetaMascota],
  selector: 'app-inicio',
  styleUrl: './inicio.css',
  templateUrl: './inicio.html',
})
export class Inicio {
  protected readonly favoritos = inject(FavoritosStore);
  private readonly api = inject(MascotasApi);

  disponibles = signal<Mascota[]>([]);

  constructor() {
    this.api.listar().subscribe((mascotas) =>
      this.disponibles.set(mascotas.filter((mascota) => !mascota.adoptada).slice(0, 3)),
    );
  }
}
