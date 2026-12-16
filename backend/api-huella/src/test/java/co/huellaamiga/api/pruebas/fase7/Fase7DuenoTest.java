package co.huellaamiga.api.pruebas.fase7;

import co.huellaamiga.api.pruebas.PruebaApi;
import org.junit.jupiter.api.Test;
import tools.jackson.databind.JsonNode;

import static org.junit.jupiter.api.Assertions.*;

class Fase7DuenoTest extends PruebaApi {

    private String tokenDeSamuel() {
        Respuesta r = login(SAMUEL, CLAVE_SAMUEL);
        assertEquals(200, r.estado(), "Samuel debería poder ingresar (Fase 6) para probar la Fase 7");
        return r.json().path("token").asString();
    }

    private boolean listaDeSamuelTiene(String token, String codigo) {
        Respuesta r = enviar("GET", "/api/solicitudes", token, null);
        assertEquals(200, r.estado(), "GET /api/solicitudes con el token de Samuel debería responder 200 (respondió " + r.estado() + ")");
        for (JsonNode s : r.json()) {
            if (codigo.equals(s.path("codigo").asString())) {
                return true;
            }
        }
        return false;
    }

    @Test
    void cadaPersonaVeSoloSusSolicitudes() {
        String deValentina = registrarOk(1).path("codigo").asString();
        String samuel = tokenDeSamuel();
        Respuesta r = enviar("POST", "/api/solicitudes", samuel, solicitud(2, "Samuel Ortiz", "samuel@correo.co", "Vivo cerca del parque"));
        assertEquals(201, r.estado(), "POST /api/solicitudes con el token de Samuel debería responder 201 (respondió " + r.estado() + ")");
        String deSamuel = r.json().path("codigo").asString();

        assertTrue(listaTiene(deValentina), "Valentina debería ver su solicitud " + deValentina);
        assertFalse(listaTiene(deSamuel), "Valentina NO debería ver la solicitud de Samuel (" + deSamuel + "): filtra por el correo del token");
        assertTrue(listaDeSamuelTiene(samuel, deSamuel), "Samuel debería ver su solicitud " + deSamuel);
        assertFalse(listaDeSamuelTiene(samuel, deValentina), "Samuel NO debería ver la solicitud de Valentina (" + deValentina + ")");
    }

    @Test
    void elDuenoSaleDelTokenNoDelFormulario() {
        String samuel = tokenDeSamuel();
        Respuesta r = enviar("POST", "/api/solicitudes", samuel, solicitud(3, "Otra Persona", "valentina@huellaamiga.co", "Escribo el correo de Valentina"));
        assertEquals(201, r.estado(), "POST /api/solicitudes con el token de Samuel debería responder 201 (respondió " + r.estado() + ")");
        String codigo = r.json().path("codigo").asString();
        assertFalse(listaTiene(codigo), "Aunque el formulario traiga el correo de Valentina, la solicitud es de Samuel (el dueño sale del token, no del cuerpo)");
        assertTrue(listaDeSamuelTiene(samuel, codigo), "La solicitud enviada con el token de Samuel debería aparecer en la lista de Samuel");
    }

    @Test
    void retirarUnaAjenaResponde403YNoLaBorra() {
        String deValentina = registrarOk(4).path("codigo").asString();
        Respuesta r = enviar("DELETE", "/api/solicitudes/" + deValentina, tokenDeSamuel(), null);
        assertEquals(403, r.estado(), "Si Samuel intenta retirar una solicitud de Valentina, debería responder 403 (respondió " + r.estado() + ")");
        assertEquals("Esa solicitud es de otra persona.", r.mensaje(), "El 403 debería traer el mensaje \"Esa solicitud es de otra persona.\"");
        assertTrue(listaTiene(deValentina), "Después del 403, la solicitud de Valentina debería seguir existiendo");
    }

    @Test
    void elDuenoSiPuedeRetirarla() {
        String codigo = registrarOk(5).path("codigo").asString();
        Respuesta r = delete("/api/solicitudes/" + codigo);
        assertEquals(204, r.estado(), "Valentina debería poder retirar su propia solicitud con 204 (respondió " + r.estado() + ")");
        assertFalse(listaTiene(codigo), "Después de retirarla, ya no debería aparecer en su lista");
    }

    @Test
    void unaQueNoExisteSigueSiendo404() {
        Respuesta r = enviar("DELETE", "/api/solicitudes/HUE-999999", tokenDeSamuel(), null);
        assertEquals(404, r.estado(), "Retirar un código que no existe debería seguir respondiendo 404, no 403 (respondió " + r.estado() + ")");
    }
}
