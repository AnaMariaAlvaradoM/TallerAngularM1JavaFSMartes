import { Observable } from 'rxjs';

function pedirClima(ciudad) {
  return new Observable((cliente) => {
    setTimeout(() => {
      if (ciudad === 'Atlantis') {
        cliente.error({ status: 404 });
      } else {
        cliente.next({ ciudad, grados: 14 });
        cliente.complete();
      }
    }, 500);
  });
}

function mostrar(ciudad) {
  let cargando = true;
  console.log(`[${ciudad}] cargando: ${cargando}`);
  pedirClima(ciudad).subscribe({
    next: (clima) => {
      cargando = false;
      console.log(`[${ciudad}] éxito: ${clima.grados} °C · cargando: ${cargando}`);
    },
    error: (error) => {
      cargando = false;
      console.log(`[${ciudad}] error ${error.status} · cargando: ${cargando}`);
    },
  });
}

mostrar('Bogotá');
mostrar('Atlantis');