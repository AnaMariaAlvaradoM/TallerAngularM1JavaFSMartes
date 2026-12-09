package co.huellaamiga.api.error;

// Se lanza cuando lo que se busca no existe: el manejador de errores responde 404.
public class NoEncontradoException extends RuntimeException {

    public NoEncontradoException(String mensaje) {
        super(mensaje);
    }
}
