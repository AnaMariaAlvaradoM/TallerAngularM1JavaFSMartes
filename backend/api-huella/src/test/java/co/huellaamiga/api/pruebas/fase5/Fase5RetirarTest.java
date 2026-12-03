package co.huellaamiga.api.pruebas.fase5;

import co.huellaamiga.api.pruebas.PruebaApi;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class Fase5RetirarTest extends PruebaApi {

    @Test
    void retirarUnaSolicitudResponde204SinCuerpo() {
        String codigo = registrarOk(1).path("codigo").asString();
        Respuesta r = delete("/api/solicitudes/" + codigo);
        assertEquals(204, r.estado(), "DELETE /api/solicitudes/" + codigo + " debería responder 204 (respondió " + r.estado() + ")");
        assertTrue(r.cuerpo() == null || r.cuerpo().isBlank(), "El 204 no lleva cuerpo");
    }

    @Test
    void laSolicitudRetiradaYaNoApareceEnLaLista() {
        String codigo = registrarOk(4).path("codigo").asString();
        delete("/api/solicitudes/" + codigo);
        assertFalse(listaTiene(codigo), "Después de retirarla, la solicitud " + codigo + " no debería aparecer en GET /api/solicitudes");
    }

    @Test
    void retirarDosVecesResponde404ConMensaje() {
        String codigo = registrarOk(5).path("codigo").asString();
        delete("/api/solicitudes/" + codigo);
        Respuesta r = delete("/api/solicitudes/" + codigo);
        assertEquals(404, r.estado(), "Retirar dos veces la misma solicitud debería responder 404 la segunda vez (respondió " + r.estado() + ")");
        assertEquals("Esa solicitud no existe.", r.mensaje(), "El 404 debería traer el mensaje \"Esa solicitud no existe.\"");
    }

    @Test
    void retirarUnaSolicitudQueNoExisteResponde404() {
        Respuesta r = delete("/api/solicitudes/HUE-999999");
        assertEquals(404, r.estado(), "DELETE /api/solicitudes/HUE-999999 debería responder 404 (respondió " + r.estado() + ")");
    }

    @Test
    void losCodigosNoSeRepitenDespuesDeRetirar() {
        String primera = registrarOk(1).path("codigo").asString();
        String segunda = registrarOk(2).path("codigo").asString();
        Respuesta borrado = delete("/api/solicitudes/" + primera);
        assertEquals(204, borrado.estado(), "Para probar los códigos, primero debería poder retirarse una solicitud (204)");
        String tercera = registrarOk(3).path("codigo").asString();
        assertNotEquals(primera, tercera, "Un código nuevo no debería repetir el de una solicitud retirada: usa un contador (AtomicInteger), no el tamaño de la lista");
        assertNotEquals(segunda, tercera, "Un código nuevo no debería repetir el de otra solicitud: usa un contador (AtomicInteger), no el tamaño de la lista");
    }
}
