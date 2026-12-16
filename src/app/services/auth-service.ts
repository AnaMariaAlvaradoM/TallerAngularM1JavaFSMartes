import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';
import { Observable, catchError, switchMap, tap, throwError } from 'rxjs';
import { Usuario } from '../models/usuario';

const LLAVE_TOKEN = 'huella_token';

interface RespuestaLogin {
  token: string;
}

@Service()
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly usuarioActual = signal<Usuario | null>(null);

  readonly usuario = this.usuarioActual.asReadonly();
  readonly estaAutenticado = computed(() => this.usuarioActual() !== null);

  constructor() {
    const token = localStorage.getItem(LLAVE_TOKEN);
    if (token) {
      this.pedirYo(token).subscribe({
        next: (usuario) => this.usuarioActual.set(usuario),
        error: () => localStorage.removeItem(LLAVE_TOKEN),
      });
    }
  }

  ingresar(correo: string, contrasena: string): Observable<Usuario> {
    return this.http
      .post<RespuestaLogin>('/api/auth/login', { correo, contrasena })
      .pipe(
        switchMap(({ token }) => {
          localStorage.setItem(LLAVE_TOKEN, token);
          return this.pedirYo(token).pipe(
            catchError((error: HttpErrorResponse) => {
              localStorage.removeItem(LLAVE_TOKEN);
              return throwError(() => error);
            }),
          );
        }),
        tap((usuario) => this.usuarioActual.set(usuario)),
      );
  }

  salir(): void {
    localStorage.removeItem(LLAVE_TOKEN);
    this.usuarioActual.set(null);
  }

  private pedirYo(token: string): Observable<Usuario> {
    return this.http.get<Usuario>('/api/auth/yo', {
      headers: { Authorization: `Bearer ${token}` },
    });
  }
}
