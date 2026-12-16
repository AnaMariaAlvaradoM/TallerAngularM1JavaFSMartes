package co.huellaamiga.api.auth;


import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import co.huellaamiga.api.error.NoAutenticadoException;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UsuarioRepositorio usuarios;
    private final PasswordEncoder encoder;
    private final TokenService tokens;

    public AuthController(UsuarioRepositorio usuarios, PasswordEncoder encoder, TokenService tokens) {
        this.usuarios = usuarios;
        this.encoder = encoder;
        this.tokens = tokens;
    }

    @PostMapping("/login")
    public TokenRespuesta login(@RequestBody CredencialesLogin credenciales) {
        Usuario usuario = usuarios.buscarPorCorreo(credenciales.correo())
                .filter(u -> encoder.matches(credenciales.contrasena(), u.contrasenaCifrada()))
                .orElseThrow(() -> new NoAutenticadoException("Correo o contraseña incorrectos."));
        return new TokenRespuesta(tokens.crear(usuario));
    }

    @GetMapping("/yo")
    public UsuarioSesion yo(@RequestHeader(value = "Authorization", required = false) String autorizacion) {
        String correo = tokens.correoDe(autorizacion);
        return usuarios.buscarPorCorreo(correo)
                .map(u -> new UsuarioSesion(u.id(), u.nombre(), u.correo()))
                .orElseThrow(() -> new NoAutenticadoException("Tu sesión no es válida. Ingresa de nuevo."));
    }
}