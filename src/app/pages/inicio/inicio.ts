import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';
import { Mascota } from '../../models/mascota';
import { FavoritosStore } from '../../services/favoritos-store';
import { MascotasApi } from '../../services/mascotas-api';
import { mensajeDeError } from '../../shared/mensaje-error';

@Component({
  imports: [RouterLink, TarjetaMascota],
  selector: 'app-inicio',
  templateUrl: './inicio.html',
})
export class Inicio implements OnInit {
  private readonly api = inject(MascotasApi);

  readonly favoritos = inject(FavoritosStore);
  readonly mascotas = signal<Mascota[]>([]);
  readonly cargando = signal(true);
  readonly error = signal('');
  readonly mascotasDestacadas = computed(() =>
    this.mascotas()
      .filter((mascota) => !mascota.adoptada)
      .slice(0, 3),
  );

  ngOnInit(): void {
    this.api.listar().subscribe({
      next: (mascotas) => {
        this.mascotas.set(mascotas);
        this.cargando.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.error.set(mensajeDeError(error));
        this.cargando.set(false);
      },
    });
  }
}
