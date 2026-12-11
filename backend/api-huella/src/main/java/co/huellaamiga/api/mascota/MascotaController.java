package co.huellaamiga.api.mascota;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import co.huellaamiga.api.error.RecursoNoEncontradoException;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import java.util.List;



@RestController 
@RequestMapping("/api/mascotas")
public class MascotaController {
    private final MascotaRepositorio repositorio;

    public MascotaController(MascotaRepositorio repositorio){
        this.repositorio = repositorio;
    }

    @GetMapping
    public List<Mascota> listar() {
        return repositorio.listar();
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Mascota> obtener(@PathVariable int id){
        Mascota mascota = repositorio.buscar(id)
            .orElseThrow(() -> new RecursoNoEncontradoException("Esa mascota no existe."));

        return ResponseEntity.ok(mascota);
    }

}
