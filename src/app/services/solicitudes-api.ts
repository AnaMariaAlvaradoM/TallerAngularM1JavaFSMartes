import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Mascota } from '../models/mascota';
import { SolicitudRegistrada } from '../models/solicitud-registrada';

@Service()
export class SolicitudesApi {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/solicitudes';

  listar(): Observable<SolicitudRegistrada[]> {
    return this.http.get<SolicitudRegistrada[]>(this.url);
  }

  retirar(codigo: String): Observable<void> {
    return this.http.delete<void>(`${this.url}/${codigo}`);
  }
}