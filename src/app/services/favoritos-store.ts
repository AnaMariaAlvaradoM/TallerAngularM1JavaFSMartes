import { Service, computed, signal } from '@angular/core';
import { MascotaId } from '../models/mascota-id';

@Service()
export class FavoritosStore {
  private readonly favoritas = signal<MascotaId[]>([]);
  readonly ids = this.favoritas.asReadonly();
  readonly total = computed(() => this.ids().length);

  alternar(id: number): void {
    this.favoritas.update((ids) => ids.includes(id) ? ids.filter((actual) => actual !== id) : [...ids, id]);
  }

  esFavorita(id: number): boolean {
    return this.ids().includes(id);
  }
}
