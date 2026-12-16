const nota = { title: 'Comprar pan', body: 'Dos mogollas y un roscón', userId: 1 };

const respuesta = await fetch('https://jsonplaceholder.typicode.com/posts', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(nota),
});

console.log('Código:', respuesta.status);
const guardada = await respuesta.json();
console.log('El servidor la guardó con id', guardada.id);
console.log(guardada);