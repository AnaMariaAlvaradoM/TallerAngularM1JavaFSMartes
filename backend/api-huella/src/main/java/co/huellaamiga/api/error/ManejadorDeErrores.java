package co.huellaamiga.api.error;

import co.huellaamiga.api.mascota.MascotaNoExisteException;
import co.huellaamiga.api.solicitud.SolicitudInvalidaException;
import co.huellaamiga.api.solicitud.SolicitudNoExisteException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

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
}
