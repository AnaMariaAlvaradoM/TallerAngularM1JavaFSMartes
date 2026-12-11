import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MascotasApi } from '../../services/mascotas-api';
import { Mascota } from '../../models/mascota';
import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';


@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [RouterLink, TarjetaMascota],
  template: `
    <section class="listado">
      <h2 class="listado__titulo">Adopta una mascota</h2>
      <p class="listado__total">Estas mascota(s) buscan hogar</p>

      <div class="listado__grilla">
        @for (mascota of mascotasDisponibles(); track mascota.id) {
          <app-tarjeta-mascota [mascota]="mascota" />
        }
      </div>

      <p>
        <a class="boton" data-testid="ir-a-mascotas" routerLink="/mascotas">Ver todas</a>
      </p>
    </section>
  `,
})
export class Inicio implements OnInit {
  private readonly mascotasApi = inject(MascotasApi);

  // Estado inicial vacío: los datos llegan en ngOnInit
  readonly mascotasDisponibles = signal<Mascota[]>([]);

  ngOnInit(): void {
    this.mascotasApi.listar().subscribe({
      next: (mascotas) => {
        const disponibles = (mascotas ?? [])
          .filter((m) => !m.adoptada) // Si tu interfaz usa 'disponible', cambia por: m.disponible
          .slice(0, 3);

        this.mascotasDisponibles.set(disponibles);
      },
      error: () => {
        this.mascotasDisponibles.set([]);
      },
    });
  }
}