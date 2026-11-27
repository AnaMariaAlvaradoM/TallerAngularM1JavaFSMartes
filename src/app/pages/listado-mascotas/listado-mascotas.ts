// import { HttpClient } from '@angular/common/http';
// import { Component, inject, OnInit } from '@angular/core';
// import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';
// import { MASCOTAS } from '../../data/mascotas.mock';
// import { Mascota } from '../../models/mascota';

// @Component({
//   selector: 'app-listado-mascotas',
//   standalone: true,
//   imports: [TarjetaMascota],
//   templateUrl: './listado-mascotas.html',
// })
// export class ListadoMascotas implements OnInit {
//   private readonly http = inject(HttpClient);
//   mascotas: Mascota[] = MASCOTAS;

//   ngOnInit(): void {
//     this.http.get<Mascota[]>('/api/mascotas').subscribe({
//       next: (mascotas) => {
//         this.mascotas = mascotas ?? MASCOTAS;
//       },
//       error: () => {
//         this.mascotas = MASCOTAS;
//       },
//     });
//   }
// }

import { Component, computed, inject, signal } from '@angular/core';
import { FavoritosStore } from '../../services/favoritos-store';
import { TarjetaMascota } from '../../components/tarjeta-mascota/tarjeta-mascota';
import { Mascota } from '../../models/mascota';
import { MASCOTAS } from '../../data/mascotas.mock';

@Component({
  selector: 'app-listado-mascotas',
  standalone: true,
  imports: [TarjetaMascota],
  templateUrl: './listado-mascotas.html',
})
export class ListadoMascotas {
  protected readonly favoritosStore = inject(FavoritosStore);

  readonly mascotas = signal<Mascota[]>(MASCOTAS);
  readonly busqueda = signal('');
  readonly soloDisponibles = signal(false);

  readonly mascotasFiltradas = computed(() => {
    const termino = this.busqueda().trim().toLowerCase();
    const filtrarDisponibles = this.soloDisponibles();

    return this.mascotas().filter((mascota) =>
      (!termino || mascota.nombre.toLowerCase().includes(termino)) &&
      (!filtrarDisponibles || !mascota.adoptada)
    );
  });

  readonly totalMascotas = computed(
    () => this.mascotasFiltradas().length
  );
}
