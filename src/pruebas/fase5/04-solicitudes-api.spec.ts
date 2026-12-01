import { TestBed } from '@angular/core/testing';
import { HttpTestingController } from '@angular/common/http/testing';
import { SolicitudRegistrada } from '../../app/models/solicitud-registrada';
import { SolicitudesApi } from '../../app/services/solicitudes-api';
import { configurar } from '../utilidades';

const lupe: SolicitudRegistrada = {
  codigo: 'HUE-1001', mascotaId: 4, nombreMascota: 'Luna', nombreCompleto: 'Laura Gómez', correo: 'laura@correo.co', motivo: 'Tengo tiempo',
};

describe('5.4 · SolicitudesApi', () => {
  beforeEach(() => configurar());

  it('se puede inyectar sin agregarlo a providers (@Service)', () => {
    expect(TestBed.inject(SolicitudesApi), 'SolicitudesApi debería llevar @Service()').toBeTruthy();
  });

  it('listar() hace GET a /api/solicitudes y entrega la lista', () => {
    const http = TestBed.inject(HttpTestingController);
    let recibidas: SolicitudRegistrada[] = [];
    TestBed.inject(SolicitudesApi).listar().subscribe((lista) => (recibidas = lista));
    const peticiones = http.match((p) => p.method === 'GET' && p.url.endsWith('/api/solicitudes'));
    expect(peticiones.length, 'listar() debería hacer un GET a /api/solicitudes').toBe(1);
    peticiones[0]?.flush([lupe]);
    expect(recibidas, 'listar() debería entregar el arreglo que responde la API').toEqual([lupe]);
  });

  it('retirar(codigo) hace DELETE a /api/solicitudes/{codigo}', () => {
    const http = TestBed.inject(HttpTestingController);
    let termino = false;
    TestBed.inject(SolicitudesApi).retirar('HUE-1001').subscribe({ complete: () => (termino = true) });
    const peticiones = http.match((p) => p.method === 'DELETE' && p.url.endsWith('/api/solicitudes/HUE-1001'));
    expect(peticiones.length, "retirar('HUE-1001') debería hacer un DELETE a /api/solicitudes/HUE-1001").toBe(1);
    peticiones[0]?.flush(null, { status: 204, statusText: 'No Content' });
    expect(termino, 'retirar(codigo) debería terminar cuando la API responde 204').toBe(true);
  });
});
