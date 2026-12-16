# 🐾 Fase 6 · Los adoptantes ingresan

**Taller Módulo 2 · Huella Amiga** · Se publica: martes 8 de diciembre · **Checkpoint: lunes 14 de diciembre** · Cierre del Módulo 2: domingo 17 de enero, 11:59 p. m.

---

## 📨 Lo que pide la fundación

> **De:** Coordinación de Adopciones · Fundación Huella Amiga
> **Asunto:** Que cada adoptante entre con su cuenta
>
> Cualquiera puede ver la lista de solicitudes, con correos y teléfonos. Queremos que cada adoptante **entre con su correo y su contraseña**, y que el portal lo salude por su nombre.
>
> Por ahora las cuentas son de Valentina (valentina@huellaamiga.co) y Samuel (samuel@huellaamiga.co).

En esta fase la persona **ingresa** y el portal **sabe quién es**. Proteger las solicitudes para que cada uno vea solo las suyas es la Fase 7.

---

## 🧭 Antes de empezar

1. Sigues en tu mismo fork y en tu mismo Pull Request: **no abras otro**.
2. Actualiza tu fork (README, Paso 8): **Sync fork → Update branch**, luego `git pull` y `npm install`.
3. Con esa actualización llegan:
   - en `pom.xml`, la dependencia **`spring-boot-starter-security-oauth2-resource-server`** (Spring Security, BCrypt y JWT);
   - `backend/api-huella/src/main/java/co/huellaamiga/api/auth/Usuario.java` y `UsuarioRepositorio.java`, con las dos cuentas.

> [!WARNING]
> **Apenas actualices, tus pruebas de la Fase 5 van a fallar con `401`.** No dañaste nada: Spring Security llega con todas las puertas cerradas. Lo primero que haces en esta fase es el `SecurityFilterChain` de la Parte 1 · paso 1, y la Fase 5 vuelve a pasar.

---

## 🎯 Qué vas a construir

Lo mismo que hicimos con Cosecha Viva en la Clase 2, aplicado a Huella Amiga:

| En clase (Cosecha Viva) | Tú (Huella Amiga) |
|---|---|
| `SeguridadConfig` con `PasswordEncoder`, `SecurityFilterChain`, `JwtEncoder` y `JwtDecoder` | Lo mismo |
| `TokenService` que crea y lee el JWT | Lo mismo |
| `AuthController` con `POST /api/auth/login` y `GET /api/auth/yo` | Lo mismo |
| `AuthService` con `cosecha_token` | `AuthService` con **`huella_token`** |
| Página `/login` y "Hola, Laura" + **Salir** | Página `/login` y "Hola, Valentina" + **Salir** |

---

## ☕ Parte 1 · Tu backend (`backend/api-huella/`)

### Lo que ya viene (no lo cambies)

| Archivo | Qué es |
|---|---|
| `auth/Usuario.java` | `record Usuario(int id, String nombre, String correo, String contrasenaCifrada)` |
| `auth/UsuarioRepositorio.java` | Las dos cuentas en memoria y `buscarPorCorreo(correo)` |

| id | Nombre | Correo | Contraseña |
|---|---|---|---|
| 1 | Valentina Cruz | `valentina@huellaamiga.co` | `Huella2026` |
| 2 | Samuel Ortiz | `samuel@huellaamiga.co` | `Patitas2026` |

El repositorio **no** guarda esas contraseñas: guarda su huella BCrypt (los textos que empiezan por `$2a$10$`). Las contraseñas de la tabla son para que pruebes el login, **nunca** para escribirlas en tu código.

### Paso 1 · `seguridad/SeguridadConfig.java`

Una clase `@Configuration` con cuatro `@Bean`:

| Bean | Para qué |
|---|---|
| `PasswordEncoder` → `new BCryptPasswordEncoder()` | Comparar la contraseña que llega con la huella guardada |
| `SecurityFilterChain` | Por ahora: `csrf` deshabilitado, sin sesión (`STATELESS`) y **todas** las rutas abiertas (`anyRequest().permitAll()`). La Fase 7 cierra las solicitudes |
| `JwtEncoder` | Firmar tokens con una clave secreta (HS256) |
| `JwtDecoder` | Comprobar la firma de un token con la misma clave |

La clave secreta debe tener **al menos 32 caracteres**. Por ahora puede vivir en el código; en la Fase 8 la sacas a una variable de entorno.

### Paso 2 · El contrato de tu API

| Método | Ruta | Envía | Respuesta | Errores |
|---|---|---|---|---|
| POST | `/api/auth/login` | `{ "correo": "…", "contrasena": "…" }` | `200` · `{ "token": "…" }` | `401` · `{ "mensaje": "Correo o contraseña incorrectos." }` |
| GET | `/api/auth/yo` | Encabezado `Authorization: Bearer <token>` | `200` · `{ "id": 1, "nombre": "Valentina Cruz", "correo": "valentina@huellaamiga.co" }` | `401` sin token, con un token inventado o con un token alterado |

### Reglas

- El token es un **JWT firmado** (tres partes separadas por punto). Su dato **`sub`** es el **correo** de quien ingresó.
- Correo que no existe y contraseña incorrecta responden **el mismo** `401` con **el mismo** mensaje: así nadie averigua qué correos tienen cuenta.
- `/api/auth/yo` **nunca** responde la contraseña ni su huella: solo `id`, `nombre` y `correo` (crea un `record` aparte para eso).
- `/api/auth/yo` **valida** el token con tu `JwtDecoder`. Leerlo no basta: si alguien cambia el correo dentro del token, la firma ya no coincide y debe responder `401`.
- El catálogo (`/api/mascotas`) y todo lo de la Fase 5 siguen funcionando igual, con o sin token.
- Los `401` salen de tu `@RestControllerAdvice` con el formato `{ "mensaje": "…" }`, como los `404` de la Fase 5.

### Cómo probarlo

Con tu backend corriendo (`./mvnw spring-boot:run`, o `mvnw.cmd spring-boot:run` en Windows), desde **Git Bash**:

```bash
curl -i -X POST http://localhost:8080/api/auth/login -H "Content-Type: application/json" -d '{"correo":"valentina@huellaamiga.co","contrasena":"Huella2026"}'
```

Copia el token y pégalo en https://jwt.io para ver su encabezado y sus datos. Después:

```bash
curl -i http://localhost:8080/api/auth/yo -H "Authorization: Bearer PEGA-AQUI-EL-TOKEN"
```

---

## 🅰️ Parte 2 · Angular (`src/app/`)

### Modelo · `models/usuario.ts`

```typescript
export interface Usuario {
  id: number;
  nombre: string;
  correo: string;
}
```

### Servicio · `services/auth-service.ts`

Clase `AuthService` con `@Service()` e `inject(HttpClient)`:

| Miembro | Qué hace |
|---|---|
| `usuario` | Signal de solo lectura: el `Usuario` con sesión o `null` |
| `estaAutenticado` | `computed`: `true` si hay usuario |
| `ingresar(correo, contrasena): Observable<Usuario>` | `POST /api/auth/login` → guarda el token en `localStorage` con la llave **`huella_token`** → `GET /api/auth/yo` con `Authorization: Bearer <token>` → guarda el usuario y lo entrega |
| `salir()` | Borra `huella_token` y deja `usuario` en `null` |
| Al crearse (constructor) | Si ya hay un `huella_token` guardado, pide `GET /api/auth/yo` con el token: con `200` la sesión sigue; con error, borra el token |

- Si el login responde `401`, **no** guardes nada y deja que el error llegue a quien se suscribió (la página lo muestra).
- Esta fase el encabezado `Authorization` se escribe **a mano** en la petición a `/api/auth/yo`. En la Fase 7 un interceptor lo hará solo.
- **Solo `AuthService` toca `localStorage`.** Ninguna página ni componente.

### Página · `pages/login/login.ts`

Clase `Login`, en la ruta **`login`** (antes de `'**'`), con el título **Ingresar**:

| Qué | `data-testid` |
|---|---|
| Campo **Correo** (`type="email"`) | `input-correo` |
| Campo **Contraseña** (`type="password"`) | `input-contrasena` |
| Botón **Ingresar** | `ingresar` |
| El mensaje de error | `mensaje-error` |

- Al tocar **Ingresar**, llama a `ingresar(correo, contrasena)`.
- Si sale bien, te lleva a **`/mascotas`**.
- Si falla, muestra el `mensaje` del servidor (**Correo o contraseña incorrectos.**). Si no trae mensaje (servidor apagado), usa `mensajeDeError`.

### Encabezado

| Sin sesión | Con sesión |
|---|---|
| Enlace **Ingresar** con `routerLink="/login"` | `data-testid="saludo"` con **Hola, Valentina** (solo el primer nombre) |
| | Botón **Salir** con `data-testid="salir"` que llama a `salir()` |

El enlace **Mis solicitudes** de la Fase 5 se queda.

---

## ✅ Cómo saber que quedó bien

1. Corre tu backend y, en otra terminal, `ng serve`.
2. Entra a `/login`, ingresa como Valentina: el encabezado dice **Hola, Valentina**.
3. Recarga la página (F5): la sesión sigue. En **F12 → Application → Local Storage** ves `huella_token`.
4. Toca **Salir**: vuelve **Ingresar** y `huella_token` desaparece.
5. Intenta con una contraseña equivocada: ves **Correo o contraseña incorrectos.**
6. `npm run calificar -- 6` corre las pruebas de la Fase 6. Corre también `npm run calificar -- 5`: la Fase 5 debe seguir en verde.

Agrega una entrada nueva en `BITACORA-IA.md` (Fase 6), haz commit y `git push`: tu nota del Módulo 2 se actualiza sola en tu mismo PR.

> [!TIP]
> **🤖 Con IA, con cuidado:** la seguridad no se delega. Si una IA te propone `WebSecurityConfigurerAdapter`, contraseñas escritas en el código, `console.log(token)` o el token en la URL (`?token=…`), está desactualizada o es insegura. Escribe tú el código y usa la IA para **revisarlo**.

---

<sub>© 2026 Ana Alvarado · Educadora Tech & Desarrolladora Full Stack · Todos los derechos reservados · linkedin.com/in/ana-alvarado-instructora-full-stack</sub>
