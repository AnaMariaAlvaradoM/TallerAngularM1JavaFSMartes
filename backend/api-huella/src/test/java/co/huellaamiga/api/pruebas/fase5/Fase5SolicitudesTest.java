package co.huellaamiga.api.pruebas.fase5;

import co.huellaamiga.api.pruebas.PruebaApi;
import org.junit.jupiter.api.Test;
import tools.jackson.databind.JsonNode;

import static org.junit.jupiter.api.Assertions.*;

class Fase5SolicitudesTest extends PruebaApi {

    @Test
    void registrarUnaSolicitudResponde201ConCodigo() {
        JsonNode registrada = registrarOk(3);
        assertTrue(registrada.path("codigo").asString().startsWith("HUE-"), "El código debería empezar por \"HUE-\" (por ejemplo HUE-1001)");
        assertEquals("Rocky", registrada.path("nombreMascota").asString(), "La solicitud registrada debería traer nombreMascota (la mascota 3 es Rocky)");
        assertEquals(3, registrada.path("mascotaId").asInt(), "La solicitud registrada debería traer el mascotaId");
    }

    @Test
    void laSolicitudRegistradaApareceEnLaLista() {
        String codigo = registrarOk(2).path("codigo").asString();
        assertTrue(listaTiene(codigo), "Después de registrarla, GET /api/solicitudes debería incluir la solicitud " + codigo);
    }

    @Test
    void solicitudSinDatosResponde400ConMensaje() {
        Respuesta r = post("/api/solicitudes", solicitud(1, "Laura Gómez", "laura@correo.co", ""));
        assertEquals(400, r.estado(), "Una solicitud sin motivo debería responder 400 (respondió " + r.estado() + ")");
        assertEquals("Faltan datos de la solicitud.", r.mensaje(), "El 400 debería traer el mensaje \"Faltan datos de la solicitud.\"");
    }

    @Test
    void correoInvalidoResponde400ConMensaje() {
        Respuesta r = post("/api/solicitudes", solicitud(1, "Laura Gómez", "laura-sin-arroba", "Tengo patio"));
        assertEquals(400, r.estado(), "Una solicitud con un correo inválido debería responder 400 (respondió " + r.estado() + ")");
        assertEquals("El correo no es válido.", r.mensaje(), "El 400 debería traer el mensaje \"El correo no es válido.\"");
    }

    @Test
    void solicitudParaUnaMascotaQueNoExisteResponde404() {
        Respuesta r = post("/api/solicitudes", solicitud(99, "Laura Gómez", "laura@correo.co", "Tengo patio"));
        assertEquals(404, r.estado(), "Una solicitud para la mascota 99 debería responder 404 (respondió " + r.estado() + ")");
        assertEquals("Esa mascota no existe.", r.mensaje(), "El 404 debería traer el mensaje \"Esa mascota no existe.\"");
    }
}
