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

### 2. Levantar el frontend

Instala las dependencias (solo la primera vez):

```bash
npm install
```

Inicia el servidor de desarrollo de Angular (con el proxy activo hacia `/api`):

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
