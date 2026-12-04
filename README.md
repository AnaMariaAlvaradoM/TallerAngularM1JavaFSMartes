# 🐾 Huella Amiga

Portal web para consultar mascotas disponibles, guardar favoritas y enviar solicitudes de adopción. El frontend está construido con Angular 22 y consume una API REST de Spring Boot incluida en el repositorio.

## Funcionalidades

- Listado de mascotas obtenido desde la API.
- Búsqueda por nombre y filtro de mascotas disponibles.
- Detalle individual mediante rutas dinámicas.
- Lista compartida de mascotas favoritas.
- Formulario para enviar solicitudes de adopción.
- Estados de carga y mensajes claros ante errores de conexión o del servidor.
- Página 404 para direcciones desconocidas.

## Tecnologías

- Angular 22
- TypeScript 6
- Signals y componentes standalone
- Angular Router y HttpClient
- Spring Boot
- Vitest

## Requisitos

- Node.js 24 LTS
- npm 10 o superior
- JDK 21

Comprueba las versiones instaladas:

```bash
node -v
npm -v
java -version
```

## Instalación

Desde la raíz del repositorio:

```bash
npm install
```

## Ejecución

### 1. Iniciar el backend

En una terminal, desde la raíz del repositorio:

```bash
java -jar backend/api-modulo1.jar
```

Cuando aparezca `Started ApiModulo1Application`, verifica que la API responda en:

```text
http://localhost:8080/api/mascotas
```

### 2. Iniciar el frontend

En otra terminal, desde la raíz del repositorio:

```bash
npm start
```

Abre la aplicación en:

```text
http://localhost:4200
```

El proxy de Angular reenvía las peticiones `/api` al backend en el puerto `8080`.

## API utilizada

| Método | Endpoint             | Descripción                            |
| ------ | -------------------- | -------------------------------------- |
| `GET`  | `/api/mascotas`      | Consulta todas las mascotas            |
| `GET`  | `/api/mascotas/{id}` | Consulta una mascota por identificador |
| `POST` | `/api/solicitudes`   | Envía una solicitud de adopción        |

## Pruebas

Para ejecutar la calificación completa del Módulo 1:

```bash
npm run calificar -- M1
```

También puedes comprobar la compilación de producción:

```bash
npm run build
```

## Capturas

Las imágenes deben guardarse dentro de `capturas/` con los nombres indicados a continuación.

### Listado de mascotas

![Listado de mascotas](capturas/listado.png)

### Detalle y formulario de adopción

![Detalle con formulario de adopción](capturas/detalle-formulario.png)

### Manejo de errores

![Mensaje de error del servidor](capturas/mensaje-error.png)

## Documentación adicional

- [Bitácora de uso de IA](BITACORA-IA.md)
- [Instrucciones del backend](backend/README.md)
- [Enunciados de las fases](fases/)
