import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Login } from '../../app/pages/login/login';
import { renderizar, texto, uno } from '../utilidades';

@Component({ template: '' })
class Vacia {}

async function refrescar(fixture: ComponentFixture<unknown>): Promise<void> {
  fixture.detectChanges();
  await new Promise((resolver) => setTimeout(resolver, 0));
  fixture.detectChanges();
}

function escribir(fixture: ComponentFixture<unknown>, testid: string, valor: string): void {
  const campo = uno(fixture, `[data-testid="${testid}"]`) as HTMLInputElement | null;
  expect(campo, `Falta el campo con data-testid="${testid}"`).not.toBeNull();
  campo!.value = valor;
  campo!.dispatchEvent(new Event('input'));
}

async function intentar(correo: string, contrasena: string) {
  const fixture = await renderizar(Login);
  escribir(fixture, 'input-correo', correo);
  escribir(fixture, 'input-contrasena', contrasena);
  await refrescar(fixture);
  const boton = uno(fixture, '[data-testid="ingresar"]') as HTMLButtonElement | null;
  expect(boton, 'Falta el botón con data-testid="ingresar"').not.toBeNull();
  boton!.click();
  await refrescar(fixture);
  const login = TestBed.inject(HttpTestingController).match((p) => p.method === 'POST' && p.url.endsWith('/api/auth/login'));
  return { fixture, login };
}

describe('6.4 · Página de login', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: 'mascotas', component: Vacia }]), provideHttpClient(), provideHttpClientTesting()],
    });
  });

  it('tiene los campos Correo y Contraseña (tipo password) y el botón Ingresar', async () => {
    const fixture = await renderizar(Login);
    expect(uno(fixture, '[data-testid="input-correo"]'), 'Falta el campo con data-testid="input-correo"').not.toBeNull();
    const clave = uno(fixture, '[data-testid="input-contrasena"]') as HTMLInputElement | null;
    expect(clave, 'Falta el campo con data-testid="input-contrasena"').not.toBeNull();
    expect(clave?.type, 'El campo de la contraseña debería ser type="password" para que no se vea lo que se escribe').toBe('password');
    expect(texto(uno(fixture, '[data-testid="ingresar"]')), 'El botón debería decir "Ingresar"').toBe('Ingresar');
  });

  it('al tocar Ingresar envía lo escrito a /api/auth/login (usa AuthService.ingresar)', async () => {
    const { login } = await intentar('valentina@huellaamiga.co', 'Huella2026');
    expect(login.length, 'Al tocar Ingresar debería salir un POST a /api/auth/login').toBe(1);
    expect(login[0]?.request.body, 'El POST debería llevar el correo y la contraseña escritos').toEqual({ correo: 'valentina@huellaamiga.co', contrasena: 'Huella2026' });
  });

  it('con credenciales correctas lleva a /mascotas', async () => {
    const { fixture, login } = await intentar('valentina@huellaamiga.co', 'Huella2026');
    login[0]?.flush({ token: 'aaa.bbb.ccc' });
    await refrescar(fixture);
    TestBed.inject(HttpTestingController)
      .match((p) => p.method === 'GET' && p.url.endsWith('/api/auth/yo'))[0]
      ?.flush({ id: 1, nombre: 'Valentina Cruz', correo: 'valentina@huellaamiga.co' });
    await refrescar(fixture);
    await refrescar(fixture);
    expect(TestBed.inject(Router).url, 'Después de ingresar debería llevarte a /mascotas').toBe('/mascotas');
  });

  it('con credenciales incorrectas muestra el mensaje del servidor y se queda en el login', async () => {
    const { fixture, login } = await intentar('valentina@huellaamiga.co', 'mala');
    login[0]?.flush({ mensaje: 'Correo o contraseña incorrectos.' }, { status: 401, statusText: 'Unauthorized' });
    await refrescar(fixture);
    expect(texto(uno(fixture, '[data-testid="mensaje-error"]')), 'Debería verse data-testid="mensaje-error" con "Correo o contraseña incorrectos."').toBe('Correo o contraseña incorrectos.');
    expect(TestBed.inject(Router).url, 'Si el login falla no debería cambiar de página').not.toBe('/mascotas');
  });

  it('si el servidor está apagado, muestra el mensaje de conexión', async () => {
    const { fixture, login } = await intentar('valentina@huellaamiga.co', 'Huella2026');
    login[0]?.error(new ProgressEvent('error'), { status: 0, statusText: 'Unknown Error' });
    await refrescar(fixture);
    expect(texto(uno(fixture, '[data-testid="mensaje-error"]')), 'Sin mensaje del servidor, usa mensajeDeError').toBe('No pudimos conectar con el servidor. Intenta más tarde.');
  });
});
