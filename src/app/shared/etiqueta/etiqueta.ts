import { Component, input } from '@angular/core';

@Component({
  selector: 'app-etiqueta',
  imports: [],
  templateUrl: './etiqueta.html',
  styleUrl: './etiqueta.css',
})
export class Etiqueta {
  readonly texto = input.required<string>();
  readonly tono = input<'neutro' | 'exito' | 'alerta'>('neutro');
}
