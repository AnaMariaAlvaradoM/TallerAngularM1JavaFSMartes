import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';
import { Mascota } from '../../models/mascota';
import { FavoritosStore } from '../../services/favoritos-store';
import { MascotasApi } from '../../services/mascotas-api';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink, TarjetaMascota],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio implements OnInit {
  private readonly api = inject(MascotasApi);
  private readonly favoritos = inject(FavoritosStore);

  private readonly mascotas = signal<Mascota[]>([]);
  readonly mascotasDisponibles = computed(() =>
    this.mascotas()
      .filter((m) => !m.adoptada)
      .slice(0, 3),
  );

  ngOnInit(): void {
    this.api.listar().subscribe({
      next: (datos) => this.mascotas.set(datos),
    });
  }

  esFavorita(id: number): boolean {
    return this.favoritos.esFavorita(id);
  }

  alternarFavorita(id: number): void {
    this.favoritos.alternar(id);
  }
}