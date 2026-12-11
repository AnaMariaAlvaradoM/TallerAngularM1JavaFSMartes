package co.huellaamiga.api.error;

public class SolicitudInvalidaException extends RuntimeException{
    
    public SolicitudInvalidaException(String mensaje){
        super(mensaje);
    }
}
