import { Service, computed, signal } from '@angular/core';

@Service()
export class FavoritosStore {
    private readonly idsPrivados = signal<number[]>([]);

    readonly ids = this.idsPrivados.asReadonly();
    readonly total = computed(() => this.idsPrivados().length);

    alternar(id: number): void {
        this.idsPrivados.update((actuales) =>
            actuales.includes(id)
                ? actuales.filter((item) => item !== id)
                : [...actuales, id],
        );
    }

    esFavorita(id: number): boolean {
        return this.idsPrivados().includes(id);
    }
}