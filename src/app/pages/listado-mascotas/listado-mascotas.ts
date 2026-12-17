import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';
import { Mascota } from '../../models/mascota';
import { FavoritosStore } from '../../services/favoritos-store';
import { MascotasApi } from '../../services/mascotas-api';
import { mensajeDeError } from '../../shared/mensaje-error';

@Component({
  selector: 'app-listado-mascotas',
  imports: [TarjetaMascota],
  templateUrl: './listado-mascotas.html',
  styleUrl: './listado-mascotas.css',
})
export class ListadoMascotas implements OnInit {
  private readonly api = inject(MascotasApi);
  private readonly favoritos = inject(FavoritosStore);

  private readonly mascotas = signal<Mascota[]>([]);
  readonly cargando = signal(true);
  readonly error = signal<string | null>(null);

  readonly busqueda = signal('');
  readonly soloDisponibles = signal(false);

  readonly mascotasFiltradas = computed(() => {
    const texto = this.busqueda().trim().toLowerCase();
    const disponibles = this.soloDisponibles();

    return this.mascotas().filter((m) => {
      const coincideNombre = m.nombre.toLowerCase().includes(texto);
      const coincideDisponibilidad = !disponibles || !m.adoptada;
      return coincideNombre && coincideDisponibilidad;
    });
  });

  ngOnInit(): void {
    this.api.listar().subscribe({
      next: (datos) => {
        this.mascotas.set(datos);
        this.cargando.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.error.set(mensajeDeError(err));
        this.cargando.set(false);
      },
    });
  }

  actualizarBusqueda(evento: Event): void {
    const valor = (evento.target as HTMLInputElement).value;
    this.busqueda.set(valor);
  }

  actualizarSoloDisponibles(evento: Event): void {
    const marcado = (evento.target as HTMLInputElement).checked;
    this.soloDisponibles.set(marcado);
  }

  esFavorita(id: number): boolean {
    return this.favoritos.esFavorita(id);
  }

  alternarFavorita(id: number): void {
    this.favoritos.alternar(id);
  }
}