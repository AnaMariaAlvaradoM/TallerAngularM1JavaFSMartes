package co.huellaamiga.api.pruebas.fase6;

import co.huellaamiga.api.pruebas.PruebaApi;
import org.junit.jupiter.api.Test;
import tools.jackson.databind.JsonNode;

import java.nio.charset.StandardCharsets;
import java.util.Base64;

import static org.junit.jupiter.api.Assertions.*;

class Fase6LoginTest extends PruebaApi {

    private String tokenDe(Respuesta r) {
        JsonNode nodo = r.json();
        assertTrue(nodo != null && nodo.has("token"), "El login debería responder { \"token\": \"…\" }. Respondió: " + resumir(r.cuerpo()));
        return nodo.get("token").asString();
    }

    @Test
    void valentinaIngresaYRecibeUnToken() {
        Respuesta r = login(VALENTINA, CLAVE_VALENTINA);
        assertEquals(200, r.estado(), "POST /api/auth/login con el correo y la contraseña de Valentina debería responder 200 (respondió "
                + r.estado() + ": " + resumir(r.cuerpo()) + ")");
        assertFalse(tokenDe(r).isBlank(), "El token no debería venir vacío");
    }

    @Test
    void samuelTambienIngresa() {
        Respuesta r = login(SAMUEL, CLAVE_SAMUEL);
        assertEquals(200, r.estado(), "POST /api/auth/login con la cuenta de Samuel debería responder 200 (respondió " + r.estado() + ")");
    }

    @Test
    void elTokenEsUnJwtCuyoSubEsElCorreo() {
        String token = tokenDe(login(VALENTINA, CLAVE_VALENTINA));
        String[] partes = token.split("\\.");
        assertEquals(3, partes.length, "Un JWT tiene tres partes separadas por punto (encabezado.datos.firma)");
        String datos = new String(Base64.getUrlDecoder().decode(partes[1]), StandardCharsets.UTF_8);
        JsonNode nodo = JSON.readTree(datos);
        assertEquals(VALENTINA, nodo.path("sub").asString(), "El dato \"sub\" del token debería ser el correo de quien ingresó");
    }

    @Test
    void contrasenaIncorrectaResponde401ConMensaje() {
        Respuesta r = login(VALENTINA, "OtraClave2026");
        assertEquals(401, r.estado(), "Con una contraseña incorrecta el login debería responder 401 (respondió " + r.estado() + ")");
        assertEquals("Correo o contraseña incorrectos.", r.mensaje(), "El 401 debería traer el mensaje \"Correo o contraseña incorrectos.\"");
        assertFalse(r.json().has("token"), "Con la contraseña incorrecta no debería salir ningún token");
    }

    @Test
    void correoQueNoExisteResponde401ConElMismoMensaje() {
        Respuesta r = login("nadie@huellaamiga.co", CLAVE_VALENTINA);
        assertEquals(401, r.estado(), "Con un correo que no existe el login debería responder 401 (respondió " + r.estado() + ")");
        assertEquals("Correo o contraseña incorrectos.", r.mensaje(),
                "El mensaje debería ser el mismo que con la contraseña incorrecta: así nadie averigua qué correos existen");
    }

    @Test
    void elCatalogoSigueAbiertoSinToken() {
        Respuesta r = enviar("GET", "/api/mascotas", null, null);
        assertEquals(200, r.estado(), "GET /api/mascotas sin token debería seguir respondiendo 200: agregar Spring Security no puede cerrar el catálogo (respondió "
                + r.estado() + "). Revisa tu SecurityFilterChain");
    }
}
