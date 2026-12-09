package co.huellaamiga.api.solicitud;

import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.regex.Pattern;

import org.springframework.stereotype.Service;

import co.huellaamiga.api.error.DatosInvalidosException;
import co.huellaamiga.api.error.NoEncontradoException;
import co.huellaamiga.api.mascota.Mascota;
import co.huellaamiga.api.mascota.MascotaRepositorio;

// Las solicitudes viven en memoria: al reiniciar el backend se borran.
@Service
public class SolicitudService {

    private static final Pattern CORREO = Pattern.compile("^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$");

    private final MascotaRepositorio mascotas;
    private final List<SolicitudRegistrada> solicitudes = new CopyOnWriteArrayList<>();
    // El código sale de un contador: nunca se repite, aunque se retire alguna solicitud.
    private final AtomicInteger consecutivo = new AtomicInteger(1000);

    public SolicitudService(MascotaRepositorio mascotas) {
        this.mascotas = mascotas;
    }

    public List<SolicitudRegistrada> listar() {
        return List.copyOf(solicitudes);
    }

    public SolicitudRegistrada registrar(SolicitudAdopcion solicitud) {
        if (solicitud == null
                || solicitud.mascotaId() == null
                || estaVacio(solicitud.nombreCompleto())
                || estaVacio(solicitud.correo())
                || estaVacio(solicitud.motivo())) {
            throw new DatosInvalidosException("Faltan datos de la solicitud.");
        }
        if (!CORREO.matcher(solicitud.correo().trim()).matches()) {
            throw new DatosInvalidosException("El correo no es válido.");
        }
        Mascota mascota = mascotas.buscar(solicitud.mascotaId())
            .orElseThrow(() -> new NoEncontradoException("Esa mascota no existe."));

        SolicitudRegistrada registrada = new SolicitudRegistrada(
            "HUE-" + consecutivo.incrementAndGet(),
            mascota.id(),
            mascota.nombre(),
            solicitud.nombreCompleto().trim(),
            solicitud.correo().trim(),
            solicitud.motivo().trim()
        );
        solicitudes.add(registrada);
        return registrada;
    }

    public void retirar(String codigo) {
        boolean retirada = solicitudes.removeIf(s -> s.codigo().equals(codigo));
        if (!retirada) {
            throw new NoEncontradoException("Esa solicitud no existe.");
        }
    }

    private static boolean estaVacio(String texto) {
        return texto == null || texto.isBlank();
    }
}
