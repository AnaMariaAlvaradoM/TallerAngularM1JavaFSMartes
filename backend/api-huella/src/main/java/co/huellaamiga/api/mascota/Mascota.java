package co.huellaamiga.api.mascota;

// La misma mascota que ya conoce tu Angular (src/app/models/mascota.ts).
public record Mascota(int id, String nombre, String especie, int edadMeses, String descripcion, boolean adoptada) {
}
