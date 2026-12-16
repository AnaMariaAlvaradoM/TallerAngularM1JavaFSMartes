package co.huellaamiga.api.pruebas.fase7;

import co.huellaamiga.api.pruebas.PruebaApi;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class Fase7ProtegidasTest extends PruebaApi {

    @Test
    void listarSolicitudesSinTokenResponde401() {
        Respuesta r = enviar("GET", "/api/solicitudes", null, null);
        assertEquals(401, r.estado(), "GET /api/solicitudes sin el encabezado Authorization debería responder 401 (respondió " + r.estado()
                + "). Revisa requestMatchers(\"/api/solicitudes/**\").authenticated() y oauth2ResourceServer en tu SecurityFilterChain");
    }

    @Test
    void registrarSinTokenResponde401() {
        Respuesta r = enviar("POST", "/api/solicitudes", null, solicitud(1, "Laura Gómez", "laura@correo.co", "Tengo patio y tiempo"));
        assertEquals(401, r.estado(), "POST /api/solicitudes sin token debería responder 401 (respondió " + r.estado() + ")");
    }

    @Test
    void retirarSinTokenResponde401() {
        Respuesta r = enviar("DELETE", "/api/solicitudes/HUE-1001", null, null);
        assertEquals(401, r.estado(), "DELETE /api/solicitudes/{codigo} sin token debería responder 401 (respondió " + r.estado() + ")");
    }

    @Test
    void conUnTokenInventadoResponde401() {
        Respuesta r = enviar("GET", "/api/solicitudes", "aaa.bbb.ccc", null);
        assertEquals(401, r.estado(), "GET /api/solicitudes con un token inventado debería responder 401 (respondió " + r.estado() + ")");
    }

    @Test
    void lasMascotasYElLoginSiguenAbiertos() {
        Respuesta mascotas = enviar("GET", "/api/mascotas", null, null);
        assertEquals(200, mascotas.estado(), "GET /api/mascotas sin token debería seguir respondiendo 200: el catálogo es público (respondió " + mascotas.estado() + ")");
        Respuesta login = login(SAMUEL, CLAVE_SAMUEL);
        assertEquals(200, login.estado(), "POST /api/auth/login sin token debería seguir respondiendo 200: si lo cierras, nadie puede ingresar (respondió " + login.estado() + ")");
    }

    @Test
    void conElTokenDeValentinaPuedeListar() {
        Respuesta r = get("/api/solicitudes");
        assertEquals(200, r.estado(), "GET /api/solicitudes con el token de Valentina debería responder 200 (respondió " + r.estado() + ")");
    }
}
