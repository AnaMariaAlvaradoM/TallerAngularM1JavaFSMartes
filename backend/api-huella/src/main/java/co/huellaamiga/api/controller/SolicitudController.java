package co.huellaamiga.api.controller;

import co.huellaamiga.api.service.SolicitudService;
import co.huellaamiga.api.solicitud.SolicitudAdopcion;
import co.huellaamiga.api.solicitud.SolicitudRegistrada;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/solicitudes")
public class SolicitudController {
    private final SolicitudService servicio;

    public SolicitudController(SolicitudService servicio) {
        this.servicio = servicio;
    }

    @GetMapping
    public List<SolicitudRegistrada> listar() {
        return servicio.listar();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public SolicitudRegistrada registrar(@RequestBody(required = false) SolicitudAdopcion solicitud) {
        return servicio.registrar(solicitud);
    }

    @DeleteMapping("/{codigo}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void retirar(@PathVariable String codigo) {
        servicio.retirar(codigo);
    }
}
