package co.huellaamiga.api.controller;

import co.huellaamiga.api.mascota.Mascota;
import co.huellaamiga.api.service.MascotaService;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/mascotas")
public class MascotaController {
    private final MascotaService servicio;

    public MascotaController(MascotaService servicio) {
        this.servicio = servicio;
    }

    @GetMapping
    public List<Mascota> listar() {
        return servicio.listar();
    }

    @GetMapping("/{id}")
    public Mascota obtener(@PathVariable int id) {
        return servicio.obtener(id);
    }
}
