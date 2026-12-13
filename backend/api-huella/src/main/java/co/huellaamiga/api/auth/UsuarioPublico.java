package co.huellaamiga.api.auth;

// Lo que puede ver el navegador: nunca la contraseña ni su huella BCrypt.
public record UsuarioPublico(int id, String nombre, String correo) {
}
