import { computed, Service, signal } from '@angular/core';

@Service()
export class FavoritosStore {
  private readonly idsPrivados = signal<number[]>([]);

  readonly ids = this.idsPrivados.asReadonly();
  readonly total = computed(() => this.idsPrivados().length);

  alternar(id: number): void {
    this.idsPrivados.update((ids) =>
      ids.includes(id) ? ids.filter((guardado) => guardado !== id) : [...ids, id],
    );
  }

  esFavorita(id: number): boolean {
    return this.idsPrivados().includes(id);
  }
}
