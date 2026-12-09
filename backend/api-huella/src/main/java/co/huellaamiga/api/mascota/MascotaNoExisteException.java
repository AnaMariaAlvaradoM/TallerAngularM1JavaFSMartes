package co.huellaamiga.api.mascota;

public class MascotaNoExisteException extends RuntimeException {

    public MascotaNoExisteException() {
        super("Esa mascota no existe.");
    }
}
