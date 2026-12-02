import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpTestingController } from '@angular/common/http/testing';
import { SolicitudRegistrada } from '../../app/models/solicitud-registrada';
import { MisSolicitudes } from '../../app/pages/mis-solicitudes/mis-solicitudes';
import { configurar, renderizar, texto, todos, uno } from '../utilidades';

const SOLICITUDES: SolicitudRegistrada[] = [
  { codigo: 'HUE-1001', mascotaId: 4, nombreMascota: 'Luna', nombreCompleto: 'Laura Gómez', correo: 'laura@correo.co', motivo: 'Tengo tiempo' },
  { codigo: 'HUE-1002', mascotaId: 1, nombreMascota: 'Canela', nombreCompleto: 'Laura Gómez', correo: 'laura@correo.co', motivo: 'Tengo patio' },
];

async function refrescar(fixture: ComponentFixture<unknown>): Promise<void> {
  fixture.detectChanges();
  await new Promise((resolver) => setTimeout(resolver, 0));
  fixture.detectChanges();
}

function abrir(lista: SolicitudRegistrada[] = SOLICITUDES): Promise<ComponentFixture<MisSolicitudes>> {
  return renderizar(MisSolicitudes, {}, [{ metodo: 'GET', url: '/api/solicitudes', cuerpo: lista }]);
}

function filas(fixture: ComponentFixture<unknown>): HTMLElement[] {
  return todos(fixture, '[data-testid="solicitud"]');
}

async function retirarPrimera(fixture: ComponentFixture<unknown>) {
  const botones = todos(fixture, '[data-testid="retirar"]') as HTMLButtonElement[];
  expect(botones.length, 'Cada solicitud debería tener un botón con data-testid="retirar"').toBeGreaterThan(0);
  botones[0].click();
  await refrescar(fixture);
  return TestBed.inject(HttpTestingController).match((p) => p.method === 'DELETE' && p.url.endsWith('/api/solicitudes/HUE-1001'));
}

describe('5.5 · Mis solicitudes', () => {
  beforeEach(() => configurar());

  it('muestra una fila (data-testid="solicitud") por solicitud, con la mascota y el código', async () => {
    const fixture = await abrir();
    const lista = filas(fixture);
    expect(lista.length, 'Con 2 solicitudes deberían verse 2 elementos con data-testid="solicitud" (usa SolicitudesApi.listar)').toBe(2);
    expect(texto(lista[0]), 'Cada fila debería mostrar el nombre de la mascota').toContain('Luna');
    expect(texto(lista[0]), 'Cada fila debería mostrar el código de la solicitud').toContain('HUE-1001');
    expect(texto(uno(fixture, '[data-testid="retirar"]')), 'El botón debería decir "Retirar"').toBe('Retirar');
  });

  it('sin solicitudes muestra data-testid="sin-solicitudes"', async () => {
    const fixture = await abrir([]);
    expect(uno(fixture, '[data-testid="sin-solicitudes"]'), 'Si la API responde una lista vacía debería verse data-testid="sin-solicitudes"').not.toBeNull();
  });

  it('Retirar hace DELETE /api/solicitudes/{codigo} y, con 204, la fila desaparece', async () => {
    const fixture = await abrir();
    const peticiones = await retirarPrimera(fixture);
    expect(peticiones.length, 'Al tocar Retirar debería salir un DELETE a /api/solicitudes/HUE-1001 (usa SolicitudesApi.retirar)').toBe(1);
    peticiones[0]?.flush(null, { status: 204, statusText: 'No Content' });
    await refrescar(fixture);
    expect(filas(fixture).length, 'Cuando la API responde 204, la solicitud debería desaparecer de la pantalla').toBe(1);
    expect(texto(filas(fixture)[0]), 'Debería quedar la otra solicitud').toContain('HUE-1002');
  });

  it('mientras el servidor no responde, la fila sigue en pantalla (primero el servidor, después la pantalla)', async () => {
    const fixture = await abrir();
    await retirarPrimera(fixture);
    expect(filas(fixture).length, 'No quites la fila antes de que el servidor confirme: quítala dentro del next del subscribe').toBe(2);
  });

  it('si la API responde 404, la fila se queda y se ve el mensaje del servidor', async () => {
    const fixture = await abrir();
    const peticiones = await retirarPrimera(fixture);
    peticiones[0]?.flush({ mensaje: 'Esa solicitud no existe.' }, { status: 404, statusText: 'Not Found' });
    await refrescar(fixture);
    expect(filas(fixture).length, 'Si el servidor respondió error, la solicitud no debería desaparecer').toBe(2);
    expect(texto(uno(fixture, '[data-testid="mensaje-error"]')), 'Debería verse data-testid="mensaje-error" con el mensaje que manda la API').toBe('Esa solicitud no existe.');
  });

  it('si el servidor está apagado, la fila se queda y se ve el mensaje de conexión', async () => {
    const fixture = await abrir();
    const peticiones = await retirarPrimera(fixture);
    peticiones[0]?.error(new ProgressEvent('error'), { status: 0, statusText: 'Unknown Error' });
    await refrescar(fixture);
    expect(filas(fixture).length, 'Si el servidor no respondió, la solicitud no debería desaparecer').toBe(2);
    expect(texto(uno(fixture, '[data-testid="mensaje-error"]')), 'Sin mensaje del servidor, usa mensajeDeError').toBe('No pudimos conectar con el servidor. Intenta más tarde.');
  });
});
