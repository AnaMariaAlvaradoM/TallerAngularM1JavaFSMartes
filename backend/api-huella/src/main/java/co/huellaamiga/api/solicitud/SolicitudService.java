package co.huellaamiga.api.solicitud;

import co.huellaamiga.api.mascota.Mascota;
import co.huellaamiga.api.mascota.MascotaRepositorio;
import co.huellaamiga.api.error.RecursoNoEncontradoException;
import co.huellaamiga.api.error.DatoInvalidoException;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.atomic.AtomicLong;
import org.springframework.stereotype.Service;

@Service
public class SolicitudService {
    private final MascotaRepositorio mascotas;
    private final List<SolicitudRegistrada> solicitudes = new CopyOnWriteArrayList<>();
    private final AtomicLong consecutivo = new AtomicLong(1);

    public SolicitudService(MascotaRepositorio mascotas) {
        this.mascotas = mascotas;
    }

    public List<SolicitudRegistrada> listar() {
        return solicitudes;
    }

    public SolicitudRegistrada crear(SolicitudAdopcion nuevo) {

        if (nuevo.nombreCompleto() == null || nuevo.nombreCompleto().isBlank()
            || nuevo.correo() == null || nuevo.correo().isBlank()
            || nuevo.motivo() == null || nuevo.motivo().isBlank()) {

            throw new DatoInvalidoException("Faltan datos de la solicitud.");
        }

        if (!nuevo.correo().matches("^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$")) {
            throw new DatoInvalidoException("El correo no es válido.");
        }

        Mascota mascota = mascotas.buscar(nuevo.mascotaId()).orElseThrow(()  -> new RecursoNoEncontradoException("Esa mascota no existe."));

        String codigo = "HUE-" + consecutivo.getAndIncrement();

        SolicitudRegistrada solicitud = new SolicitudRegistrada(codigo, mascota.id(), mascota.nombre(), nuevo.nombreCompleto(), nuevo.correo(), nuevo.motivo());
        solicitudes.add(solicitud);
        return solicitud;
    }

    public void retirar(String id) {
        boolean quitado = solicitudes.removeIf(solicitud -> solicitud.codigo().equals(id));

        if (!quitado) {
            throw new RecursoNoEncontradoException("Esa solicitud no existe.");
        }
    }
}