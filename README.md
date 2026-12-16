# 🐾 Huella Amiga · Portal de Adopción de Mascotas

Portal web desarrollado en **Angular 22** conectado a una API REST en **Spring Boot** para la fundación ficticia **Huella Amiga**, orientado a publicar perros y gatos en adopción, gestionar favoritas y enviar solicitudes de adopción.

---

## ✨ Qué hace la aplicación

- **Portada (`/`):** Muestra un mensaje de bienvenida, un enlace directo al catálogo y una vista rápida de 3 mascotas disponibles.
- **Listado de mascotas (`/mascotas`):** Consulta las mascotas desde la API, permite buscar por nombre en tiempo real (sin distinguir mayúsculas/minúsculas), filtrar únicamente las que siguen disponibles y marcar favoritas.
- **Detalle de mascota (`/mascotas/:id`):** Muestra la información completa de la mascota seleccionada. Si sigue disponible, habilita el formulario para enviar una solicitud de adopción (`POST /api/solicitudes`); si ya fue adoptada, informa que no recibe nuevas solicitudes; si el ID no existe (`404`), muestra una vista de *Mascota no encontrada*.
- **Mi lista (`/mi-lista`):** Reúne las mascotas marcadas como favoritas mediante estado compartido (`FavoritosStore`), sincronizado en tiempo real con el contador del encabezado.
- **Manejo de estados y errores:** Indicadores de carga, traducción amigable de errores HTTP (`0`, `404`, `500+`, etc.) y página `404` (`**`) para rutas inexistentes.

---

## 🛠️ Tecnologías y arquitectura

- **Frontend:** Angular 22 (componentes standalone, `@if` / `@for` / `@empty`, `input()` / `output()`, `signal()` / `computed()`, `@Service()`, `inject(HttpClient)`, `withComponentInputBinding()`, lazy loading con `loadComponent`).
- **Backend (Módulo 1):** API REST en Spring Boot (`backend/api-modulo1.jar`) con datos en memoria y proxy configurado en [`proxy.conf.json`](proxy.conf.json) (`/api` → `http://localhost:8080`).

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

## 📋 Requisitos previos

- **Node.js** 24 LTS (`node -v`)
- **Angular CLI** 22 (`ng version`)
- **JDK** 21 (`java -version`)

---

## 🚀 Cómo correr la aplicación

Necesitas **dos terminales** abiertas en la raíz del repositorio:

### 1. Levantar el backend

```bash
java -jar backend/api-modulo1.jar
```

Cuando aparezca `Started ApiModulo1Application`, la API estará escuchando en `http://localhost:8080` (puedes comprobarlo abriendo `http://localhost:8080/api/mascotas`).

| Método | Endpoint | Descripción |
|---|---|---|
| `GET` | `/api/mascotas` | Lista todas las mascotas (`200`) |
| `GET` | `/api/mascotas/{id}` | Obtiene una mascota por ID (`200` · `404`) |
| `POST` | `/api/solicitudes` | Registra una solicitud de adopción (`201` · `400` · `404`) |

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

### 2. Levantar el frontend

Instala las dependencias (solo la primera vez):

```bash
npm install
```

Inicia el servidor de desarrollo de Angular (con el proxy activo hacia `/api`):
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
npm start
```

*(También puedes ejecutar `ng serve --open`).*

Abre en tu navegador: **`http://localhost:4200`**.

---

## 🧪 Cómo correr las pruebas del taller

Para verificar todas las fases publicadas o una fase específica:

```bash
npm run calificar
npm run calificar -- 4
```

---

## 📸 Capturas de pantalla

### 1. Listado de mascotas
![Listado de mascotas](docs/capturas/listado.png)

### 2. Detalle de mascota con formulario de solicitud
![Detalle con formulario de solicitud](docs/capturas/detalle-formulario.png)

### 3. Mensaje de error ante fallo del servidor
![Mensaje de error](docs/capturas/mensaje-error.png)
