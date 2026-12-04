import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FavoritosStore } from '../../services/favoritos-store';
import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';
import { MascotasApi } from '../../services/mascotas-api';
import { Mascota } from '../../models/mascota';

@Component({
  imports: [RouterLink, TarjetaMascota],
  selector: 'app-mi-lista',
  styleUrl: './mi-lista.css',
  templateUrl: './mi-lista.html',
})
export class MiLista {
  protected readonly favoritos = inject(FavoritosStore);
  private readonly api = inject(MascotasApi);
  disponibles = signal<Mascota[]>([]);

  mascotasFavoritas = computed(() =>
    this.disponibles().filter((mascota) => this.favoritos.esFavorita(mascota.id))
  );

  constructor() {
    this.api.listar().subscribe((mascotas) => this.disponibles.set(mascotas));
  }
}
