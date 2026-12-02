package co.tarima.api;

import java.util.List;

public record Reserva(String nombreCompleto, String correo, List<Entrada> entradas) {
    public record Entrada(Integer eventoId, Integer cantidad) {}
}
