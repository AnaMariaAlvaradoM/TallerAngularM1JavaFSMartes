import { TestBed } from '@angular/core/testing';
import { HttpTestingController } from '@angular/common/http/testing';
import { Usuario } from '../../app/models/usuario';
import { AuthService } from '../../app/services/auth-service';
import { configurar } from '../utilidades';

const VALENTINA: Usuario = { id: 1, nombre: 'Valentina Cruz', correo: 'valentina@huellaamiga.co' };
const TOKEN = 'aaa.bbb.ccc';

function http(): HttpTestingController {
  return TestBed.inject(HttpTestingController);
}

function esperar(): Promise<void> {
  return new Promise((resolver) => setTimeout(resolver, 0));
}

describe('6.3 · AuthService', () => {
  beforeEach(() => {
    localStorage.clear();
    configurar();
  });

  it('se puede inyectar sin agregarlo a providers y empieza sin usuario', () => {
    const auth = TestBed.inject(AuthService);
    expect(auth, 'AuthService debería llevar @Service()').toBeTruthy();
    expect(auth.usuario(), 'Sin token guardado, usuario() debería ser null').toBeNull();
    expect(auth.estaAutenticado(), 'Sin token guardado, estaAutenticado() debería ser false').toBe(false);
  });

  it('ingresar() hace POST a /api/auth/login con { correo, contrasena } y guarda el token en huella_token', async () => {
    TestBed.inject(AuthService).ingresar('valentina@huellaamiga.co', 'Huella2026').subscribe({ error: () => undefined });
    const login = http().match((p) => p.method === 'POST' && p.url.endsWith('/api/auth/login'));
    expect(login.length, 'ingresar() debería hacer un POST a /api/auth/login').toBe(1);
    expect(login[0]?.request.body, 'El cuerpo del POST debería ser { correo, contrasena }').toEqual({ correo: 'valentina@huellaamiga.co', contrasena: 'Huella2026' });
    login[0]?.flush({ token: TOKEN });
    await esperar();
    expect(localStorage.getItem('huella_token'), "Después del login, el token debería quedar en localStorage con la llave 'huella_token'").toBe(TOKEN);
  });

  it('después del login pide /api/auth/yo con Authorization: Bearer <token> y guarda el usuario', async () => {
    const auth = TestBed.inject(AuthService);
    let entregado: Usuario | undefined;
    auth.ingresar('valentina@huellaamiga.co', 'Huella2026').subscribe({ next: (u) => (entregado = u), error: () => undefined });
    http().match((p) => p.method === 'POST' && p.url.endsWith('/api/auth/login'))[0]?.flush({ token: TOKEN });
    await esperar();
    const yo = http().match((p) => p.method === 'GET' && p.url.endsWith('/api/auth/yo'));
    expect(yo.length, 'Después de recibir el token, ingresar() debería pedir GET /api/auth/yo').toBe(1);
    expect(yo[0]?.request.headers.get('Authorization'), 'GET /api/auth/yo debería llevar el encabezado Authorization: Bearer <token>').toBe(`Bearer ${TOKEN}`);
    yo[0]?.flush(VALENTINA);
    await esperar();
    expect(auth.usuario(), 'Con la respuesta de /api/auth/yo, usuario() debería ser Valentina').toEqual(VALENTINA);
    expect(auth.estaAutenticado(), 'Con usuario, estaAutenticado() debería ser true').toBe(true);
    expect(entregado, 'ingresar() debería entregar el usuario a quien se suscribe').toEqual(VALENTINA);
  });

  it('si el login responde 401, no guarda token ni usuario y el error llega a quien se suscribe', async () => {
    const auth = TestBed.inject(AuthService);
    let fallo = false;
    auth.ingresar('valentina@huellaamiga.co', 'mala').subscribe({ error: () => (fallo = true) });
    http().match((p) => p.method === 'POST' && p.url.endsWith('/api/auth/login'))[0]
      ?.flush({ mensaje: 'Correo o contraseña incorrectos.' }, { status: 401, statusText: 'Unauthorized' });
    await esperar();
    expect(fallo, 'Si el login falla, el error debería llegar al error del subscribe (no lo atrapes en el servicio)').toBe(true);
    expect(localStorage.getItem('huella_token'), 'Si el login falla, no debería quedar ningún token guardado').toBeNull();
    expect(auth.usuario(), 'Si el login falla, usuario() debería seguir en null').toBeNull();
  });

  it('salir() borra huella_token y deja usuario() en null', async () => {
    const auth = TestBed.inject(AuthService);
    auth.ingresar('valentina@huellaamiga.co', 'Huella2026').subscribe({ error: () => undefined });
    http().match((p) => p.method === 'POST' && p.url.endsWith('/api/auth/login'))[0]?.flush({ token: TOKEN });
    await esperar();
    http().match((p) => p.method === 'GET' && p.url.endsWith('/api/auth/yo'))[0]?.flush(VALENTINA);
    await esperar();
    auth.salir();
    expect(localStorage.getItem('huella_token'), "salir() debería borrar 'huella_token' de localStorage").toBeNull();
    expect(auth.usuario(), 'salir() debería dejar usuario() en null').toBeNull();
    expect(auth.estaAutenticado(), 'Después de salir(), estaAutenticado() debería ser false').toBe(false);
  });

  it('al recargar con un token guardado, recupera la sesión pidiendo /api/auth/yo', async () => {
    localStorage.setItem('huella_token', TOKEN);
    const auth = TestBed.inject(AuthService);
    await esperar();
    const yo = http().match((p) => p.method === 'GET' && p.url.endsWith('/api/auth/yo'));
    expect(yo.length, 'Si ya hay un huella_token guardado, AuthService debería pedir GET /api/auth/yo al crearse (en su constructor)').toBe(1);
    expect(yo[0]?.request.headers.get('Authorization'), 'Esa petición debería llevar Authorization: Bearer <token>').toBe(`Bearer ${TOKEN}`);
    yo[0]?.flush(VALENTINA);
    await esperar();
    expect(auth.usuario(), 'Con la respuesta de /api/auth/yo, la sesión debería seguir: usuario() es Valentina').toEqual(VALENTINA);
  });

  it('si el token guardado ya no sirve (401), lo borra y queda sin sesión', async () => {
    localStorage.setItem('huella_token', 'token.vencido.x');
    const auth = TestBed.inject(AuthService);
    await esperar();
    http().match((p) => p.method === 'GET' && p.url.endsWith('/api/auth/yo'))[0]
      ?.flush({ mensaje: 'Tu sesión no es válida. Ingresa de nuevo.' }, { status: 401, statusText: 'Unauthorized' });
    await esperar();
    expect(localStorage.getItem('huella_token'), 'Si /api/auth/yo responde 401, el token guardado debería borrarse').toBeNull();
    expect(auth.usuario(), 'Si /api/auth/yo responde 401, usuario() debería quedar en null').toBeNull();
  });
});
