import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';
import { Observable, switchMap, tap } from 'rxjs';
import { Usuario } from '../models/usuario';

const LLAVE_TOKEN = 'huella_token';

@Service()
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly usuarioActual = signal<Usuario | null>(null);

  readonly usuario = this.usuarioActual.asReadonly();
  readonly estaAutenticado = computed(() => this.usuarioActual() !== null);

  constructor() {
    this.cargarSesion();
  }

  ingresar(correo: string, contrasena: string): Observable<Usuario> {
    return this.http.post<{ token: string }>('/api/auth/login', { correo, contrasena }).pipe(
      tap((respuesta) => localStorage.setItem(LLAVE_TOKEN, respuesta.token)),
      switchMap(() => this.obtenerPerfil()),
      tap((usuario) => this.usuarioActual.set(usuario)),
    );
  }

  salir(): void {
    localStorage.removeItem(LLAVE_TOKEN);
    this.usuarioActual.set(null);
  }

  private cargarSesion(): void {
    if (!localStorage.getItem(LLAVE_TOKEN)) {
      return;
    }
    this.obtenerPerfil().subscribe({
      next: (usuario) => this.usuarioActual.set(usuario),
      error: () => this.salir(),
    });
  }

  private obtenerPerfil(): Observable<Usuario> {
    const headers = new HttpHeaders({ Authorization: `Bearer ${localStorage.getItem(LLAVE_TOKEN)}` });
    return this.http.get<Usuario>('/api/auth/yo', { headers });
  }
}