package co.huellaamiga.api.solicitud;

import co.huellaamiga.api.mascota.Mascota;
import co.huellaamiga.api.mascota.MascotaNoExisteException;
import co.huellaamiga.api.mascota.MascotaRepositorio;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.regex.Pattern;
import org.springframework.stereotype.Service;

@Service
public class SolicitudServicio {

    private static final Pattern CORREO_VALIDO = Pattern.compile("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$");

    private final MascotaRepositorio mascotas;
    private final List<SolicitudRegistrada> solicitudes = new CopyOnWriteArrayList<>();
    private final AtomicInteger consecutivo = new AtomicInteger(1000);

    public SolicitudServicio(MascotaRepositorio mascotas) {
        this.mascotas = mascotas;
    }

    public List<SolicitudRegistrada> listar() {
        return List.copyOf(solicitudes);
    }

    public SolicitudRegistrada registrar(SolicitudAdopcion solicitud) {
        if (solicitud == null
                || solicitud.mascotaId() == null
                || vacio(solicitud.nombreCompleto())
                || vacio(solicitud.correo())
                || vacio(solicitud.motivo())) {
            throw new SolicitudInvalidaException("Faltan datos de la solicitud.");
        }
        if (!CORREO_VALIDO.matcher(solicitud.correo().trim()).matches()) {
            throw new SolicitudInvalidaException("El correo no es válido.");
        }

        Mascota mascota = mascotas.buscar(solicitud.mascotaId())
                .orElseThrow(MascotaNoExisteException::new);

        SolicitudRegistrada registrada = new SolicitudRegistrada(
                "HUE-" + consecutivo.incrementAndGet(),
                mascota.id(),
                mascota.nombre(),
                solicitud.nombreCompleto().trim(),
                solicitud.correo().trim(),
                solicitud.motivo().trim());
        solicitudes.add(registrada);
        return registrada;
    }

    public void retirar(String codigo) {
        boolean retirada = solicitudes.removeIf(solicitud -> solicitud.codigo().equals(codigo));
        if (!retirada) {
            throw new SolicitudNoExisteException();
        }
    }

    private static boolean vacio(String valor) {
        return valor == null || valor.trim().isEmpty();
    }
}
