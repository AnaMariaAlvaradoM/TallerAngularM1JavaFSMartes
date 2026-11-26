import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { NoEncontrada } from './pages/no-encontrada/no-encontrada';

export const routes: Routes = [
  {
    path: '',
    component: Inicio,
    title: 'Inicio | Huella Amiga',
  },
  {
    path: 'mascotas',
    loadComponent: () =>
      import('./pages/listado-mascotas/listado-mascotas').then((modulo) => modulo.ListadoMascotas),
    title: 'Mascotas | Huella Amiga',
  },
  {
    path: 'mascotas/:id',
    loadComponent: () =>
      import('./pages/detalle-mascota/detalle-mascota').then((modulo) => modulo.DetalleMascota),
    title: 'Detalle | Huella Amiga',
  },
  {
    path: 'mi-lista',
    loadComponent: () => import('./pages/mi-lista/mi-lista').then((modulo) => modulo.MiLista),
    title: 'Mi lista | Huella Amiga',
  },
  {
    path: '**',
    component: NoEncontrada,
    title: 'Página no encontrada | Huella Amiga',
  },
];
