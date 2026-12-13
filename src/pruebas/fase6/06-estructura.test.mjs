// Pruebas de estructura de la Fase 6: leen tus archivos (sin comentarios) y revisan la seguridad.
import { it } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { leer, archivosCon } from '../utilidades-estructura.mjs';

const MAIN = fileURLToPath(new URL('../../../backend/api-huella/src/main', import.meta.url));

function archivosDelBackend() {
  const recorrer = (carpeta) => (!existsSync(carpeta) ? [] : readdirSync(carpeta).flatMap((n) => {
    const ruta = join(carpeta, n);
    return statSync(ruta).isDirectory() ? recorrer(ruta) : [ruta];
  }));
  return recorrer(MAIN).filter((r) => /\.(java|properties|ya?ml)$/.test(r)).map((r) => ({
    ruta: r.slice(r.indexOf('backend')).split('\\').join('/'),
    codigo: readFileSync(r, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, ''),
  }));
}

it('las contraseñas nunca aparecen en texto plano en tu backend', () => {
  const conClave = archivosDelBackend().filter((a) => /Huella2026|Patitas2026/.test(a.codigo)).map((a) => a.ruta);
  assert.deepEqual(conClave, [], `Quita las contraseñas escritas en: ${conClave.join(', ')}. Se comparan con PasswordEncoder.matches contra la huella BCrypt`);
});

it('tu backend compara contraseñas con un PasswordEncoder (BCrypt) y crea los tokens con un JwtEncoder', () => {
  const java = archivosDelBackend().map((a) => a.codigo).join('\n');
  assert.match(java, /new\s+BCryptPasswordEncoder\s*\(/, 'Declara un @Bean PasswordEncoder que devuelva new BCryptPasswordEncoder()');
  assert.match(java, /\.matches\s*\(/, 'Compara la contraseña con passwordEncoder.matches(contrasena, usuario.contrasenaCifrada())');
  assert.match(java, /\bJwtEncoder\b/, 'Crea el token con un JwtEncoder');
  assert.match(java, /\bSecurityFilterChain\b/, 'Declara un @Bean SecurityFilterChain: sin él, Spring Security cierra todos tus endpoints');
});

it('el token solo lo maneja AuthService: ni las páginas ni los componentes tocan localStorage', () => {
  assert.ok(leer('services/auth-service.ts'), 'Aún no existe src/app/services/auth-service.ts');
  const conStorage = archivosCon('.ts', /\blocalStorage\b/).filter((r) => r.startsWith('src/app/pages/') || r.startsWith('src/app/components/'));
  assert.deepEqual(conStorage, [], `Quita localStorage de: ${conStorage.join(', ')}. Usa AuthService`);
});

it("AuthService usa @Service(), la llave 'huella_token' y signals para el usuario", () => {
  const auth = leer('services/auth-service.ts');
  assert.match(auth, /@Service\s*\(/, 'auth-service.ts debería usar @Service()');
  assert.match(auth, /['"`]huella_token['"`]/, "El token se guarda con la llave 'huella_token'");
  assert.match(auth, /\bsignal\s*[<(]/, 'Guarda el usuario en una signal');
  assert.match(auth, /\bcomputed\s*\(/, 'estaAutenticado se calcula con computed()');
});
