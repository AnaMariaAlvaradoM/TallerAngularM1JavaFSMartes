import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Router, UrlTree, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app/app.routes';
import { autenticadoGuard } from '../../app/guards/autenticado-guard';
import { Login } from '../../app/pages/login/login';

@Component({ template: '<p>privada</p>' })
class Privada {}

@Component({ template: '' })
class Vacia {}

function configurarConGuard(): void {
  TestBed.configureTestingModule({
    providers: [
      provideRouter([
        { path: 'login', component: Vacia },
        { path: 'mis-solicitudes', component: Privada, canActivate: [autenticadoGuard] },
      ]),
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

describe('7.5 · autenticadoGuard y regreso después de ingresar', () => {
  beforeEach(() => localStorage.clear());

  it("la ruta 'mis-solicitudes' tiene autenticadoGuard en canActivate", () => {
    const ruta = routes.find((r) => r.path === 'mis-solicitudes');
    expect(ruta, "Falta la ruta 'mis-solicitudes'").toBeDefined();
    expect(ruta?.canActivate ?? [], "Agrega canActivate: [autenticadoGuard] a la ruta 'mis-solicitudes'").toContain(autenticadoGuard);
  });

  it('las mascotas siguen siendo públicas: ni mascotas ni mascotas/:id llevan el guard', () => {
    for (const path of ['mascotas', 'mascotas/:id']) {
      const ruta = routes.find((r) => r.path === path);
      expect(ruta?.canActivate ?? [], `La ruta '${path}' es pública: no le pongas autenticadoGuard`).not.toContain(autenticadoGuard);
    }
  });

  it('sin sesión, entrar a /mis-solicitudes te lleva a /login?returnUrl=%2Fmis-solicitudes', async () => {
    configurarConGuard();
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/mis-solicitudes');
    expect(TestBed.inject(Router).url, 'Sin huella_token, el guard debería devolver router.createUrlTree([\'/login\'], { queryParams: { returnUrl: state.url } })')
      .toBe('/login?returnUrl=%2Fmis-solicitudes');
  });

  it('el guard redirige devolviendo un UrlTree (no false + navigate)', () => {
    configurarConGuard();
    const resultado = TestBed.runInInjectionContext(() =>
      autenticadoGuard({} as never, { url: '/mis-solicitudes' } as never),
    );
    expect(resultado instanceof UrlTree, 'Sin sesión, el guard debería devolver un UrlTree hecho con router.createUrlTree(...)').toBe(true);
  });

  it('con huella_token guardado, el guard deja entrar a /mis-solicitudes', async () => {
    localStorage.setItem('huella_token', 'aaa.bbb.ccc');
    configurarConGuard();
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/mis-solicitudes');
    expect(TestBed.inject(Router).url, 'Con huella_token, el guard debería devolver true').toBe('/mis-solicitudes');
  });

  it('después de ingresar, Login te devuelve a la página de returnUrl', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'login', component: Login },
          { path: 'mascotas', component: Vacia },
          { path: 'mis-solicitudes', component: Vacia },
        ]),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/login?returnUrl=%2Fmis-solicitudes');
    harness.detectChanges();
    const pagina = harness.routeNativeElement as HTMLElement;
    for (const [testid, valor] of [['input-correo', 'valentina@huellaamiga.co'], ['input-contrasena', 'Huella2026']]) {
      const campo = pagina.querySelector(`[data-testid="${testid}"]`) as HTMLInputElement | null;
      expect(campo, `Falta el campo con data-testid="${testid}"`).not.toBeNull();
      campo!.value = valor;
      campo!.dispatchEvent(new Event('input'));
    }
    await refrescar(harness.fixture);
    (pagina.querySelector('[data-testid="ingresar"]') as HTMLButtonElement).click();
    await refrescar(harness.fixture);
    const http = TestBed.inject(HttpTestingController);
    http.match((p) => p.url.endsWith('/api/auth/login'))[0]?.flush({ token: 'aaa.bbb.ccc' });
    await refrescar(harness.fixture);
    http.match((p) => p.url.endsWith('/api/auth/yo'))[0]?.flush({ id: 1, nombre: 'Valentina Cruz', correo: 'valentina@huellaamiga.co' });
    await refrescar(harness.fixture);
    await refrescar(harness.fixture);
    expect(TestBed.inject(Router).url, 'Con ?returnUrl=%2Fmis-solicitudes, después de ingresar debería llevarte a /mis-solicitudes (lee returnUrl de ActivatedRoute)')
      .toBe('/mis-solicitudes');
  });
});
