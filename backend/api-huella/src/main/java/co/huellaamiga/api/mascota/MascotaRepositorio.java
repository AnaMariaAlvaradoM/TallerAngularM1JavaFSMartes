package co.huellaamiga.api.mascota;

import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Repository;

// Las mascotas de la fundación, en memoria. Viene listo: no hace falta cambiarlo.
@Repository
public class MascotaRepositorio {

    private final List<Mascota> mascotas = List.of(
        new Mascota(1, "Canela", "perro", 18, "Juguetona y cariñosa; se lleva bien con niños.", false),
        new Mascota(2, "Michi", "gato", 30, "Tranquilo, le encanta dormir al sol en la ventana.", false),
        new Mascota(3, "Rocky", "perro", 60, "Guardián noble; necesita patio y paseos largos.", false),
        new Mascota(4, "Luna", "gato", 8, "Curiosa y activa; ideal para un hogar con tiempo para jugar.", false),
        new Mascota(5, "Toby", "perro", 4, "Cachorro rescatado en Zipaquirá; aprende rápido.", false),
        new Mascota(6, "Nube", "gato", 96, "Gata adulta, serena y muy agradecida.", false),
        new Mascota(7, "Max", "perro", 42, "Ya encontró familia en Chía.", true),
        new Mascota(8, "Pelusa", "gato", 40, "Ya encontró familia en Bogotá.", true)
    );

    public List<Mascota> listar() {
        return mascotas;
    }

    public Optional<Mascota> buscar(int id) {
        return mascotas.stream().filter(mascota -> mascota.id() == id).findFirst();
    }
}
