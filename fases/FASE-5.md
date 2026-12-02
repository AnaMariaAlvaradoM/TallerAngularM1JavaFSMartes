# 🐾 Fase 5 · Tu propio backend y retirar una solicitud

**Taller Módulo 2 · Huella Amiga** · Se publica: martes 1 de diciembre · **Checkpoint: lunes 7 de diciembre** · Cierre del Módulo 2: domingo 17 de enero, 11:59 p. m.

---

## 📨 Lo que pide la fundación

> **De:** Coordinación de Adopciones · Fundación Huella Amiga
> **Asunto:** El portal funciona. Ahora necesitamos nuestro propio sistema
>
> El sistema que nos prestaron para la API se acaba: necesitamos **nuestro propio backend**. Y pasó algo: una persona envió una solicitud por Luna, encontró otro hogar y no tuvo cómo retirarla. Queremos una página "Mis solicitudes" donde se pueda **retirar** una solicitud.

---

## 🧭 Antes de empezar

1. Sigues en tu mismo fork y en tu mismo Pull Request: **no abras otro**.
2. Actualiza tu fork (README, Paso 8): **Sync fork → Update branch**, luego `git pull` y `npm install`.
3. Con esa actualización llega la carpeta **`backend/api-huella/`**: un proyecto Spring Boot que ya trae las mascotas y los modelos. Ahí escribes tu backend.
4. Necesitas **JDK 21** (`java -version`).

Desde esta fase, `npm run calificar` califica solo el **Módulo 2**. Tu nota del Módulo 1 ya quedó guardada en la etiqueta **Nota X.X** de tu PR; la nueva sale en **Nota M2 X.X**.

---

## 🎯 Qué vas a construir

Lo mismo que hicimos con Cosecha Viva en la Clase 1, aplicado a Huella Amiga:

| En clase (Cosecha Viva) | Tú (Huella Amiga) |
|---|---|
| `ProductoController` con `GET` | `MascotaController` con `GET` |
| `PedidoController` con `GET`, `POST` y `DELETE` | `SolicitudController` con `GET`, `POST` y `DELETE` |
| Errores en JSON con `@RestControllerAdvice` | Errores en JSON con `@RestControllerAdvice` |
| `PedidosApi.cancelar(id)` | `SolicitudesApi.retirar(codigo)` |
| Página "Mis pedidos" con **Cancelar** | Página "Mis solicitudes" con **Retirar** |

---

## ☕ Parte 1 · Tu backend (`backend/api-huella/`)

### Lo que ya viene (no lo cambies de lugar)

| Archivo | Qué es |
|---|---|
| `HuellaApiApplication.java` | El arranque. No cambies el paquete `co.huellaamiga.api` ni el nombre de la clase |
| `mascota/Mascota.java` | La mascota (`record`) |
| `mascota/MascotaRepositorio.java` | Las 8 mascotas en memoria: `listar()` y `buscar(id)` |
| `solicitud/SolicitudAdopcion.java` | Lo que envía Angular: `mascotaId`, `nombreCompleto`, `correo`, `motivo` |
| `solicitud/SolicitudRegistrada.java` | Lo que responde tu API: `codigo`, `mascotaId`, `nombreMascota`, `nombreCompleto`, `correo`, `motivo` |

### El contrato de tu API

| Método | Ruta | Respuesta | Errores |
|---|---|---|---|
| GET | `/api/mascotas` | `200` · las 8 mascotas | |
| GET | `/api/mascotas/{id}` | `200` · la mascota | `404` · `{ "mensaje": "Esa mascota no existe." }` |
| POST | `/api/solicitudes` | `201` · la `SolicitudRegistrada` | `400` · `{ "mensaje": "Faltan datos de la solicitud." }` si falta un dato · `400` · `{ "mensaje": "El correo no es válido." }` · `404` · `{ "mensaje": "Esa mascota no existe." }` |
| GET | `/api/solicitudes` | `200` · la lista de solicitudes | |
| DELETE | `/api/solicitudes/{codigo}` | **`204`** sin cuerpo | `404` · `{ "mensaje": "Esa solicitud no existe." }` |

### Reglas

- El código de una solicitud empieza por **`HUE-`** y **nunca se repite**, aunque se retire alguna. Usa un contador (`AtomicInteger`), no el tamaño de la lista.
- Los errores salen de **una sola clase** con `@RestControllerAdvice`, siempre con el formato `{ "mensaje": "…" }`.
- Las solicitudes viven en memoria (una lista en tu servicio): al reiniciar, se borran. Es normal.

### Cómo correrlo

Desde `backend/api-huella/`:

```bash
./mvnw spring-boot:run
```

En Windows: `mvnw.cmd spring-boot:run`. En macOS o Linux, si dice "permiso denegado", corre una vez `chmod +x mvnw`. La primera vez descarga Maven y las dependencias: tarda unos minutos. Abre `http://localhost:8080/api/mascotas`. Ya no usas `api-modulo1.jar`: el proxy de Angular ahora le habla a **tu** backend en el 8080.

---

## 🅰️ Parte 2 · Angular (`src/app/`)

### Modelo · `models/solicitud-registrada.ts`

```typescript
export interface SolicitudRegistrada {
  codigo: string; mascotaId: number; nombreMascota: string;
  nombreCompleto: string; correo: string; motivo: string;
}
```

### Servicio · `services/solicitudes-api.ts`

Clase `SolicitudesApi` con `@Service()` e `inject(HttpClient)`:

| Método | Petición |
|---|---|
| `listar(): Observable<SolicitudRegistrada[]>` | `GET /api/solicitudes` |
| `retirar(codigo: string): Observable<void>` | `DELETE /api/solicitudes/{codigo}` |

### Página · `pages/mis-solicitudes/mis-solicitudes.ts`

Clase `MisSolicitudes`, en la ruta **`mis-solicitudes`** (antes de `'**'`), con el título **Mis solicitudes**:

| Qué | `data-testid` |
|---|---|
| Una fila por solicitud, con el nombre de la mascota y el código | `solicitud` |
| Un botón **Retirar** en cada fila | `retirar` |
| Si no hay solicitudes: "Aún no has enviado solicitudes." | `sin-solicitudes` |
| El mensaje de error | `mensaje-error` |

- **Primero el servidor, después la pantalla:** al tocar **Retirar**, llama a `retirar(codigo)` y quita la fila **solo** cuando la API responde `204` (dentro del `next`).
- Si la API responde un error, la fila **se queda** y se ve el `mensaje` que mandó el servidor. Si no trae mensaje (por ejemplo, el servidor está apagado), usa `mensajeDeError`.

### Encabezado

Un enlace **Mis solicitudes** con `routerLink="/mis-solicitudes"` y `routerLinkActive="activo"`.

---

## ✅ Cómo saber que quedó bien

1. Corre tu backend y, en otra terminal, `ng serve`.
2. Envía una solicitud desde el detalle de una mascota y entra a **Mis solicitudes**.
3. Toca **Retirar**: en **F12 → Network** debe aparecer `DELETE … 204` y la fila desaparece.
4. `npm run calificar -- 5` corre las pruebas de la Fase 5 (backend con JUnit y Angular con Vitest). La primera vez Maven descarga dependencias: puede tardar unos minutos.

Agrega una entrada nueva en `BITACORA-IA.md` (Fase 5), haz commit y `git push`: tu nota del Módulo 2 se actualiza sola en tu mismo PR.

---

<sub>© 2026 Ana Alvarado · Educadora Tech & Desarrolladora Full Stack · Todos los derechos reservados · linkedin.com/in/ana-alvarado-instructora-full-stack</sub>
