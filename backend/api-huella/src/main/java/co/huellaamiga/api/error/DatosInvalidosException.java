package co.huellaamiga.api.error;

// Se lanza cuando la petición trae datos que no sirven: el manejador de errores responde 400.
public class DatosInvalidosException extends RuntimeException {

    public DatosInvalidosException(String mensaje) {
        super(mensaje);
    }
}
