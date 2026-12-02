# 🔌 Backend de Huella Amiga

## Módulo 2 · Tu propio backend: `api-huella/`

Desde la **Fase 5** escribes tu backend en **Spring Boot**, en la carpeta `api-huella/`. Ya trae el arranque (`HuellaApiApplication`), las mascotas en memoria (`MascotaRepositorio`) y los modelos de las solicitudes. Tú escribes los controladores, el servicio y el manejo de errores. El contrato está en `fases/FASE-5.md`.

```bash
cd backend/api-huella
./mvnw spring-boot:run
```

En Windows: `mvnw.cmd spring-boot:run`. Queda en `http://localhost:8080`, el mismo puerto de antes: el proxy de Angular no cambia.

Escribe solo en `api-huella/src/main/`. No modifiques `pom.xml`, `mvnw`, `mvnw.cmd`, `.mvn/` ni `src/test/` (ahí están las pruebas del backend).

---

## Módulo 1 · `api-modulo1` (ya no se usa desde la Fase 5)


Backend pequeño en **Spring Boot** con los datos en memoria. Lo usas en la **Fase 4** para ver tu portal de Huella Amiga funcionando con una API de verdad. **No lo modifiques**: es parte del material del taller.

## Cómo correrlo

1. Verifica que tienes **JDK 21**: `java -version`.
2. Desde la **raíz de tu repo**, en una terminal aparte:

```bash
java -jar backend/api-modulo1.jar
```

3. Cuando veas `Started ApiModulo1Application`, abre `http://localhost:8080/api/mascotas`: debes ver un JSON con las mascotas.
4. En otra terminal: `ng serve`. El `proxy.conf.json` reenvía todo lo que empiece por `/api/` al puerto 8080.

Para detenerlo: `Ctrl + C` en su terminal.

## Endpoints de Huella Amiga

| Método | URL | Respuestas |
|---|---|---|
| GET | `/api/mascotas` | `200` lista |
| GET | `/api/mascotas/{id}` | `200` · `404` |
| POST | `/api/solicitudes` | `201` `{ "codigo": "HUE-1001" }` · `400` (campos vacíos o correo inválido) · `404` (mascota que no existe) |

Para practicar estados: `?demora=3000` responde 3 segundos después y `?simularError=500` responde con error 500, en cualquier ruta.

> Las solicitudes se guardan en memoria: al detener el backend se borran. Es normal.

## Si algo falla

- **`java` no se reconoce:** falta instalar el JDK 21 o agregarlo al PATH.
- **`Port 8080 was already in use`:** ya tienes el backend abierto en otra terminal (o la API de clase). Ciérralo y vuelve a correrlo.

El código fuente está en `backend/api-modulo1/` por si quieres ver cómo está hecho; en el Módulo 2 construyes el tuyo.

---

<sub>© 2026 Ana Alvarado · Educadora Tech & Desarrolladora Full Stack · Todos los derechos reservados · linkedin.com/in/ana-alvarado-instructora-full-stack</sub>
