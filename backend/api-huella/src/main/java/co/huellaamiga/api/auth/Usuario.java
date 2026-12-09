package co.huellaamiga.api.auth;

// Un adoptante con cuenta. La contraseña NO se guarda: se guarda su huella BCrypt.
// Viene listo desde la Fase 6: no hace falta cambiarlo.
public record Usuario(int id, String nombre, String correo, String contrasenaCifrada) {
}
