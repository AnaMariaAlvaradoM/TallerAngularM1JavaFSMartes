import { TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { authInterceptor } from '../../app/interceptors/auth-interceptor';

function preparar(): { http: HttpClient; control: HttpTestingController } {
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideHttpClient(withInterceptors([authInterceptor])), provideHttpClientTesting()],
  });
  return { http: TestBed.inject(HttpClient), control: TestBed.inject(HttpTestingController) };
}

describe('7.3 · authInterceptor', () => {
  beforeEach(() => localStorage.clear());

  it('authInterceptor es una función (HttpInterceptorFn), no una clase', () => {
    expect(typeof authInterceptor, 'Exporta authInterceptor desde src/app/interceptors/auth-interceptor.ts').toBe('function');
    expect(/^class\b/.test(Function.prototype.toString.call(authInterceptor)), 'Usa un interceptor funcional: export const authInterceptor: HttpInterceptorFn = (req, next) => …').toBe(false);
  });

  it('con huella_token guardado, agrega Authorization: Bearer <token> a cualquier petición', () => {
    localStorage.setItem('huella_token', 'aaa.bbb.ccc');
    const { http, control } = preparar();
    http.get('/api/solicitudes').subscribe({ error: () => undefined });
    http.delete('/api/solicitudes/HUE-1001').subscribe({ error: () => undefined });
    const peticiones = control.match(() => true);
    expect(peticiones.length, 'Deberían salir las dos peticiones').toBe(2);
    for (const p of peticiones) {
      expect(p.request.headers.get('Authorization'), `${p.request.method} ${p.request.url} debería llevar Authorization: Bearer aaa.bbb.ccc`).toBe('Bearer aaa.bbb.ccc');
    }
  });

  it('sin token guardado, la petición sale sin Authorization (no manda "Bearer null")', () => {
    const { http, control } = preparar();
    http.get('/api/mascotas').subscribe({ error: () => undefined });
    const p = control.expectOne('/api/mascotas');
    expect(p.request.headers.has('Authorization'), 'Sin huella_token no debería agregarse el encabezado Authorization').toBe(false);
  });

  it('lee el token en cada petición: si Salir lo borra, la siguiente ya sale sin él', () => {
    localStorage.setItem('huella_token', 'aaa.bbb.ccc');
    const { http, control } = preparar();
    http.get('/api/solicitudes').subscribe({ error: () => undefined });
    control.expectOne('/api/solicitudes').flush([]);
    localStorage.removeItem('huella_token');
    http.get('/api/mascotas').subscribe({ error: () => undefined });
    expect(control.expectOne('/api/mascotas').request.headers.has('Authorization'), 'Lee localStorage dentro de la función del interceptor, no una sola vez afuera').toBe(false);
  });
});
