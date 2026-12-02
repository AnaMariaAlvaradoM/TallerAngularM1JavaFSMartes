package co.huellaamiga.api.pruebas;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.json.JsonMapper;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;

import static org.junit.jupiter.api.Assertions.*;

// Base de todas las pruebas del backend. No es un archivo de pruebas.
// Levanta TU aplicación y le habla por HTTP, igual que lo haría Angular o Postman.
// Desde la Fase 6: si tu API ya tiene login, entra como Valentina y manda el token,
// para que las pruebas de una fase sigan pasando cuando otra fase protege las rutas.
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@ActiveProfiles("test")
public abstract class PruebaApi {

    protected static final String VALENTINA = "valentina@huellaamiga.co";
    protected static final String CLAVE_VALENTINA = "Huella2026";
    protected static final String SAMUEL = "samuel@huellaamiga.co";
    protected static final String CLAVE_SAMUEL = "Patitas2026";

    private static final HttpClient HTTP = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(10))
            .build();
    protected static final JsonMapper JSON = JsonMapper.builder().build();

    @Value("${local.server.port}")
    private int puerto;

    private String sesion;
    private boolean sesionBuscada;

    protected record Respuesta(int estado, String cuerpo) {

        public JsonNode json() {
            try {
                return JSON.readTree(cuerpo == null || cuerpo.isBlank() ? "null" : cuerpo);
            } catch (Exception e) {
                fail("La respuesta no es un JSON válido: " + resumir(cuerpo));
                return null;
            }
        }

        public String mensaje() {
            JsonNode nodo = json();
            return nodo != null && nodo.has("mensaje") ? nodo.get("mensaje").asString() : "";
        }
    }

    // ---------- Peticiones (con la sesión de Valentina si tu API ya tiene login) ----------

    protected Respuesta get(String ruta) {
        return enviar("GET", ruta, sesion(), null);
    }

    protected Respuesta post(String ruta, String cuerpoJson) {
        return enviar("POST", ruta, sesion(), cuerpoJson);
    }

    protected Respuesta delete(String ruta) {
        return enviar("DELETE", ruta, sesion(), null);
    }

    protected Respuesta enviar(String metodo, String ruta, String token, String cuerpoJson) {
        HttpRequest.Builder peticion = HttpRequest.newBuilder(URI.create("http://localhost:" + puerto + ruta))
                .timeout(Duration.ofSeconds(20))
                .header("Accept", "application/json");
        if (token != null) {
            peticion.header("Authorization", "Bearer " + token);
        }
        if (cuerpoJson != null) {
            peticion.header("Content-Type", "application/json");
            peticion.method(metodo, HttpRequest.BodyPublishers.ofString(cuerpoJson, StandardCharsets.UTF_8));
        } else {
            peticion.method(metodo, HttpRequest.BodyPublishers.noBody());
        }
        try {
            HttpResponse<String> r = HTTP.send(peticion.build(), HttpResponse.BodyHandlers.ofString(StandardCharsets.UTF_8));
            return new Respuesta(r.statusCode(), r.body());
        } catch (Exception e) {
            fail("No pude hablar con tu API en " + metodo + " " + ruta + ": " + e.getMessage());
            return null;
        }
    }

    // ---------- Sesión ----------

    protected Respuesta login(String correo, String contrasena) {
        return enviar("POST", "/api/auth/login", null,
                "{\"correo\":\"" + correo + "\",\"contrasena\":\"" + contrasena + "\"}");
    }

    // El token de Valentina si tu API ya tiene login (Fase 6); si no, null.
    private String sesion() {
        if (!sesionBuscada) {
            sesionBuscada = true;
            Respuesta r = login(VALENTINA, CLAVE_VALENTINA);
            if (r.estado() == 200) {
                JsonNode nodo = r.json();
                if (nodo != null && nodo.has("token")) {
                    sesion = nodo.get("token").asString();
                }
            }
        }
        return sesion;
    }

    // ---------- Solicitudes ----------

    protected static String solicitud(int mascotaId, String nombre, String correo, String motivo) {
        return "{\"mascotaId\":" + mascotaId + ",\"nombreCompleto\":\"" + nombre + "\",\"correo\":\"" + correo
                + "\",\"motivo\":\"" + motivo + "\"}";
    }

    protected JsonNode registrarOk(int mascotaId) {
        Respuesta r = post("/api/solicitudes", solicitud(mascotaId, "Laura Gómez", "laura@correo.co", "Tengo patio y tiempo"));
        assertEquals(201, r.estado(), "POST /api/solicitudes con datos válidos debería responder 201. Respondió "
                + r.estado() + ": " + resumir(r.cuerpo()));
        JsonNode nodo = r.json();
        assertTrue(nodo != null && nodo.has("codigo"), "La respuesta del POST debería traer el campo \"codigo\"");
        return nodo;
    }

    protected boolean listaTiene(String codigo) {
        Respuesta r = get("/api/solicitudes");
        assertEquals(200, r.estado(), "GET /api/solicitudes debería responder 200 (respondió " + r.estado() + ")");
        for (JsonNode s : r.json()) {
            if (codigo.equals(s.path("codigo").asString())) {
                return true;
            }
        }
        return false;
    }

    protected static String resumir(String texto) {
        if (texto == null) return "(vacío)";
        return texto.length() > 160 ? texto.substring(0, 160) + "…" : texto;
    }
}
