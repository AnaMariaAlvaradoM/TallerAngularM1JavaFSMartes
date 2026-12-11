import { Service, signal, computed } from '@angular/core';

@Service()
export class FavoritosStore {
  private readonly _ids = signal<number[]>([]);
  readonly ids = this._ids.asReadonly();
  readonly total = computed(() => this.ids().length);

  alternar(id: number): void {
    this._ids.update(ids => ids.includes(id) ? ids.filter(i => i !== id) : [...ids, id]);
  }

  esFavorita(id: number): boolean {
    return this.ids().includes(id);
  }
}