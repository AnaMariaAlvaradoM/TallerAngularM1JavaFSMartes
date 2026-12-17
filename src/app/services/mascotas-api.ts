import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Mascota } from '../models/mascota';
import { SolicitudAdopcion } from '../models/solicitud-adopcion';

@Service()
export class MascotasApi {
    private readonly http = inject(HttpClient);

    listar(): Observable<Mascota[]> {
        return this.http.get<Mascota[]>('/api/mascotas');
    }

    obtener(id: number): Observable<Mascota> {
        return this.http.get<Mascota>(`/api/mascotas/${id}`);
    }

    enviarSolicitud(solicitud: SolicitudAdopcion): Observable<unknown> {
        return this.http.post('/api/solicitudes', solicitud);
    }
}