import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';
import { Mascota } from '../../models/mascota';
import { FavoritosStore } from '../../services/favoritos-store';
import { MascotasApi } from '../../services/mascotas-api';

@Component({
  selector: 'app-mi-lista',
  imports: [TarjetaMascota],
  templateUrl: './mi-lista.html',
  styleUrl: './mi-lista.css',
})
export class MiLista implements OnInit {
  private readonly api = inject(MascotasApi);
  private readonly favoritos = inject(FavoritosStore);

  private readonly mascotas = signal<Mascota[]>([]);

  readonly mascotasFavoritas = computed(() => {
    const ids = this.favoritos.ids();
    return this.mascotas().filter((m) => ids.includes(m.id));
  });

  ngOnInit(): void {
    this.api.listar().subscribe({
      next: (datos) => this.mascotas.set(datos),
    });
  }

  quitarFavorita(id: number): void {
    this.favoritos.alternar(id);
  }
}