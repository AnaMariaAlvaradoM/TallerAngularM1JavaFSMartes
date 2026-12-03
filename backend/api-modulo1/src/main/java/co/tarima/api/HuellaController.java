package co.tarima.api;

import java.util.List;
import java.util.Map;
import java.util.regex.Pattern;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class HuellaController {

    private static final Pattern CORREO = Pattern.compile("^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$");

    private final MascotaService servicio;

    public HuellaController(MascotaService servicio) {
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
    public ResponseEntity<Map<String, String>> solicitar(@RequestBody(required = false) SolicitudAdopcion solicitud) {
        if (solicitud == null || solicitud.mascotaId() == null || vacio(solicitud.nombreCompleto())
                || vacio(solicitud.correo()) || vacio(solicitud.motivo())) {
            return ResponseEntity.badRequest().body(Map.of("mensaje", "Faltan datos de la solicitud"));
        }
        if (!CORREO.matcher(solicitud.correo().trim()).matches()) {
            return ResponseEntity.badRequest().body(Map.of("mensaje", "El correo no es válido"));
        }
        if (servicio.buscar(solicitud.mascotaId()).isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("mensaje", "Mascota no encontrada"));
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("codigo", servicio.registrar(solicitud)));
    }

    private boolean vacio(String texto) {
        return texto == null || texto.isBlank();
    }
}
