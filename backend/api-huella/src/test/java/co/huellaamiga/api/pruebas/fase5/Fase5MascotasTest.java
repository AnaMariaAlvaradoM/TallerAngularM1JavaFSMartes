package co.huellaamiga.api.pruebas.fase5;

import co.huellaamiga.api.pruebas.PruebaApi;
import org.junit.jupiter.api.Test;
import tools.jackson.databind.JsonNode;

import static org.junit.jupiter.api.Assertions.*;

class Fase5MascotasTest extends PruebaApi {

    @Test
    void listarMascotasDevuelveLasOchoDeLaFundacion() {
        Respuesta r = get("/api/mascotas");
        assertEquals(200, r.estado(), "GET /api/mascotas debería responder 200 (respondió " + r.estado() + ")");
        JsonNode lista = r.json();
        assertTrue(lista != null && lista.isArray(), "GET /api/mascotas debería responder una lista");
        assertEquals(8, lista.size(), "GET /api/mascotas debería devolver las 8 mascotas de MascotaRepositorio");
        JsonNode canela = lista.get(0);
        assertEquals("Canela", canela.path("nombre").asString(), "La primera mascota debería ser Canela");
        for (String campo : new String[] {"id", "nombre", "especie", "edadMeses", "descripcion", "adoptada"}) {
            assertTrue(canela.has(campo), "Cada mascota debería traer el campo \"" + campo + "\"");
        }
    }

    @Test
    void obtenerUnaMascotaPorId() {
        Respuesta r = get("/api/mascotas/4");
        assertEquals(200, r.estado(), "GET /api/mascotas/4 debería responder 200 (respondió " + r.estado() + ")");
        assertEquals("Luna", r.json().path("nombre").asString(), "GET /api/mascotas/4 debería devolver a Luna");
    }

    @Test
    void mascotaQueNoExisteResponde404ConMensaje() {
        Respuesta r = get("/api/mascotas/99");
        assertEquals(404, r.estado(), "GET /api/mascotas/99 debería responder 404 (respondió " + r.estado() + ")");
        assertEquals("Esa mascota no existe.", r.mensaje(),
                "El 404 debería responder { \"mensaje\": \"Esa mascota no existe.\" } (usa tu @RestControllerAdvice)");
    }
}
