import { Component, Type } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Route, provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { routes } from '../../app/app.routes';
import { Encabezado } from '../../app/components/encabezado/encabezado';
import { Login } from '../../app/pages/login/login';
import { renderizar, texto, uno } from '../utilidades';

@Component({ template: '' })
class Vacia {}

const VALENTINA = { id: 1, nombre: 'Valentina Cruz', correo: 'valentina@huellaamiga.co' };

async function componenteDe(r: Route | undefined): Promise<unknown> {
  if (!r) return undefined;
  if (r.component) return r.component;
  if (!r.loadComponent) return undefined;
  const cargado = (await r.loadComponent()) as Type<unknown> | { default: Type<unknown> };
  return 'default' in cargado ? cargado.default : cargado;
}

function configurarEncabezado(): void {
  TestBed.configureTestingModule({
    providers: [
      provideRouter([{ path: 'login', component: Vacia }, { path: 'mis-solicitudes', component: Vacia }]),
      provideHttpClient(),
      provideHttpClientTesting(),
    ],
  });
}

async function refrescar(fixture: ComponentFixture<unknown>): Promise<void> {
  fixture.detectChanges();
  await new Promise((resolver) => setTimeout(resolver, 0));
  fixture.detectChanges();
}

describe('6.5 · Ruta de login y encabezado con sesión', () => {
  beforeEach(() => localStorage.clear());

  it("la ruta 'login' muestra Login y '**' sigue de última", async () => {
    const ruta = routes.find((r) => r.path === 'login');
    expect(ruta, "Falta la ruta 'login' (sin barra inicial)").toBeDefined();
    expect(await componenteDe(ruta), "La ruta 'login' debería mostrar Login").toBe(Login);
    expect(routes[routes.length - 1]?.path, "La última ruta debería seguir siendo '**'").toBe('**');
  });

  it('sin sesión, el encabezado muestra el enlace "Ingresar" a /login y no saluda', async () => {
    configurarEncabezado();
    const fixture = await renderizar(Encabezado);
    const enlace = uno(fixture, 'a[href="/login"]');
    expect(enlace, 'Sin sesión, el encabezado debería tener un enlace con routerLink="/login"').not.toBeNull();
    expect(texto(enlace), 'El enlace debería decir "Ingresar"').toBe('Ingresar');
    expect(uno(fixture, '[data-testid="saludo"]'), 'Sin sesión no debería verse data-testid="saludo"').toBeNull();
    expect(uno(fixture, 'a[href="/mis-solicitudes"]'), 'El enlace "Mis solicitudes" de la Fase 5 debería seguir ahí').not.toBeNull();
  });

  it('con sesión, saluda con el primer nombre ("Hola, Valentina") y muestra Salir en lugar de Ingresar', async () => {
    localStorage.setItem('huella_token', 'aaa.bbb.ccc');
    configurarEncabezado();
    const fixture = await renderizar(Encabezado, {}, [{ metodo: 'GET', url: '/api/auth/yo', cuerpo: VALENTINA }]);
    expect(texto(uno(fixture, '[data-testid="saludo"]')), 'Con sesión debería verse data-testid="saludo" con "Hola, Valentina" (solo el primer nombre)').toBe('Hola, Valentina');
    expect(texto(uno(fixture, '[data-testid="salir"]')), 'Con sesión debería verse un botón data-testid="salir" que diga "Salir"').toBe('Salir');
    expect(uno(fixture, 'a[href="/login"]'), 'Con sesión ya no debería verse el enlace Ingresar').toBeNull();
  });

  it('Salir cierra la sesión: borra huella_token y vuelve a mostrar Ingresar', async () => {
    localStorage.setItem('huella_token', 'aaa.bbb.ccc');
    configurarEncabezado();
    const fixture = await renderizar(Encabezado, {}, [{ metodo: 'GET', url: '/api/auth/yo', cuerpo: VALENTINA }]);
    const salir = uno(fixture, '[data-testid="salir"]') as HTMLButtonElement | null;
    expect(salir, 'Falta el botón data-testid="salir"').not.toBeNull();
    salir!.click();
    await refrescar(fixture);
    expect(localStorage.getItem('huella_token'), 'Al tocar Salir, huella_token debería desaparecer de localStorage (usa AuthService.salir)').toBeNull();
    expect(uno(fixture, '[data-testid="saludo"]'), 'Después de Salir ya no debería verse el saludo').toBeNull();
    expect(uno(fixture, 'a[href="/login"]'), 'Después de Salir debería volver el enlace Ingresar').not.toBeNull();
  });
});
