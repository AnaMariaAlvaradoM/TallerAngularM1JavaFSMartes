import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { mensajeDeError } from '../../shared/mensaje-error';

@Component({
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly correo = signal('');
  readonly contrasena = signal('');
  readonly error = signal('');
  readonly enviando = signal(false);

  ingresar(): void {
    if (this.enviando()) {
      return;
    }
    this.error.set('');
    this.enviando.set(true);
    this.auth.ingresar(this.correo(), this.contrasena()).subscribe({
      next: () => {
        this.enviando.set(false);
        void this.router.navigateByUrl('/mascotas');
      },
      error: (error: HttpErrorResponse) => {
        this.enviando.set(false);
        const mensaje = error.error?.mensaje;
        this.error.set(
          typeof mensaje === 'string' && mensaje.trim().length > 0
            ? mensaje
            : mensajeDeError(error),
        );
      },
    });
  }
}
