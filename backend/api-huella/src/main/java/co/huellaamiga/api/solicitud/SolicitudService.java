package co.huellaamiga.api.solicitud;

import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.atomic.AtomicLong;
import org.springframework.stereotype.Service;
import co.huellaamiga.api.error.RecursoNoEncontradoException;
import co.huellaamiga.api.error.SolicitudInvalidaException;
import co.huellaamiga.api.mascota.Mascota;
import co.huellaamiga.api.mascota.MascotaRepositorio;

@Service 
public class SolicitudService {
    private final MascotaRepositorio mascotas;
    private final List<SolicitudRegistrada> solicitudes = new CopyOnWriteArrayList<>();
    private final AtomicLong consecutivo = new AtomicLong(1);

    public SolicitudService(MascotaRepositorio mascotas){
        this.mascotas = mascotas;
    }

    public List<SolicitudRegistrada> listar() {
        return solicitudes;
    }

    public SolicitudRegistrada crear(SolicitudAdopcion nueva) {
        Mascota mascota = mascotas.buscar(nueva.mascotaId()).orElseThrow(() -> new RecursoNoEncontradoException("Esa mascota no existe."));
        Long id = consecutivo.getAndIncrement();

        // --------------- Validando los Datos antes de guardarlos
        
        if (nueva.nombreCompleto() == null || nueva.nombreCompleto().isBlank()
            || nueva.correo() == null || nueva.correo().isBlank()
            || nueva.motivo() == null || nueva.motivo().isBlank()) {
            throw new SolicitudInvalidaException("Faltan datos de la solicitud.");
        }

        // --------------- Validando correo
        
        if (!nueva.correo().matches("^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$")) {
            throw new SolicitudInvalidaException("El correo no es válido.");
        }
 
        SolicitudRegistrada solicitud = new SolicitudRegistrada(
            "HUE-" + id,
            mascota.id(),
            mascota.nombre(),
            nueva.nombreCompleto(),
            nueva.correo(),
            nueva.motivo()
        );
        solicitudes.add(solicitud);
        return solicitud;

    }

    public void retirar(String codigo) {
        boolean quitado = solicitudes.removeIf(solicitud -> solicitud.codigo().equals(codigo));
        if (!quitado) {
            throw new RecursoNoEncontradoException("Esa solicitud no existe.");
        }
    }

}
