import { Component } from '@angular/core';

@Component({
  selector: 'app-encabezado',
  template: `
    <header class="encabezado">
      <h1 class="encabezado__marca" data-testid="titulo-app">Huella Amiga</h1>
      <p class="encabezado__eslogan">Un hogar cambia una vida</p>
    </header>
  `,
})
export class Encabezado {}
