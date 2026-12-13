import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { Login } from './pages/login/login'
import { NoEncontrada } from './pages/no-encontrada/no-encontrada';
import { MisSolicitudes } from './pages/mis-solicitudes/mis-solicitudes';

export const routes: Routes = [
  { path: '', component: Inicio, title: 'Huellas · Inicio' },
  {
    path: 'mascotas',
    loadComponent: () =>
      import('./pages/listado-mascotas/listado-mascotas').then((m) => m.ListadoMascotas),
    title: 'Huellas · Listado',
  },
  {
    path: 'mascotas/:id',
    loadComponent: () =>
      import('./pages/detalle-mascota/detalle-mascota').then((m) => m.DetalleMascota),
    title: 'Huellas · Mascota',
  },
  { path: 'mi-lista', 
    loadComponent: () => 
      import('./pages/mi-lista/mi-lista').then((m) => m.MiLista),
    title: 'Huellas · Mis favoritas',
  },
  { path: 'mis-solicitudes', component: MisSolicitudes },
  { path: 'login', component: Login },
  { path: '', redirectTo: 'mis-solicitudes', pathMatch: 'full' },
  { path: '**', component: NoEncontrada, title: 'Huellas · Página no encontrada' },
];