package co.huellaamiga.api.auth;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private static final String CREDENCIALES_INCORRECTAS = "Correo o contraseña incorrectos.";
    private static final String SESION_INVALIDA = "Tu sesión no es válida. Ingresa de nuevo.";

    private final UsuarioRepositorio usuarios;
    private final PasswordEncoder contrasenas;
    private final TokenService tokens;

    public AuthController(UsuarioRepositorio usuarios, PasswordEncoder contrasenas, TokenService tokens) {
        this.usuarios = usuarios;
        this.contrasenas = contrasenas;
        this.tokens = tokens;
    }

    public record SolicitudLogin(String correo, String contrasena) {
    }

    public record TokenDeAcceso(String token) {
    }

    @PostMapping("/login")
    public TokenDeAcceso ingresar(@RequestBody SolicitudLogin peticion) {
        Usuario usuario = usuarios.buscarPorCorreo(texto(peticion.correo()))
                .filter(encontrado -> contrasenas.matches(texto(peticion.contrasena()), encontrado.contrasenaCifrada()))
                .orElseThrow(() -> new NoAutenticadoException(CREDENCIALES_INCORRECTAS));
        return new TokenDeAcceso(tokens.crear(usuario.correo()));
    }

    @GetMapping("/yo")
    public UsuarioPublico yo(@RequestHeader(name = "Authorization", required = false) String autorizacion) {
        String correo = tokens.correoDe(tokenDe(autorizacion));
        Usuario usuario = usuarios.buscarPorCorreo(correo)
                .orElseThrow(() -> new NoAutenticadoException(SESION_INVALIDA));
        return new UsuarioPublico(usuario.id(), usuario.nombre(), usuario.correo());
    }

    private static String tokenDe(String autorizacion) {
        if (autorizacion == null || !autorizacion.startsWith("Bearer ")) {
            throw new NoAutenticadoException(SESION_INVALIDA);
        }
        String token = autorizacion.substring("Bearer ".length()).trim();
        if (token.isEmpty()) {
            throw new NoAutenticadoException(SESION_INVALIDA);
        }
        return token;
    }

    private static String texto(String valor) {
        return valor == null ? "" : valor.trim();
    }
}
