# 🤖 Bitácora de IA · Huella Amiga

Una entrada por fase. La IA se utilizó como herramienta de apoyo para contextualizar los requisitos del taller, aclarar dudas sobre Angular 22 y consultar aspectos técnicos específicos. El análisis, las decisiones técnicas, la implementación y las pruebas fueron realizados por mí, aplicando mis conocimientos previos en desarrollo de software y las buenas prácticas aprendidas durante el taller.

---

## Fase 1 · Base y componentes

**1. Qué le pedí a la IA (el prompt):**

Solicité contexto sobre los requisitos de la Fase 1 y aclaraciones acerca de la sintaxis moderna de Angular 22, principalmente sobre la comunicación entre componentes y las diferencias respecto a versiones anteriores del framework.

**2. Qué me propuso (resumen, sin pegar todo):**

Me proporcionó explicaciones sobre componentes standalone, `input.required()`, las estructuras de control `@if` y `@for`, y recomendaciones sobre la separación de responsabilidades entre componentes.

**3. Qué detecté** (señales de Angular viejo, errores o cosas que no entendía):

Durante el desarrollo identifiqué las diferencias entre la sintaxis tradicional y la moderna de Angular. Revisé que mi implementación no utilizara `@Input()`, `*ngIf`, `*ngFor` ni `NgModule`, y comprendí la importancia de utilizar `track` al renderizar listados.

**4. Qué cambié y cómo lo verifiqué** (documentación, pruebas, navegador):

Definí e implementé el modelo `Mascota`, los datos simulados y los componentes `Etiqueta`, `Encabezado`, `TarjetaMascota` y `ListadoMascotas`, organizando sus responsabilidades y conectándolos desde `App`.

También implementé la conversión de edad desde meses. Realicé pruebas manuales en el navegador, verifiqué la compilación y ejecuté las 35 pruebas correspondientes a la Fase 1.

---

## Fase 2 · Navegación

**1. Qué le pedí a la IA (el prompt):**

Solicité aclaraciones sobre los requisitos de navegación de la Fase 2, el funcionamiento del lazy loading y la recepción de parámetros de ruta mediante la sintaxis moderna de Angular.

**2. Qué me propuso (resumen, sin pegar todo):**

Me explicó el funcionamiento de `loadComponent`, `withComponentInputBinding()`, `routerLink` y la importancia del orden en la configuración de las rutas.

**3. Qué detecté** (señales de Angular viejo, errores o cosas que no entendía):

Durante la implementación comprendí la importancia de ubicar la ruta `**` al final de la configuración, utilizar `routerLink` para evitar recargas innecesarias y convertir correctamente el identificador recibido desde la URL de texto a número.

**4. Qué cambié y cómo lo verifiqué** (documentación, pruebas, navegador):

Definí e implementé la estructura de navegación de la aplicación, configuré las rutas y desarrollé las páginas `Inicio`, `DetalleMascota` y `NoEncontrada`.

Reutilicé los componentes existentes, agregué los enlaces de navegación y configuré la identificación de la ruta activa.

Probé manualmente cada ruta desde el navegador, incluyendo la navegación al detalle de una mascota y el acceso a rutas inexistentes. Finalmente, ejecuté las 30 pruebas de la Fase 2.

---

## Fase 3 · Estado compartido

**1. Qué le pedí a la IA (el prompt):**

Solicité contexto sobre el manejo de estado mediante signals en Angular 22 y aclaraciones sobre las diferencias entre el estado local de un componente y el estado compartido entre diferentes páginas.

**2. Qué me propuso (resumen, sin pegar todo):**

Me proporcionó explicaciones sobre el funcionamiento de `signal()`, `computed()`, `asReadonly()` y `output()`, así como sobre sus diferencias frente a mecanismos tradicionales de Angular.

**3. Qué detecté** (señales de Angular viejo, errores o cosas que no entendía):

Analicé qué información debía mantenerse dentro de cada componente y cuál debía compartirse a nivel de aplicación.

Identifiqué la necesidad de proteger el estado compartido mediante señales de solo lectura, derivar el contador de favoritas con `computed()` y mantener los componentes visuales desacoplados del store.

También verifiqué que mi implementación no utilizara `BehaviorSubject`, `EventEmitter`, `@Output()` ni `effect()` para copiar valores.

**4. Qué cambié y cómo lo verifiqué** (documentación, pruebas, navegador):

Diseñé e implementé la separación entre el estado local de los filtros y el estado compartido de favoritas mediante `FavoritosStore`.

Implementé la búsqueda, el filtro de disponibilidad, la comunicación entre componentes, el contador de favoritas y la página `Mi lista`, manteniendo una separación clara de responsabilidades.

Realicé pruebas manuales agregando y eliminando mascotas de favoritas, aplicando filtros y verificando la actualización del contador durante la navegación. Adicionalmente, ejecuté las 30 pruebas de la Fase 3.

---

## Fase 4 · API real y solicitudes

**1. Qué le pedí a la IA (el prompt):**

Solicité aclaraciones sobre los requisitos de integración con la API, el manejo de peticiones HTTP en Angular 22, la gestión de errores y las condiciones de validación del formulario de solicitudes de adopción.

**2. Qué me propuso (resumen, sin pegar todo):**

Me explicó el funcionamiento de la inyección de dependencias mediante `inject()`, el uso de `HttpClient`, el tratamiento de errores HTTP y la configuración de peticiones mediante URLs relativas y proxy.

También consulté aspectos relacionados con la representación de los estados de carga, error y confirmación mediante signals.

**3. Qué detecté** (señales de Angular viejo, errores o cosas que no entendía):

Apliqué mis conocimientos previos sobre consumo de APIs REST y separación de responsabilidades para determinar cómo integrar el backend sin acoplar las páginas directamente a la capa HTTP.

Identifiqué la necesidad de centralizar las peticiones, unificar el tratamiento de errores y evitar que los componentes continuaran dependiendo de los datos simulados.

También revisé la configuración del proxy, el uso de `@Service()` e `inject(HttpClient)` y la validación de campos que contienen únicamente espacios en blanco.

**4. Qué cambié y cómo lo verifiqué** (documentación, pruebas, navegador):

Diseñé e implementé el servicio `MascotasApi` y la gestión centralizada de errores mediante `mensajeDeError`.

Realicé la integración de las páginas de listado, inicio, detalle y favoritas con la API real, conservando las funcionalidades desarrolladas en las fases anteriores.

Implementé los estados de carga, el tratamiento de errores y el formulario de solicitudes de adopción, incluyendo sus validaciones y mensajes de confirmación.

Verifiqué manualmente el funcionamiento del backend en el puerto 8080, el consumo de los servicios desde la aplicación, la navegación, los formularios y las respuestas de error.

Finalmente, comprobé la compilación del proyecto y ejecuté las 124 pruebas acumuladas del Módulo 1.

---

## Conclusión

La inteligencia artificial fue utilizada como un recurso complementario de consulta y aprendizaje, principalmente para comprender los requisitos de cada fase, aclarar conceptos específicos de Angular 22 y resolver dudas técnicas durante el desarrollo.

La planificación, el diseño de la solución, las decisiones técnicas, la implementación del código y las verificaciones funcionales fueron realizados por mí.

Mi experiencia previa en desarrollo de software me permitió aplicar principios de separación de responsabilidades, desacoplamiento, reutilización de componentes, gestión de estado e integración de servicios, adaptándolos a las particularidades del framework y a los requisitos del taller.