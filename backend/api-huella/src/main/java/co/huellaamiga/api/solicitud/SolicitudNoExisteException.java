package co.huellaamiga.api.solicitud;

public class SolicitudNoExisteException extends RuntimeException {

    public SolicitudNoExisteException() {
        super("Esa solicitud no existe.");
    }
}
