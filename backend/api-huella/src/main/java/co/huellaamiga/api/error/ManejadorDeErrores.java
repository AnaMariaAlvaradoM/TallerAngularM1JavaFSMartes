package co.huellaamiga.api.error;

import co.huellaamiga.api.auth.NoAutenticadoException;
import co.huellaamiga.api.mascota.MascotaNoExisteException;
import co.huellaamiga.api.solicitud.SolicitudInvalidaException;
import co.huellaamiga.api.solicitud.SolicitudNoExisteException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

@RestControllerAdvice
public class ManejadorDeErrores {

    public record ErrorDeApi(String mensaje) {
    }

    @ExceptionHandler(MascotaNoExisteException.class)
    public ResponseEntity<ErrorDeApi> mascotaNoExiste(MascotaNoExisteException error) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(new ErrorDeApi(error.getMessage()));
    }

    @ExceptionHandler(SolicitudNoExisteException.class)
    public ResponseEntity<ErrorDeApi> solicitudNoExiste(SolicitudNoExisteException error) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(new ErrorDeApi(error.getMessage()));
    }

    @ExceptionHandler(SolicitudInvalidaException.class)
    public ResponseEntity<ErrorDeApi> solicitudInvalida(SolicitudInvalidaException error) {
        return ResponseEntity.badRequest().body(new ErrorDeApi(error.getMessage()));
    }

    @ExceptionHandler(NoAutenticadoException.class)
    public ResponseEntity<ErrorDeApi> noAutenticado(NoAutenticadoException error) {
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(new ErrorDeApi(error.getMessage()));
    }

    // El cuerpo no vino, no era JSON o le faltaban campos obligatorios.
    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ErrorDeApi> cuerpoIlegible(HttpMessageNotReadableException error) {
        return ResponseEntity.badRequest().body(new ErrorDeApi("Faltan datos de la solicitud."));
    }

    // Por ejemplo, /api/mascotas/abc: el id de la ruta no es un número.
    @ExceptionHandler(MethodArgumentTypeMismatchException.class)
    public ResponseEntity<ErrorDeApi> datoInvalido(MethodArgumentTypeMismatchException error) {
        return ResponseEntity.badRequest().body(new ErrorDeApi("La solicitud no es válida."));
    }
}
