import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SolicitudRegistrada } from '../models/solicitud-registrada';
import { inject, Service } from '@angular/core';

@Service()
export class SolicitudesApi {
  private readonly http = inject(HttpClient);

  listar(): Observable<SolicitudRegistrada[]> {
    return this.http.get<SolicitudRegistrada[]>('/api/solicitudes');
  }

  retirar(codigo: string): Observable<void> {
    return this.http.delete<void>(`/api/solicitudes/${codigo}`);
  }
}