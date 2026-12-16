// Pruebas de estructura de la Fase 7: leen tus archivos (sin comentarios) y revisan cómo registraste las piezas.
import { it } from 'node:test';
import assert from 'node:assert/strict';
import { leer, archivosCon } from '../utilidades-estructura.mjs';

it('app.config.ts registra los dos interceptores con provideHttpClient(withInterceptors([...]))', () => {
  const config = leer('app.config.ts');
  assert.match(config, /provideHttpClient\s*\(\s*withInterceptors\s*\(\s*\[/, 'En app.config.ts agrega provideHttpClient(withInterceptors([authInterceptor, erroresInterceptor]))');
  assert.match(config, /\bauthInterceptor\b/, 'Registra authInterceptor en withInterceptors([...])');
  assert.match(config, /\berroresInterceptor\b/, 'Registra erroresInterceptor en withInterceptors([...])');
});

it('interceptores y guard funcionales: nada de clases con HttpInterceptor ni CanActivate', () => {
  const clases = archivosCon('.ts', /implements\s+(HttpInterceptor|CanActivate)\b/);
  assert.deepEqual(clases, [], `Usa HttpInterceptorFn y CanActivateFn en lugar de clases en: ${clases.join(', ')}`);
  assert.match(leer('interceptors/auth-interceptor.ts'), /HttpInterceptorFn/, 'auth-interceptor.ts debería declarar authInterceptor como HttpInterceptorFn');
  assert.match(leer('interceptors/errores-interceptor.ts'), /HttpInterceptorFn/, 'errores-interceptor.ts debería declarar erroresInterceptor como HttpInterceptorFn');
  assert.match(leer('guards/autenticado-guard.ts'), /CanActivateFn/, 'autenticado-guard.ts debería declarar autenticadoGuard como CanActivateFn');
});

it('el interceptor clona la petición en lugar de cambiarla', () => {
  assert.match(leer('interceptors/auth-interceptor.ts'), /\.clone\s*\(/, 'Las peticiones de Angular no se pueden cambiar: usa req.clone({ setHeaders: { Authorization: … } })');
});

it('el token nunca va en la URL ni se imprime en la consola', () => {
  const enUrl = archivosCon('.ts', /[?&]token=/);
  assert.deepEqual(enUrl, [], `No mandes el token en la URL (?token=…) en: ${enUrl.join(', ')}. Va en el encabezado Authorization`);
  const conLog = archivosCon('.ts', /console\.log\s*\([^)]*token/i);
  assert.deepEqual(conLog, [], `Quita el console.log del token en: ${conLog.join(', ')}`);
});
