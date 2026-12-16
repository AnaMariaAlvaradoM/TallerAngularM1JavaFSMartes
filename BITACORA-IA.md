# 🤖 Bitácora de IA · Huella Amiga

Una entrada por fase. Sé honesto: usar IA está permitido; lo que se evalúa es tu criterio para revisar lo que te da.

---

## Fase 1 · Base y componentes

**1. Qué le pedí a la IA (el prompt):**
Apoyo paso a paso para implementar la Fase 1 de Huella Amiga (modelo `Mascota`, mock `MASCOTAS`, componentes `Etiqueta`, `Encabezado`, `TarjetaMascota` con regla de edad y `ListadoMascotas`) siguiendo el contrato exacto y las convenciones de Angular 22.

**2. Qué me propuso (resumen, sin pegar todo):**
Definir la interfaz `Mascota` con el tipo cerrado `'perro' | 'gato'`, un arreglo inicial de 6 mascotas, componentes standalone usando `input.required()`, flujo de control moderno (`@for` con `track`, `@empty` y `@if`), método de formateo de edad con `Math.floor` y conexión en `App`.

**3. Qué detecté** (señales de Angular viejo, errores o cosas que no entendía):
Verifiqué que no se usaran `*ngFor`, `*ngIf`, `@Input()` ni `NgModule`, que todos los `data-testid` y selectores coincidieran exactamente con el contrato, y que `src/app/services/.gitkeep` existiera para que Git registre la carpeta vacía.

**4. Qué cambié y cómo lo verifiqué** (documentación, pruebas, navegador):
Se ejecutó el calificador automático `npm run calificar -- 1` y la compilación del proyecto para confirmar que pasan las 35 pruebas de comportamiento y estructura de la Fase 1.

---
## Fase 2 · Navegación

**1. Qué le pedí a la IA (el prompt):**
Guía paso a paso para implementar el enrutamiento de la Fase 2 (Inicio, DetalleMascota, NoEncontrada, lazy loading con loadComponent, withComponentInputBinding() y navegación en Encabezado y TarjetaMascota).

**2. Qué me propuso (resumen, sin pegar todo):**
Configurar las 4 rutas sin RouterModule, usar loadComponent para listado y detalle, habilitar withComponentInputBinding(), leer id como input.required<string>() con Number(this.id()) en un computed(), y usar routerLink/routerLinkActive.

**3. Qué detecté** (señales de Angular viejo, errores o cosas que no entendía):
Verifiqué que no quedaran imports estáticos de ListadoMascotas ni DetalleMascota en app.routes.ts, que ** fuera la última ruta y que ningún enlace interno usara href="/...".

**4. Qué cambié y cómo lo verifiqué** (documentación, pruebas, navegador):
Apliqué los cambios manualmente y validé con npm run calificar -- 2 y npm run calificar -- 1 (y en ng serve probando /, /mascotas, /mascotas/1, /mascotas/999 y una ruta 404).