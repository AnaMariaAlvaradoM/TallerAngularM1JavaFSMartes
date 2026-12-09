package co.huellaamiga.api.service;

import co.huellaamiga.api.mascota.Mascota;
import co.huellaamiga.api.mascota.MascotaRepositorio;
import java.util.List;
import java.util.NoSuchElementException;
import org.springframework.stereotype.Service;

@Service
public class MascotaService {
    private final MascotaRepositorio repositorio;

    public MascotaService(MascotaRepositorio repositorio) {
        this.repositorio = repositorio;
    }

    public List<Mascota> listar() {
        return repositorio.listar();
    }

    public Mascota obtener(int id) {
        return repositorio.buscar(id)
            .orElseThrow(() -> new NoSuchElementException("Esa mascota no existe."));
    }
}
