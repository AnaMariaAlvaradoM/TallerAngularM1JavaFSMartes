import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { mensajeDeError } from '../../shared/mensaje-error';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  correo = signal('');
  contrasena = signal('');
  error = signal('');

  ingresar(): void {
    this.error.set('');
    this.auth.ingresar(this.correo(), this.contrasena()).subscribe({
      next: () => this.router.navigateByUrl('/mascotas'),
      error: (e: HttpErrorResponse) => this.error.set(e.error?.mensaje || mensajeDeError(e)),
    });
  }
}
