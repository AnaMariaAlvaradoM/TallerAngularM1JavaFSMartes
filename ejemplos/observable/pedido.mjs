import { Observable } from 'rxjs';
const pedido = new Observable((cliente) => {
  console.log('La cocina empieza a preparar');
  setTimeout(() => {
    cliente.next('Pizza hawaiana');
    cliente.complete();
  }, 1000);
});
console.log('Pedido creado');
pedido.subscribe({
  next: (plato) => console.log('Llegó:', plato),
  complete: () => console.log('Pedido cerrado'),
});
console.log('Mientras tanto, pongo la mesa');