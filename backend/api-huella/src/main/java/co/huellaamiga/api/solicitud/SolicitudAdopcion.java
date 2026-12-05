package co.huellaamiga.api.solicitud;

// Lo que envía tu Angular en POST /api/solicitudes (igual que en el Módulo 1).
public record SolicitudAdopcion(Integer id, Integer mascotaId, String nombreCompleto, String correo, String motivo) {
}
