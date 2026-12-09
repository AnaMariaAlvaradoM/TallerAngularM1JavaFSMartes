import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Mascota } from '../models/mascota';
import { SolicitudAdopcion } from '../models/solicitud-adopcion';
import { SolicitudRegistrada } from '../models/solicitud-registrada';

@Service()
export class MascotasApi {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/mascotas';

  listar(): Observable<Mascota[]> {
    return this.http.get<Mascota[]>(this.url);
  }

  obtener(id: number): Observable<Mascota> {
    return this.http.get<Mascota>(this.url + '/' + id);
  }

  enviarSolicitud(solicitud: SolicitudAdopcion): Observable<SolicitudRegistrada> {
    return this.http.post<SolicitudRegistrada>('/api/solicitudes', solicitud);
  }
}
