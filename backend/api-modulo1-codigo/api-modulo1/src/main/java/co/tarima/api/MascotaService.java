package co.tarima.api;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;
import org.springframework.stereotype.Service;

@Service
public class MascotaService {
    private final List<Mascota> mascotas = List.of(
        new Mascota(1, "Luna", "perro", 8, "Cariñosa y juguetona, disfruta los paseos y la compañía.", false),
        new Mascota(2, "Milo", "gato", 18, "Tranquilo y curioso, le gusta descansar junto a la ventana.", false),
        new Mascota(3, "Tito", "perro", 30, "Sociable y alegre, ya encontró una familia.", true),
        new Mascota(4, "Nala", "gato", 1, "Pequeña y cariñosa, busca un hogar que la cuide.", false),
        new Mascota(5, "Rocky", "perro", 60, "Un compañero tranquilo al que le encantan los paseos.", false),
        new Mascota(6, "Nube", "gato", 12, "Juguetona y curiosa, ya encontró un hogar.", true),
        new Mascota(7, "Simba", "gato", 24, "Le gusta explorar y estar acompañado.", false)
    );
    private final AtomicInteger siguienteId = new AtomicInteger(1001);
    private final Map<Integer, SolicitudAdopcion> solicitudes = new ConcurrentHashMap<>();

    public List<Mascota> listar() { return mascotas; }

    public Optional<Mascota> buscar(int id) {
        return mascotas.stream().filter(mascota -> mascota.getId() == id).findFirst();
    }

    public Integer solicitar(SolicitudAdopcion solicitud) {
        Optional<Mascota> mascota = solicitud.mascotaId() == null ? Optional.empty() : buscar(solicitud.mascotaId());
        if (mascota.isEmpty() || mascota.get().isAdoptada()) return null;
        int id = siguienteId.getAndIncrement();
        solicitudes.put(id, solicitud);
        return id;
    }
}
