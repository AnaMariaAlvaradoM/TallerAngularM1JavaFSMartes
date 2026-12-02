package co.huellaamiga.api.solicitud;

// Una solicitud ya guardada: lo que responde tu API en POST y en GET /api/solicitudes.
public record SolicitudRegistrada(
    String codigo,
    int mascotaId,
    String nombreMascota,
    String nombreCompleto,
    String correo,
    String motivo
) {
}
