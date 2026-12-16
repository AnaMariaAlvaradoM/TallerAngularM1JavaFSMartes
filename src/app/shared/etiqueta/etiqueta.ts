import { Component, input } from '@angular/core';

export type TonoEtiqueta = 'neutro' | 'exito' | 'alerta';

@Component({
  selector: 'app-etiqueta',
  template: `<span data-testid="etiqueta" class="etiqueta" [class]="'etiqueta--' + tono()">{{ texto() }}</span>`,
})
export class Etiqueta {
  readonly texto = input.required<string>();
  readonly tono = input<TonoEtiqueta>('neutro');
}
