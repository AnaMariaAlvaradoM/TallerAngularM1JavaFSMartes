package co.huellaamiga.api.service;

import co.huellaamiga.api.mascota.Mascota;
import co.huellaamiga.api.solicitud.SolicitudAdopcion;
import co.huellaamiga.api.solicitud.SolicitudRegistrada;
import java.util.ArrayList;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.concurrent.atomic.AtomicInteger;
import org.springframework.stereotype.Service;

@Service
public class SolicitudService {
    private final MascotaService mascotas;
    private final List<SolicitudRegistrada> solicitudes = new ArrayList<>();
    private final AtomicInteger siguienteCodigo = new AtomicInteger(1001);

    public SolicitudService(MascotaService mascotas) {
        this.mascotas = mascotas;
    }

    public synchronized List<SolicitudRegistrada> listar() {
        return List.copyOf(solicitudes);
    }

    public synchronized SolicitudRegistrada registrar(SolicitudAdopcion solicitud) {
        if (solicitud == null || solicitud.mascotaId() == null || vacio(solicitud.nombreCompleto())
                || vacio(solicitud.correo()) || vacio(solicitud.motivo())) {
            throw new IllegalArgumentException("Faltan datos de la solicitud.");
        }
        String correo = solicitud.correo().trim();
        if (!correo.matches("[^\\s@]+@[^\\s@]+\\.[^\\s@]+")) {
            throw new IllegalArgumentException("El correo no es válido.");
        }
        Mascota mascota = mascotas.obtener(solicitud.mascotaId());
        SolicitudRegistrada registrada = new SolicitudRegistrada(
            "HUE-" + siguienteCodigo.getAndIncrement(), mascota.id(), mascota.nombre(),
            solicitud.nombreCompleto().trim(), correo, solicitud.motivo().trim()
        );
        solicitudes.add(registrada);
        return registrada;
    }

    public synchronized void retirar(String codigo) {
        if (!solicitudes.removeIf(solicitud -> solicitud.codigo().equals(codigo))) {
            throw new NoSuchElementException("Esa solicitud no existe.");
        }
    }

    private boolean vacio(String texto) {
        return texto == null || texto.isBlank();
    }
}
