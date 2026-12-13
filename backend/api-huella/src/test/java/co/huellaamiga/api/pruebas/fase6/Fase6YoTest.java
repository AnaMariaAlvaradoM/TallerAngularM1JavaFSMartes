package co.huellaamiga.api.pruebas.fase6;

import co.huellaamiga.api.pruebas.PruebaApi;
import org.junit.jupiter.api.Test;
import tools.jackson.databind.JsonNode;

import java.nio.charset.StandardCharsets;
import java.util.Base64;

import static org.junit.jupiter.api.Assertions.*;

class Fase6YoTest extends PruebaApi {

    private String tokenDe(String correo, String clave) {
        Respuesta r = login(correo, clave);
        assertEquals(200, r.estado(), "Para probar /api/auth/yo primero debería funcionar el login de " + correo + " (respondió " + r.estado() + ")");
        return r.json().path("token").asString();
    }

    private Respuesta yo(String token) {
        return enviar("GET", "/api/auth/yo", token, null);
    }

    @Test
    void conElTokenDeValentinaRespondeSusDatos() {
        Respuesta r = yo(tokenDe(VALENTINA, CLAVE_VALENTINA));
        assertEquals(200, r.estado(), "GET /api/auth/yo con Authorization: Bearer <token> debería responder 200 (respondió "
                + r.estado() + ": " + resumir(r.cuerpo()) + ")");
        JsonNode nodo = r.json();
        assertEquals(1, nodo.path("id").asInt(), "El id de Valentina es 1");
        assertEquals("Valentina Cruz", nodo.path("nombre").asString(), "El nombre debería ser \"Valentina Cruz\"");
        assertEquals(VALENTINA, nodo.path("correo").asString(), "El correo debería ser el de Valentina");
    }

    @Test
    void conElTokenDeSamuelRespondeLosDatosDeSamuel() {
        JsonNode nodo = yo(tokenDe(SAMUEL, CLAVE_SAMUEL)).json();
        assertEquals("Samuel Ortiz", nodo.path("nombre").asString(), "Con el token de Samuel, /api/auth/yo debería responder los datos de Samuel");
    }

    @Test
    void laRespuestaNoTraeLaContrasenaNiSuHuella() {
        Respuesta r = yo(tokenDe(VALENTINA, CLAVE_VALENTINA));
        assertFalse(r.cuerpo().contains("$2a$") || r.cuerpo().contains(CLAVE_VALENTINA),
                "La respuesta de /api/auth/yo nunca debe traer la contraseña ni su huella BCrypt: responde solo id, nombre y correo");
        assertFalse(r.json().has("contrasenaCifrada") || r.json().has("contrasena"),
                "La respuesta de /api/auth/yo no debería tener un campo de contraseña");
    }

    @Test
    void sinTokenResponde401() {
        Respuesta r = yo(null);
        assertEquals(401, r.estado(), "GET /api/auth/yo sin el encabezado Authorization debería responder 401 (respondió " + r.estado() + ")");
    }

    @Test
    void conUnTokenInventadoResponde401() {
        Respuesta r = yo("esto.no.sirve");
        assertEquals(401, r.estado(), "GET /api/auth/yo con un token que no es válido debería responder 401 (respondió " + r.estado() + ")");
    }

    @Test
    void unTokenAlteradoNoPasaPorqueLaFirmaYaNoCoincide() {
        String[] partes = tokenDe(VALENTINA, CLAVE_VALENTINA).split("\\.");
        assertEquals(3, partes.length, "El token debería ser un JWT de tres partes");
        String datos = new String(Base64.getUrlDecoder().decode(partes[1]), StandardCharsets.UTF_8).replace(VALENTINA, SAMUEL);
        String falso = partes[0] + "." + Base64.getUrlEncoder().withoutPadding().encodeToString(datos.getBytes(StandardCharsets.UTF_8)) + "." + partes[2];
        Respuesta r = yo(falso);
        assertEquals(401, r.estado(), "Si alguien cambia los datos del token (por ejemplo, el correo), la firma ya no coincide y /api/auth/yo debería responder 401 (respondió "
                + r.estado() + "). Valida el token con un JwtDecoder: no basta con leerlo");
    }
}
