# 🐾 Fase 7 · Cada adoptante, sus solicitudes

**Taller Módulo 2 · Huella Amiga** · Se publica: martes 15 de diciembre · **Checkpoint: lunes 11 de enero** (cubre el receso) · Cierre del Módulo 2: domingo 17 de enero, 11:59 p. m.

---

## 📨 Lo que pide la fundación

> **De:** Coordinación de Adopciones · Fundación Huella Amiga
> **Asunto:** Que nadie vea ni retire lo que no es suyo
>
> Ya cada adoptante entra con su cuenta. Pero la lista de solicitudes sigue abierta: cualquiera, incluso sin entrar, ve los correos y teléfonos de todos.
>
> Queremos que **cada persona vea solo sus solicitudes** y que **nadie pueda retirar la de otro**. Y si alguien entra a "Mis solicitudes" sin haber ingresado, que el portal lo mande a ingresar y después lo devuelva ahí mismo.

En esta fase el servidor **exige** el token en las solicitudes y sabe de quién es cada una. Angular manda el token **solo**, en todas las peticiones, y cierra la página privada.

---

## 🧭 Antes de empezar

1. Sigues en tu mismo fork y en tu mismo Pull Request: **no abras otro**.
2. Actualiza tu fork (README, Paso 8): **Sync fork → Update branch**, luego `git pull` y `npm install`.
3. Revisa que la Fase 6 esté en verde: `npm run calificar -- 6`. Esta fase se construye sobre tu login.

---

## 🎯 Qué vas a construir

Lo mismo que hicimos con Cosecha Viva en la Clase 3, aplicado a Huella Amiga:

| En clase (Cosecha Viva) | Tú (Huella Amiga) |
|---|---|
| `/api/pedidos/**` exige token; productos y login abiertos | `/api/solicitudes/**` exige token; mascotas y login abiertos |
| Cada pedido guarda el correo de su cliente (sale del token) | Cada solicitud guarda el correo de su dueño (sale del token) |
| `DELETE` de un pedido ajeno → `403` "Ese pedido es de otro cliente." | `DELETE` de una solicitud ajena → `403` "Esa solicitud es de otra persona." |
| `authInterceptor` y `erroresInterceptor` en `app.config.ts` | Lo mismo |
| `autenticadoGuard` en `mis-pedidos` con `returnUrl` | `autenticadoGuard` en `mis-solicitudes` con `returnUrl` |

---

## ☕ Parte 1 · Tu backend (`backend/api-huella/`)

### Paso 1 · Cierra las solicitudes en tu `SecurityFilterChain`

En `seguridad/SeguridadConfig.java`, cambia las reglas:

| Ruta | Regla |
|---|---|
| `/api/solicitudes/**` | `.authenticated()`: sin un token válido, `401` |
| Todo lo demás (`/api/mascotas/**`, `/api/auth/**`) | `.permitAll()` |

- El orden importa: primero `requestMatchers("/api/solicitudes/**").authenticated()` y **al final** `anyRequest().permitAll()`. Al revés, Spring no arranca.
- Agrega `.oauth2ResourceServer(servidor -> servidor.jwt(Customizer.withDefaults()))`: así Spring lee el encabezado `Authorization: Bearer …` y comprueba la firma con **tu** `JwtDecoder` de la Fase 6. Sin esta línea, todas las solicitudes responden `403`, aun con token.

### Paso 2 · Cada solicitud sabe de quién es

En `SolicitudController`, pide quién hace la petición con `@AuthenticationPrincipal Jwt token`. Su correo es `token.getSubject()` (el `sub` que pusiste en la Fase 6).

En `SolicitudService`:

| Método | Regla |
|---|---|
| `GET /api/solicitudes` | Devuelve **solo** las solicitudes del correo del token |
| `POST /api/solicitudes` | Guarda la solicitud con su dueño: el correo del **token**, nunca el que venga escrito en el formulario |
| `DELETE /api/solicitudes/{codigo}` | Si el código no existe → `404` `{ "mensaje": "Esa solicitud no existe." }`. Si existe pero es de otra persona → **`403`** `{ "mensaje": "Esa solicitud es de otra persona." }` y **no** se borra. Si es tuya → `204` |

- El `403` sale de tu `@RestControllerAdvice`, con una excepción nueva (por ejemplo `AccesoDenegadoException`), igual que el `404` y el `401`.
- El dueño lo puedes guardar como un campo nuevo o en un `Map<String, String>` (código → correo). La respuesta JSON de cada solicitud **no cambia**: las pruebas de la Fase 5 la siguen revisando.

### Cómo probarlo (Git Bash)

```bash
curl -i http://localhost:8080/api/solicitudes
```

Debe responder `401`. Ingresa como Valentina, copia el token y repite con `-H "Authorization: Bearer EL-TOKEN"`: ahora `200`. Crea una solicitud con el token de Valentina e intenta retirarla con el token de Samuel: `403`.

---

## 🅰️ Parte 2 · Angular (`src/app/`)

### Paso 3 · `interceptors/auth-interceptor.ts`

```typescript
export const authInterceptor: HttpInterceptorFn = (req, next) => { … };
```

- Si hay `huella_token` en `localStorage`, manda la petición **clonada** con `req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })`.
- Si no hay token, la deja pasar tal cual (`next(req)`): nada de `Bearer null`.
- Lee el token **dentro** de la función, en cada petición.
- Para la llave, exporta la constante desde `auth-service.ts` (`export const LLAVE_TOKEN = 'huella_token';`) e impórtala.

### Paso 4 · `interceptors/errores-interceptor.ts`

```typescript
export const erroresInterceptor: HttpInterceptorFn = (req, next) => { … };
```

Con `next(req).pipe(catchError(…))`:

| Respuesta | Qué hace |
|---|---|
| `401` y **no** estás en `/login` | Llama a `salir()` de `AuthService` y navega a `/login` con `queryParams: { returnUrl: router.url }` |
| `401` estando en `/login` | Nada: es una contraseña incorrecta, la página de login la muestra |
| `403` y cualquier otro | Nada: la sesión sigue |
| Siempre | Devuelve el error con `throwError(() => error)` para que la página también se entere |

> [!WARNING]
> **Ojo con el ciclo (NG0200).** Tu `AuthService` hace una petición en su constructor (Fase 6), y esa petición pasa por este interceptor. Si el interceptor hace `inject(AuthService)` al comenzar, Angular estaría pidiendo `AuthService` mientras lo construye: error `NG0200: Circular dependency`, y la sesión no se recupera al recargar. Por eso aquí **no** se pide `AuthService` al comenzar: pide `const injector = inject(Injector);` y, dentro del `catchError`, usa `injector.get(AuthService).salir()`. En clase lo resolvimos de otra forma (sacando la carga del constructor); en el taller no se cambia el constructor porque las pruebas de la Fase 6 lo revisan.

### Paso 5 · Registra los dos en `app.config.ts`

```typescript
provideHttpClient(withInterceptors([authInterceptor, erroresInterceptor])),
```

- **Deja** el encabezado escrito a mano en `obtenerPerfil()` de `AuthService`: las pruebas de la Fase 6 revisan `AuthService` sin interceptores. El interceptor pone el mismo valor, así que no se duplica.
- Ningún otro servicio escribe `Authorization` a mano.

### Paso 6 · `guards/autenticado-guard.ts`

```typescript
export const autenticadoGuard: CanActivateFn = (route, state) => { … };
```

- Si hay `huella_token`, devuelve `true`.
- Si no, devuelve `inject(Router).createUrlTree(['/login'], { queryParams: { returnUrl: state.url } })`. Un `UrlTree`, no `false` + `navigate`.
- Ponlo en la ruta `mis-solicitudes`: `canActivate: [autenticadoGuard]`. Las rutas de mascotas siguen **públicas** (el detalle tiene el formulario, pero si alguien lo envía sin sesión, el servidor responde `401` y tu interceptor de errores lo manda a ingresar y lo devuelve a esa mascota).

### Paso 7 · Login devuelve a donde ibas

En `pages/login/login.ts`, después de ingresar, navega a `returnUrl` si viene en la dirección (`inject(ActivatedRoute).snapshot.queryParamMap.get('returnUrl')`) y, si no, a `/mascotas` como antes.

---

## ✅ Cómo saber que quedó bien

1. Corre tu backend y, en otra terminal, `ng serve`.
2. Sin ingresar, abre `/mis-solicitudes`: terminas en `/login?returnUrl=%2Fmis-solicitudes`.
3. Ingresa como Valentina: vuelves a **Mis solicitudes**. En **F12 → Network**, `GET /api/solicitudes` lleva `Authorization: Bearer …`.
4. Envía una solicitud como Valentina, sal, ingresa como Samuel: en su lista **no** aparece la de Valentina.
5. Recarga con F5: la sesión sigue (si no sigue, revisa el aviso del ciclo en el Paso 4).
6. En **Application → Local Storage**, cambia una letra de `huella_token` y recarga **Mis solicitudes**: terminas en el login.
7. `npm run calificar -- 7`. Corre también `npm run calificar -- 6` y `npm run calificar -- 5`: deben seguir en verde.

Agrega una entrada nueva en `BITACORA-IA.md` (Fase 7), haz commit y `git push`: tu nota del Módulo 2 se actualiza sola en tu mismo PR.

> [!TIP]
> **🤖 Con IA, con cuidado:** si una IA te propone `class AuthInterceptor implements HttpInterceptor`, `class AuthGuard implements CanActivate`, `.permitAll()` en todo para que "funcione", o el token en la URL (`?token=…`), está desactualizada o es insegura. Y recuerda: el guard solo cuida la pantalla; quien protege los datos es el servidor.

---

<sub>© 2026 Ana Alvarado · Educadora Tech & Desarrolladora Full Stack · Todos los derechos reservados · linkedin.com/in/ana-alvarado-instructora-full-stack</sub>
