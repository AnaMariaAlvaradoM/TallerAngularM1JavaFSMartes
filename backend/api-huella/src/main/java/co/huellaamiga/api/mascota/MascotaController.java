package co.huellaamiga.api.mascota;

import java.util.List;
import co.huellaamiga.api.error.RecursoNoEncontradoException;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/mascotas")
public class MascotaController {
    private final MascotaRepositorio repositorio;

    public MascotaController(MascotaRepositorio repositorio) {
        this.repositorio = repositorio;
    }

    @GetMapping
    public List<Mascota> listar() {
        return repositorio.listar();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Mascota> obtener(@PathVariable int id) {
        return repositorio.buscar(id)
            .map(ResponseEntity::ok)
            .orElseThrow(() -> new RecursoNoEncontradoException("Esa mascota no existe."));
    }
}