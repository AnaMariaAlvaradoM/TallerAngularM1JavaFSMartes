package co.tarima.api;

import java.util.List;
import java.util.Optional;
import java.util.concurrent.atomic.AtomicInteger;
import org.springframework.stereotype.Service;

@Service
public class EventoService {

    private final List<Evento> eventos = List.of(
        new Evento(1, "Noche de Salsa Brava", "Concierto", "2026-11-07T20:00:00", "Teatro del Parque", 45000, 120, "Orquesta en vivo y pista de baile abierta toda la noche."),
        new Evento(2, "La Casa de las Voces", "Teatro", "2026-11-08T19:30:00", "Sala Chapinero", 38000, 6, "Obra de teatro contemporáneo sobre tres generaciones de una familia bogotana."),
        new Evento(3, "Risas sin Filtro", "Stand-up", "2026-11-12T21:00:00", "Bodega Cultural del Centro", 30000, 0, "Cuatro comediantes, cuatro historias y cero filtros."),
        new Evento(4, "Jazz en la Terraza", "Concierto", "2026-11-14T18:00:00", "Terraza Usaquén", 0, 80, "Atardecer con cuarteto de jazz. Entrada libre con inscripción."),
        new Evento(5, "Monólogos de Oficina", "Stand-up", "2026-11-19T20:30:00", "Sala Chapinero", 25000, 10, "Humor sobre reuniones que pudieron ser un correo."),
        new Evento(6, "Romeo y Julieta en Bogotá", "Teatro", "2026-11-21T19:00:00", "Teatro del Parque", 52000, 45, "El clásico de Shakespeare contado en la Bogotá de hoy."),
        new Evento(7, "Cuentería bajo la Luna", "Teatro", "2026-11-28T19:00:00", "Biblioteca Virgilio Barco", 20000, 60, "Narradores orales de todo el país en una noche al aire libre.")
    );
    private final AtomicInteger siguienteCodigo = new AtomicInteger(1001);

    public List<Evento> listar() { return eventos; }

    public Optional<Evento> buscar(int id) {
        return eventos.stream().filter(e -> e.getId() == id).findFirst();
    }

    /** Devuelve el código de la reserva, o null si no hay cupos. */
    public synchronized String reservar(Reserva reserva) {
        for (Reserva.Entrada entrada : reserva.entradas()) {
            Optional<Evento> evento = entrada.eventoId() == null ? Optional.empty() : buscar(entrada.eventoId());
            Integer cantidad = entrada.cantidad();
            if (evento.isEmpty() || cantidad == null || cantidad <= 0 || cantidad > evento.get().getCuposDisponibles()) {
                return null;
            }
        }
        reserva.entradas().forEach(e -> buscar(e.eventoId()).get().descontarCupos(e.cantidad()));
        return "TAR-" + siguienteCodigo.getAndIncrement();
    }
}
