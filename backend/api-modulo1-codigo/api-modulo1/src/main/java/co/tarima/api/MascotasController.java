package co.tarima.api;

import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class MascotasController {
    private final MascotaService servicio;

    public MascotasController(MascotaService servicio) {
        this.servicio = servicio;
    }

    @GetMapping("/mascotas")
    public List<Mascota> listar() {
        return servicio.listar();
    }

    @GetMapping("/mascotas/{id}")
    public ResponseEntity<?> obtener(@PathVariable int id) {
        return servicio.buscar(id)
            .<ResponseEntity<?>>map(ResponseEntity::ok)
            .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("mensaje", "Mascota no encontrada")));
    }

    @PostMapping("/solicitudes")
    public ResponseEntity<?> solicitar(@RequestBody(required = false) SolicitudAdopcion solicitud) {
        if (solicitud == null || vacio(solicitud.nombreCompleto()) || vacio(solicitud.correo())
                || vacio(solicitud.motivo()) || !solicitud.correo().matches("[^\\s@]+@[^\\s@]+\\.[^\\s@]+")) {
            return ResponseEntity.badRequest().body(Map.of("mensaje", "Revisa el nombre, el correo y el motivo"));
        }
        Integer id = servicio.solicitar(solicitud);
        if (id == null) {
            return ResponseEntity.badRequest().body(Map.of("mensaje", "La mascota no está disponible para adopción"));
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("id", id));
    }

    private boolean vacio(String texto) {
        return texto == null || texto.isBlank();
    }
}
