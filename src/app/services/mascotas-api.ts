import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { Mascota } from '../models/mascota';
import { ConfirmacionAdopcion, SolicitudAdopcion } from '../models/solicitud-adopcion';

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

    enviarSolicitud(solicitud: SolicitudAdopcion): Observable<ConfirmacionAdopcion> {
        return this.http.post<ConfirmacionAdopcion>('/api/solicitudes', solicitud);
    }
}
