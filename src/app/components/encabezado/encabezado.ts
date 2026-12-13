import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FavoritosStore } from '../../services/favoritos-store';
import { AuthService } from '../../services/auth-service';

@Component({
    imports: [RouterLink, RouterLinkActive],
    selector: 'app-encabezado',
    styleUrl: './encabezado.css',
    templateUrl: './encabezado.html',
})

export class Encabezado {
    nombreApp = 'Huella Amiga';
    eslogan = 'Encuentra a tu próximo amigo';
    protected readonly favorito = inject(FavoritosStore);
    protected readonly auth = inject(AuthService);
    protected readonly primerNombre = computed(() => this.auth.usuario()?.nombre.split(' ')[0] ?? '');
}