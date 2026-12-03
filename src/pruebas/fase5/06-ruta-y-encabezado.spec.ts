import { Component, Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Route, provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { routes } from '../../app/app.routes';
import { Encabezado } from '../../app/components/encabezado/encabezado';
import { MisSolicitudes } from '../../app/pages/mis-solicitudes/mis-solicitudes';
import { renderizar, texto, uno } from '../utilidades';

@Component({ template: '' })
class Vacia {}

async function componenteDe(r: Route | undefined): Promise<unknown> {
  if (!r) return undefined;
  if (r.component) return r.component;
  if (!r.loadComponent) return undefined;
  const cargado = (await r.loadComponent()) as Type<unknown> | { default: Type<unknown> };
  return 'default' in cargado ? cargado.default : cargado;
}

describe('5.6 · Ruta y enlace de Mis solicitudes', () => {
  it("la ruta 'mis-solicitudes' muestra MisSolicitudes", async () => {
    const ruta = routes.find((r) => r.path === 'mis-solicitudes');
    expect(ruta, "Falta la ruta 'mis-solicitudes' (sin barra inicial)").toBeDefined();
    expect(await componenteDe(ruta), "La ruta 'mis-solicitudes' debería mostrar MisSolicitudes").toBe(MisSolicitudes);
  });

  it("la ruta '**' sigue de última", () => {
    expect(routes[routes.length - 1]?.path, "La última ruta debería seguir siendo '**'").toBe('**');
  });

  it('el encabezado tiene el enlace "Mis solicitudes" a /mis-solicitudes', async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: 'mis-solicitudes', component: Vacia }]), provideHttpClient(), provideHttpClientTesting()],
    });
    const fixture = await renderizar(Encabezado);
    const enlace = uno(fixture, 'a[href="/mis-solicitudes"]');
    expect(enlace, 'El encabezado debería tener un enlace con routerLink="/mis-solicitudes"').not.toBeNull();
    expect(texto(enlace), 'El enlace debería decir "Mis solicitudes"').toContain('Mis solicitudes');
  });
});
