import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-no-encontrada',
  imports: [RouterLink],
  template: `
    <section class="listado" data-testid="pagina-404">
      <h2 class="listado__titulo">404 · Página no encontrada</h2>
      <p class="listado__vacio">La dirección que escribiste no existe.</p>
      <a class="boton" routerLink="/">Ir al inicio</a>
    </section>
  `,
})
export class NoEncontrada {}
