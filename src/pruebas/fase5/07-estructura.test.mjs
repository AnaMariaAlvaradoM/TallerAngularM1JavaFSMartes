// Pruebas de estructura de la Fase 5: leen tus archivos (sin comentarios) y revisan la arquitectura.
import { it } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { leer, archivosCon } from '../utilidades-estructura.mjs';

const BACKEND = fileURLToPath(new URL('../../../backend/api-huella/src/main/java', import.meta.url));

function javaDelBackend() {
  const recorrer = (carpeta) => (!existsSync(carpeta) ? [] : readdirSync(carpeta).flatMap((n) => {
    const ruta = join(carpeta, n);
    return statSync(ruta).isDirectory() ? recorrer(ruta) : [ruta];
  }));
  return recorrer(BACKEND).filter((r) => r.endsWith('.java')).map((r) => readFileSync(r, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, ''));
}

it('Mis solicitudes no usa HttpClient: eso es trabajo de SolicitudesApi', () => {
  assert.ok(leer('services/solicitudes-api.ts'), 'Aún no existe src/app/services/solicitudes-api.ts');
  const conHttp = archivosCon('.ts', /\bHttpClient\b/).filter((r) => r.startsWith('src/app/pages/') || r.startsWith('src/app/components/'));
  assert.deepEqual(conHttp, [], `Quita HttpClient de: ${conHttp.join(', ')}`);
});

it("SolicitudesApi usa @Service(), inject(HttpClient) y direcciones '/api/...'", () => {
  const api = leer('services/solicitudes-api.ts');
  assert.match(api, /@Service\s*\(/, 'solicitudes-api.ts debería usar @Service()');
  assert.match(api, /inject\s*\(\s*HttpClient\s*\)/, 'solicitudes-api.ts debería usar inject(HttpClient)');
  assert.match(api, /['"`]\/api\/solicitudes/, "solicitudes-api.ts debería usar la dirección '/api/solicitudes'");
});

it('tu backend tiene controladores con @RestController y los errores salen de un @RestControllerAdvice', () => {
  const java = javaDelBackend();
  assert.ok(java.length > 0, 'No encuentro tu backend en backend/api-huella/src/main/java');
  assert.ok(java.some((c) => /@RestController\b/.test(c)), 'Crea tus controladores con @RestController');
  assert.ok(java.some((c) => /@RestControllerAdvice\b/.test(c)), 'Centraliza los errores en una clase con @RestControllerAdvice');
});

it('los códigos de las solicitudes salen de un contador, no del tamaño de la lista', () => {
  const java = javaDelBackend().join('\n');
  assert.match(java, /\bAtomic(Integer|Long)\b/, 'Genera los códigos HUE-… con un contador (AtomicInteger o AtomicLong)');
  assert.doesNotMatch(java, /"HUE-"\s*\+\s*\(?\s*\w+\.size\(\)/, 'No armes el código con lista.size(): se repite cuando alguien retira una solicitud. Usa un AtomicInteger');
});
