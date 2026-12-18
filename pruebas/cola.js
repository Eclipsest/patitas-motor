const assert = require('node:assert/strict');
const Cola = require('../src/estructuras/Cola');

const turnos = [
  { mascota: 'Lola', tutor: 'Ana', horaLlegada: '08:00', motivo: 'Vacunación' },
  { mascota: 'Toby', tutor: 'Luis', horaLlegada: '08:05', motivo: 'Control' },
  { mascota: 'Mía', tutor: 'Eva', horaLlegada: '08:10', motivo: 'Consulta' },
  { mascota: 'Bruno', tutor: 'Sol', horaLlegada: '08:15', motivo: 'Radiografía' },
  { mascota: 'Nina', tutor: 'Paz', horaLlegada: '08:20', motivo: 'Curación' },
];

const cola = new Cola();
assert.equal(cola.estaVacia(), true);
assert.equal(cola.tamanio(), 0);
assert.equal(cola.verFrente(), null);
assert.equal(cola.desencolar(), null);
assert.equal(cola.frente, null);
assert.equal(cola.final, null);

for (const turno of turnos) {
  cola.encolar(turno);
}

assert.equal(cola.estaVacia(), false);
assert.equal(cola.tamanio(), turnos.length);
assert.strictEqual(cola.verFrente(), turnos[0]);

const turnosAtendidos = [];
while (!cola.estaVacia()) {
  turnosAtendidos.push(cola.desencolar());
}

assert.deepEqual(turnosAtendidos, turnos);
assert.equal(cola.tamanio(), 0);
assert.equal(cola.verFrente(), null);
assert.equal(cola.frente, null);
assert.equal(cola.final, null);
assert.equal(cola.desencolar(), null);

console.log('Pruebas FIFO superadas: cinco turnos y casos de cola vacía verificados.');

const cantidadBenchmark = 100000;
const turnosBenchmark = Array.from({ length: cantidadBenchmark }, (_, indice) => ({
  mascota: `Mascota ${indice + 1}`,
  tutor: 'Tutor',
  horaLlegada: indice,
  motivo: 'Consulta',
}));

const colaBenchmark = new Cola();
console.time('Cola enlazada - encolar 100000');
for (const turno of turnosBenchmark) {
  colaBenchmark.encolar(turno);
}
console.timeEnd('Cola enlazada - encolar 100000');

console.time('Cola enlazada - desencolar 100000');
while (!colaBenchmark.estaVacia()) {
  colaBenchmark.desencolar();
}
console.timeEnd('Cola enlazada - desencolar 100000');

const turnosArreglo = [];
console.time('Arreglo push - encolar 100000');
for (const turno of turnosBenchmark) {
  turnosArreglo.push(turno);
}
console.timeEnd('Arreglo push - encolar 100000');

console.time('Arreglo shift - desencolar 100000');
while (turnosArreglo.length > 0) {
  turnosArreglo.shift();
}
console.timeEnd('Arreglo shift - desencolar 100000');