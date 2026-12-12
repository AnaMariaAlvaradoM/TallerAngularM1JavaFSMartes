package co.huellaamiga.api.error;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice 
public class MensajeDeError{
    
    @ExceptionHandler (RecursoNoEncontradoException.class)
       public ResponseEntity<Map<String, String>> noEncontrado(RecursoNoEncontradoException error) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("mensaje", error.getMessage()));
    }

    @ExceptionHandler(SolicitudInvalidaException.class)
        public ResponseEntity<Map<String, String>> solicitudInvalida(SolicitudInvalidaException error) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("mensaje", error.getMessage()));
    }

    @ExceptionHandler(NoAutenticadoException.class)
        public ResponseEntity<Map<String, String>> noAutenticado(NoAutenticadoException error) {
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("mensaje", error.getMessage()));
    }
}
