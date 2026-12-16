import { Component, computed, inject, signal } from '@angular/core';
import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';
import { compatForm } from '@angular/forms/signals/compat';
import { FavoritosStore } from '../../services/favoritos-store';
import { MascotasApi } from '../../services/mascotas-api';
import { Mascota } from '../../models/mascota';
import { HttpErrorResponse } from '@angular/common/http';
import { mensajeDeError } from '../../shared/mensaje-error';

@Component({
  imports: [TarjetaMascota],
  selector: 'app-listado-mascotas',
  styleUrl: './listado-mascotas.css',
  templateUrl: './listado-mascotas.html',
})
export class ListadoMascotas {
  private readonly api = inject(MascotasApi);

  busqueda = signal('');
  disponible = signal(false);
  error = signal('');
  mascotas = signal<Mascota[]>([])
  cargando = signal(true);

  protected readonly favoritos = inject(FavoritosStore);

  listaFiltrada = computed(() => {
    const texto = this.busqueda().trim().toLowerCase();
    const soloDisponibles = this.disponible();

    return this.mascotas().filter(
      (mascota) =>
        mascota.nombre.toLowerCase().includes(texto) && (!soloDisponibles || !mascota.adoptada)
    );
  });

  constructor() {
    this.api.listar().subscribe({
      next: (mascotas) => {
        this.mascotas.set(mascotas),
          this.cargando.set(false)
      },
      error: (error: HttpErrorResponse) => {
        this.error.set(mensajeDeError(error));
        this.cargando.set(false);
      }
    });
  }

}
