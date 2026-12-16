import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Router, provideRouter } from '@angular/router';
import { authInterceptor } from '../../app/interceptors/auth-interceptor';
import { erroresInterceptor } from '../../app/interceptors/errores-interceptor';
import { AuthService } from '../../app/services/auth-service';

@Component({ template: '' })
class Vacia {}

const VALENTINA = { id: 1, nombre: 'Valentina Cruz', correo: 'valentina@huellaamiga.co' };

function esperar(): Promise<void> {
  return new Promise((resolver) => setTimeout(resolver, 0));
}

function preparar(): void {
  TestBed.configureTestingModule({
    providers: [
      provideRouter([
        { path: 'login', component: Vacia },
        { path: 'mis-solicitudes', component: Vacia },
      ]),
      provideHttpClient(withInterceptors([authInterceptor, erroresInterceptor])),
      provideHttpClientTesting(),
    ],
  });
}

async function conSesionEn(url: string): Promise<AuthService> {
  localStorage.setItem('huella_token', 'aaa.bbb.ccc');
  preparar();
  const auth = TestBed.inject(AuthService);
  await esperar();
  TestBed.inject(HttpTestingController).match((p) => p.url.endsWith('/api/auth/yo')).forEach((p) => p.flush(VALENTINA));
  await TestBed.inject(Router).navigateByUrl(url);
  await esperar();
  return auth;
}

describe('7.4 · erroresInterceptor', () => {
  beforeEach(() => localStorage.clear());

  it('con los dos interceptores registrados, AuthService recupera la sesión al crearse (sin ciclo NG0200)', async () => {
    const auth = await conSesionEn('/mis-solicitudes');
    expect(auth.usuario(), 'AuthService no recuperó la sesión. Si tu erroresInterceptor hace inject(AuthService) al comenzar, se forma un ciclo (NG0200): pide inject(Injector) y usa injector.get(AuthService) dentro del catchError').toEqual(VALENTINA);
    expect(localStorage.getItem('huella_token'), 'El token no debería borrarse al arrancar').toBe('aaa.bbb.ccc');
  });

  it('un 401 cierra la sesión: borra huella_token y deja usuario() en null', async () => {
    const auth = await conSesionEn('/mis-solicitudes');
    TestBed.inject(HttpClient).get('/api/solicitudes').subscribe({ error: () => undefined });
    TestBed.inject(HttpTestingController).expectOne('/api/solicitudes').flush(null, { status: 401, statusText: 'Unauthorized' });
    await esperar();
    expect(localStorage.getItem('huella_token'), 'Con un 401, el interceptor debería llamar a salir() y borrar huella_token').toBeNull();
    expect(auth.usuario(), 'Con un 401, usuario() debería quedar en null').toBeNull();
  });

  it('un 401 lleva a /login con returnUrl de la página donde estabas', async () => {
    await conSesionEn('/mis-solicitudes');
    TestBed.inject(HttpClient).get('/api/solicitudes').subscribe({ error: () => undefined });
    TestBed.inject(HttpTestingController).expectOne('/api/solicitudes').flush(null, { status: 401, statusText: 'Unauthorized' });
    await esperar();
    await esperar();
    expect(TestBed.inject(Router).url, 'Con un 401 debería ir a /login?returnUrl=%2Fmis-solicitudes').toBe('/login?returnUrl=%2Fmis-solicitudes');
  });

  it('el error sigue llegando a quien se suscribió (no lo "traga")', async () => {
    await conSesionEn('/mis-solicitudes');
    let estado = 0;
    TestBed.inject(HttpClient).get('/api/solicitudes').subscribe({ error: (e) => (estado = e.status) });
    TestBed.inject(HttpTestingController).expectOne('/api/solicitudes').flush(null, { status: 401, statusText: 'Unauthorized' });
    await esperar();
    expect(estado, 'Después de manejar el 401, devuelve el error con throwError(() => error) para que la página también se entere').toBe(401);
  });

  it('un 403 NO cierra la sesión: el error llega con el mensaje del servidor', async () => {
    const auth = await conSesionEn('/mis-solicitudes');
    let mensaje = '';
    TestBed.inject(HttpClient).delete('/api/solicitudes/HUE-1001').subscribe({ error: (e) => (mensaje = e.error?.mensaje) });
    TestBed.inject(HttpTestingController).expectOne('/api/solicitudes/HUE-1001')
      .flush({ mensaje: 'Esa solicitud es de otra persona.' }, { status: 403, statusText: 'Forbidden' });
    await esperar();
    expect(auth.usuario(), 'Un 403 significa "sé quién eres, pero esto no es tuyo": la sesión debe seguir').toEqual(VALENTINA);
    expect(TestBed.inject(Router).url, 'Un 403 no debería mandarte al login').toBe('/mis-solicitudes');
    expect(mensaje, 'El 403 debería llegar con su mensaje a quien se suscribió').toBe('Esa solicitud es de otra persona.');
  });

  it('si ya estás en /login (por ejemplo, contraseña incorrecta), un 401 no vuelve a redirigir', async () => {
    preparar();
    await TestBed.inject(Router).navigateByUrl('/login');
    TestBed.inject(HttpClient).post('/api/auth/login', {}).subscribe({ error: () => undefined });
    TestBed.inject(HttpTestingController).expectOne('/api/auth/login')
      .flush({ mensaje: 'Correo o contraseña incorrectos.' }, { status: 401, statusText: 'Unauthorized' });
    await esperar();
    await esperar();
    expect(TestBed.inject(Router).url, 'En el login, un 401 es "contraseña incorrecta": quédate en /login sin agregar returnUrl').toBe('/login');
  });
});
