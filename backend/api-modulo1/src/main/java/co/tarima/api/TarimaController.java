package co.tarima.api;

import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class TarimaController {

    private final EventoService servicio;

    public TarimaController(EventoService servicio) {
        this.servicio = servicio;
    }

    @GetMapping("/eventos")
    public List<Evento> listar() {
        return servicio.listar();
    }

    @GetMapping("/eventos/{id}")
    public ResponseEntity<?> obtener(@PathVariable int id) {
        return servicio.buscar(id)
            .<ResponseEntity<?>>map(ResponseEntity::ok)
            .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("mensaje", "Evento no encontrado")));
    }

    @PostMapping("/reservas")
    public ResponseEntity<Map<String, String>> reservar(@RequestBody(required = false) Reserva reserva) {
        if (reserva == null || vacio(reserva.nombreCompleto()) || vacio(reserva.correo())
                || reserva.entradas() == null || reserva.entradas().isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("mensaje", "Faltan datos de la reserva"));
        }
        String codigo = servicio.reservar(reserva);
        if (codigo == null) {
            return ResponseEntity.badRequest().body(Map.of("mensaje", "Cupos insuficientes"));
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("codigo", codigo));
    }

    private boolean vacio(String texto) {
        return texto == null || texto.isBlank();
    }
}
