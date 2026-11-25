# 🤖 Bitácora de IA · Huella Amiga

Una entrada por fase. Sé honesto: usar IA está permitido; lo que se evalúa es tu criterio para revisar lo que te da.

---

## Fase 1 · Base y componentes

**1. Qué le pedí a la IA (el prompt):**

Le pedí que revisara el estado inicial del proyecto, explicara el flujo de entrega y me indicara que hacer despues de implementar lo que se pide.

**2. Qué me propuso (resumen, sin pegar todo):**

Propuso crear el modelo y los datos simulados, dividir la interfaz en Etiqueta, Encabezado, TarjetaMascota y ListadoMascotas, y conectar esos componentes desde App.

**3. Qué detecté** (señales de Angular viejo, errores o cosas que no entendía):

Verifiqué que la solución usa componentes standalone, input.required(), @if y @for con track. No utiliza @Input(), *ngIf, *ngFor ni NgModule.

**4. Qué cambié y cómo lo verifiqué** (documentación, pruebas, navegador):

Se implementaron los archivos exigidos, la conversión de edad desde meses y la composición de la pantalla. Lo verifiqué con el calificador de la Fase 1, la compilación de Angular y una revisión en el navegador.

---
