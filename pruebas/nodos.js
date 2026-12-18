const Nodo = require('../src/estructuras/Nodo');

console.log('Historial de Lola (gata, 4 años):');

const nodo1 = new Nodo({
  fecha: '02/02',
  motivo: 'Vacunación',
  veterinario: 'Dra. Ríos',
  costo: 85000,
});
const nodo2 = new Nodo({
  fecha: '15/03',
  motivo: 'Control de peso',
  veterinario: 'Dr. Gómez',
  costo: 40000,
});
const nodo3 = new Nodo({
  fecha: '20/05',
  motivo: 'Limpieza dental',
  veterinario: 'Dra. Ríos',
  costo: 150000,
});

nodo1.siguiente = nodo2;
nodo2.siguiente = nodo3;
const cabeza = nodo1;

let actual = cabeza;
while (actual !== null) {
  const { fecha, motivo, veterinario, costo } = actual.dato;
  console.log(`${fecha}: ${motivo}, ${veterinario}, $${costo.toLocaleString('es-CO')}`);
  actual = actual.siguiente;
}

let total = 0;
actual = cabeza;
while (actual !== null) {
  total += actual.dato.costo;
  actual = actual.siguiente;
}
console.log(`Costo total: $${total.toLocaleString('es-CO')}`);

nodo1.siguiente = null;
console.log('Recorrido después de perder el enlace del primer nodo:');
actual = cabeza;
while (actual !== null) {
  console.log(actual.dato.motivo);
  actual = actual.siguiente;
}