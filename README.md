# 🐾 Huella Amiga · Taller Full Stack · Módulos 1 y 2

**Java Full Stack Developer · Dev Senior Code · martes**

---

## ¿Qué es esto?

**Huella Amiga** es una fundación (ficticia) de adopción de perros y gatos. Hoy publica sus mascotas en redes sociales y las solicitudes se le pierden. Durante el Módulo 1 vas a construir su portal en **Angular 22**, por fases:

- En clase, la profe construye **Tarima** (una cartelera cultural).
- Tú aplicas **el mismo concepto** a Huella Amiga. Mismo patrón, otro negocio: así aprendes a transferir, no a copiar.

### La nota se calcula sola

Cada vez que haces `git push`, GitHub corre las **pruebas automáticas** del taller sobre tu código y pone tu nota en tu Pull Request.

### ¿Qué es una prueba automática?

**Definición técnica:** código que ejecuta tu código con datos conocidos y compara el resultado con el esperado.

**En la vida real:** el control de calidad de una fábrica: cada pieza pasa por la misma revisión, sin excepciones y sin favoritismos.

Hay dos tipos en este taller:

- **Pruebas de comportamiento:** crean tus componentes y revisan lo que muestran en pantalla.
- **Pruebas de estructura:** leen tus archivos y revisan la arquitectura (carpetas, `@for`, que no uses Angular viejo).

---

## Las fases

| Fase | Se publica | Tema | Enunciado | Checkpoint |
|---|---|---|---|---|
| 1 | Mar 20 oct | Base y componentes | [`fases/FASE-1.md`](fases/FASE-1.md) | Lun 2 nov · 11:59 p. m. |
| 2 | Mar 3 nov | Navegación | [`fases/FASE-2.md`](fases/FASE-2.md) | Lun 9 nov · 11:59 p. m. |
| 3 | Mar 10 nov | Estado compartido + revisión entre pares | [`fases/FASE-3.md`](fases/FASE-3.md) | Lun 16 nov · 11:59 p. m. |
| 4 | Mar 17 nov | API real, refactor y entrega | [`fases/FASE-4.md`](fases/FASE-4.md) | Mar 12 ene · 11:59 p. m. (cierre, plazo ampliado) |

### Módulo 2 · Tu propio backend en Spring Boot + login con JWT

| Fase | Se publica | Tema | Enunciado | Checkpoint |
|---|---|---|---|---|
| 5 | Mar 1 dic | Tu propio backend y retirar una solicitud | [`fases/FASE-5.md`](fases/FASE-5.md) | Lun 7 dic · 11:59 p. m. |
| 6 | Mar 8 dic | Los adoptantes ingresan (login con JWT) | [`fases/FASE-6.md`](fases/FASE-6.md) | Lun 14 dic · 11:59 p. m. |
| 7 | Mar 15 dic | Cada adoptante, sus solicitudes | [`fases/FASE-7.md`](fases/FASE-7.md) | Lun 11 ene · 11:59 p. m. |
| 8 | Mar 12 ene | Entrega profesional del login | `fases/FASE-8.md` | Dom 17 ene · 11:59 p. m. (cierre) |

Todas las fases se trabajan **en este mismo repo** y se entregan en **el mismo Pull Request**. Cuando se publica una fase nueva, actualizas tu copia (Paso 8) y sigues.

**Cada módulo tiene su propia nota.** La del Módulo 1 quedó en la etiqueta `Nota X.X`. La del Módulo 2 sale de las Fases 5 a 8, en la etiqueta `Nota M2 X.X` y en un comentario aparte.

---

## Antes de empezar

| Herramienta | Versión | Cómo verificar |
|---|---|---|
| Node.js | **24 LTS** (24.15 o superior) | `node -v` |
| Angular CLI | **22** | `ng version` |
| Git | Cualquiera reciente | `git --version` |
| JDK (backend, desde la Fase 4) | **21** | `java -version` |

Si te falta algo, revisa la guía de la Clase 1.

---

## Paso 1 · Fork (tu copia del repo)

**Definición técnica:** un *fork* es una copia de un repositorio en tu propia cuenta de GitHub, conectada con el original.

**En la vida real:** fotocopiar el cuaderno de la profe. Escribes en tu fotocopia; el original no cambia.

1. Inicia sesión en GitHub.
2. En la página de este repo, clic en **Fork** (arriba a la derecha).
3. Deja el nombre como está y clic en **Create fork**.

**Cómo saber que quedó bien:** arriba a la izquierda dice **tu-usuario / nombre-del-repo** y debajo *forked from …*.

---

## Paso 2 · Clone (bajarlo a tu computador)

1. En **tu fork** (no en el de la profe), clic en el botón verde **Code** y copia la URL HTTPS.
2. En VS Code abre la terminal (**Terminal → New Terminal**).
3. Ve a la carpeta donde guardas tus proyectos y ejecuta (cambia la URL por la tuya):

```bash
git clone https://github.com/TU-USUARIO/NOMBRE-DEL-REPO.git
cd NOMBRE-DEL-REPO
code .
```

4. En la nueva ventana de VS Code, abre la terminal e instala las dependencias (tarda de 1 a 3 minutos):

```bash
npm install
```

5. Levanta la app para ver que todo funciona:

```bash
ng serve --open
```

**Resultado esperado:** el navegador abre `http://localhost:4200` con el texto *"Huella Amiga · Taller del Módulo 1"*. Detén el servidor con `Ctrl+C` cuando quieras.

---

## Paso 3 · Resolver la fase

1. Abre el enunciado de la fase que estás trabajando: [`fases/FASE-1.md`](fases/FASE-1.md), [`fases/FASE-2.md`](fases/FASE-2.md), [`fases/FASE-3.md`](fases/FASE-3.md), [`fases/FASE-4.md`](fases/FASE-4.md).
2. Todo tu código va dentro de **`src/app/`**.
3. Crea los componentes con el CLI, igual que en clase (`ng g c ... --skip-tests`).

### Las tres reglas de oro

1. **Nombres exactos.** Archivos, carpetas, clases, selectores y `data-testid` se escriben **tal cual** dice el enunciado. Las pruebas los buscan así.
2. **No toques `src/pruebas/`** ni los archivos de configuración (lista abajo).
3. **Angular 22.** Nada de `*ngFor`, `*ngIf`, `@Input()` ni `NgModule`.

### ¿Qué es un `data-testid`?

Es un atributo HTML que no cambia cómo se ve la página; sirve para que las pruebas encuentren un elemento sin depender del diseño. Ejemplo de la **forma** (no resuelve nada del taller):

```html
<p data-testid="saludo">Hola</p>
```

---

## Paso 4 · Ver tu nota en tu computador

Desde la carpeta del repo:

| Comando | Qué califica |
|---|---|
| `npm run calificar` | El módulo actual (la nota que cuenta) |
| `npm run calificar -- 5` | Solo la Fase 5 |
| `npm run calificar -- 6` | Solo la Fase 6 |
| `npm run calificar -- 7` | Solo la Fase 7 |
| `npm run calificar -- 5.4` | Solo la parte 5.4 (más rápido mientras corriges) |
| `npm run calificar -- M1` | Todo el Módulo 1 (solo para mirar) |

Cada parte de Angular compila tu proyecto, así que tarda unos segundos por parte. Las partes del backend corren con Maven (`mvnw`): la primera vez descarga dependencias y puede tardar unos minutos.

### Cómo leer el resultado

- ✅ todas las pruebas de esa parte pasan.
- 🟡 pasan algunas: debajo dice cuáles fallan y por qué.
- ❌ no pasa ninguna. Si dice **"No compiló"**, lee el mensaje: casi siempre es un archivo con otro nombre o un `imports` olvidado.

---

## Paso 5 · Subir tu trabajo

Desde la carpeta del repo, en este orden:

```bash
git add .
git commit -m "Fase 1"
git push
```

- `git add .` → mete en la caja todos los cambios.
- `git commit -m "..."` → cierra la caja y le pone una etiqueta.
- `git push` → envía la caja a **tu fork** en GitHub.

---

## Paso 6 · Abrir tu Pull Request (solo UNO para los dos módulos)

**Definición técnica:** un *Pull Request* (PR) es una solicitud para que revisen los cambios de tu fork contra el repo original.

**En la vida real:** radicar un documento en ventanilla: queda con número, se revisa y te responden ahí mismo.

1. En **tu fork**, clic en **Contribute → Open pull request**.
2. Revisa que diga: base repository **el de la profe** · base **main** ← head repository **el tuyo** · compare **main**.
3. **Título:** tu nombre completo (por ejemplo `Ana María Pérez Gómez`).
4. Clic en **Create pull request**.

Un solo PR para todas las fases de los dos módulos: cada `git push` lo actualiza solo. **No abras otro.**

---

## Paso 7 · Ver tu nota en GitHub

A los pocos minutos de cada `push`:

- En tu PR aparece un **comentario** con la nota y una tabla por parte.
- El PR tiene una **etiqueta** `Nota X.X`.
- El enlace **"Ver qué falta por corregir"** muestra el detalle de cada prueba.

Para subir la nota: corrige, prueba con `npm run calificar` y vuelve a hacer `git push`.

> [!IMPORTANT]
> **La nota se calcula sobre las fases publicadas.** Cuando sale una fase nueva, tu nota baja hasta que la completes: es normal.

En el Módulo 2 aparece además la etiqueta `Nota M2 X.X` y un comentario nuevo con la tabla de las Fases 5 a 8. La etiqueta y el comentario del Módulo 1 se quedan como estaban.

> [!WARNING]
> **Fechas límite:** Módulo 1, martes 12 de enero de 2027 (plazo ampliado); Módulo 2, domingo 17 de enero de 2027 (11:59 p. m.). Después de esa hora los `push` ya no cambian la nota de ese módulo. Una primera entrega después del cierre queda con la etiqueta `⏰ Fuera de plazo`.

---

## Paso 8 · Cuando se publica una fase nueva

La profe agrega la fase al repo original. Tu fork no se actualiza solo:

1. En **tu fork** en GitHub, clic en **Sync fork → Update branch**.
2. En tu computador, desde la carpeta del repo:

```bash
git pull
npm install
```

3. Abre el nuevo `fases/FASE-N.md` y sigue con el Paso 3.

Si **Sync fork** dice que hay conflictos, es porque modificaste un archivo que no debías (ver abajo). Pide ayuda en la tutoría.

---

## Archivos que NO debes modificar

- `src/pruebas/` (todas las pruebas)
- `scripts/`
- `.github/`
- `package.json` y `package-lock.json`
- `angular.json`, `tsconfig.json`, `tsconfig.app.json` y `tsconfig.spec.json`
- `proxy.conf.json` (viene listo desde la Fase 4)
- `fases/` y `backend/README.md`
- En `backend/api-huella/`: `pom.xml`, `mvnw`, `mvnw.cmd`, `.mvn/` y `src/test/` (las pruebas del backend). Tú escribes solo en `backend/api-huella/src/main/`.

**Si los modificas:** tu PR queda con la etiqueta `⚠️ Revisar` y la profe lo revisa a mano. La nota se calcula igual, **con las pruebas originales**: cambiarlas no sube la nota.

---

## Errores frecuentes

### `ng` o `npm` no se reconoce como comando
Falta instalar Node.js 24 o Angular CLI 22 (o la terminal se abrió antes de instalarlos: ciérrala y ábrela).

### "The Angular CLI requires a minimum Node.js version…"
Tu Node es viejo. Instala Node 24 LTS desde nodejs.org.

### "No encuentro Angular en node_modules"
Te faltó `npm install` en la carpeta del repo.

### "No compiló: No encuentro el archivo src/app/…"
El archivo no existe con **ese nombre exacto** o está en otra carpeta. Revisa mayúsculas, guiones y la ruta.

### "…existe, pero no exporta …"
La clase se llama distinto. En Angular 22 es `TarjetaMascota`, no `TarjetaMascotaComponent`. Revisa también que diga `export class`.

### "Angular no conoce <app-…>"
Usas un componente en una plantilla sin agregarlo al `imports` del componente que lo usa.

### "Lees un input sin paréntesis"
Un `input()` se lee llamándolo: `mascota().nombre`, no `mascota.nombre`.

### "A tu @for le falta track"
Escribe `@for (mascota of mascotas; track mascota.id)`.

### Una prueba de estructura dice "Falta src/app/services"
Git no sube carpetas vacías. Crea dentro de `services/` un archivo vacío llamado `.gitkeep`.

### "Usas routerLink, routerLinkActive o <router-outlet> sin importarlo"

El componente usa algo del router en su plantilla, pero no lo tiene en `imports`. Agrega `RouterLink`, `RouterLinkActive` o `RouterOutlet` (de `@angular/router`) al `imports` de ese componente.

### "El input "id" llegó vacío"

El detalle no recibe el `id` de la URL. Revisa que `app.config.ts` tenga `provideRouter(routes, withComponentInputBinding())`.

### "Comparas un número con un texto"

El `id` de la URL llega como texto (`'3'`) y el de tu mascota es número (`3`). Conviértelo con `Number(this.id())` antes de comparar.

### "Please tell me who you are" al hacer commit
Git no sabe tu nombre. Ejecuta una sola vez (con tus datos):

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu-correo@ejemplo.com"
```

### "Tu backend no compiló: … línea …"

Hay un error de Java en ese archivo y esa línea: un punto y coma, una llave o un `import` que falta. Para ver el detalle, desde `backend/api-huella/` corre `./mvnw compile` (en Windows, `mvnw.cmd compile`).

### "Tu aplicación no arrancó: No encuentro HuellaApiApplication…"

Cambiaste el paquete o el nombre de la clase principal. Debe ser `co.huellaamiga.api.HuellaApiApplication`.

### "No pude ejecutar Maven (mvnw)" o "No encuentro Java"

Instala el **JDK 21** y vuelve a abrir la terminal. Revisa con `java -version`.

### Error 403 al hacer `git push`
Clonaste el repo de la profe en lugar de tu fork. Vuelve al Paso 2 con la URL de **tu** fork.

### Mi nota en el computador no coincide con la de GitHub
Te faltó `git push`, o GitHub aún no termina (mira la pestaña **Checks** del PR).

---

<sub>© 2026 Ana Alvarado · Educadora Tech & Desarrolladora Full Stack · Todos los derechos reservados · linkedin.com/in/ana-alvarado-instructora-full-stack</sub>
