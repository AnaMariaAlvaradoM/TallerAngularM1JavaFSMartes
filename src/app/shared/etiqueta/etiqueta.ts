import { Component, input } from '@angular/core';

@Component({
  selector: 'app-etiqueta',
  template: `
    <span
      class="etiqueta"
      [class.etiqueta--neutro]="tono() === 'neutro'"
      [class.etiqueta--exito]="tono() === 'exito'"
      data-testid="etiqueta"
    >
      {{ texto() }}
    </span>
  `,
})
export class Etiqueta {
  readonly texto = input.required<string>();
  readonly tono = input<'neutro' | 'exito'>('neutro');
}
