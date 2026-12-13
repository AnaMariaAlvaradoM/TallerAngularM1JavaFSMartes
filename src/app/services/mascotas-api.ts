import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Mascota } from '../models/mascota';
import { SolicitudAdopcion } from '../models/solicitud-adopcion';

@Service()
export class MascotasApi {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/mascotas';

  listar(): Observable<Mascota[]> {
    return this.http.get<Mascota[]>(this.url);
  }

  obtener(id: number): Observable<Mascota> {
    return this.http.get<Mascota>(`${this.url}/${id}`);
  }

  enviarSolicitud(Solicitud: SolicitudAdopcion): Observable<SolicitudAdopcion> {
    return this.http.post<SolicitudAdopcion>('/api/solicitudes', Solicitud);
  }
}