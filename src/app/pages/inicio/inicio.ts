import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Mascota } from '../../models/mascota';
import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';
import { FavoritosStore } from '../../services/favoritos-store';
import { MascotasApi } from '../../services/mascotas-api';

@Component({
  imports: [RouterLink, TarjetaMascota],
  selector: 'app-inicio',
  styleUrl: './inicio.css',
  templateUrl: './inicio.html',
})
export class Inicio {
  protected readonly favorito = inject(FavoritosStore);
  private readonly api = inject(MascotasApi);

  destacados = signal<Mascota[]>([]);

  constructor() {
    this.api.listar().subscribe((mascotas) =>
      this.destacados.set(mascotas.filter((mascota) => mascota.adoptada === false).slice(0, 3)),
    );
  }
}