package co.huellaamiga.api.auth;

import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Repository;

// Las cuentas de la fundación, en memoria. Viene listo desde la Fase 6: no hace falta cambiarlo.
// Cada texto que empieza por $2a$10$ es la huella BCrypt de una contraseña (nunca la contraseña).
// Para comprobar una contraseña usa PasswordEncoder.matches(contrasena, usuario.contrasenaCifrada()).
@Repository
public class UsuarioRepositorio {

    private final List<Usuario> usuarios = List.of(
        new Usuario(1, "Valentina Cruz", "valentina@huellaamiga.co",
            "$2a$10$cxQpvPNrgJZ8WYpVnQBdS.kPUA38.C3nb.kpE7tj8OlXf4GPRP3Nu"),
            // contraseña = Huella2026
        new Usuario(2, "Samuel Ortiz", "samuel@huellaamiga.co",
            "$2a$10$IdrAmomPzVeFZi/VgbMfSeVQiglKBDDoXpukShvNVbY6gk79GZHG.")
            // contraseña = Patitas2026
    );

    public Optional<Usuario> buscarPorCorreo(String correo) {
        return usuarios.stream().filter(usuario -> usuario.correo().equalsIgnoreCase(correo)).findFirst();
    }
}
