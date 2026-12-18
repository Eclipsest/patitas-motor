const assert = require('node:assert/strict');
const ListaEnlazada = require('../src/estructuras/ListaEnlazada');

const historiales = [
  {
    mascota: 'Lola',
    atenciones: [
      { fecha: '02/02', motivo: 'Vacunación anual', costo: 85000 },
      { fecha: '15/03', motivo: 'Control de peso', costo: 40000 },
      { fecha: '20/05', motivo: 'Limpieza dental', costo: 150000 },
    ],
  },
  {
    mascota: 'Toby',
    atenciones: [
      { fecha: '10/01', motivo: 'Consulta por cojera', costo: 60000 },
      { fecha: '12/01', motivo: 'Radiografía de pata', costo: 120000 },
      { fecha: '05/04', motivo: 'Vacunación anual', costo: 85000 },
    ],
  },
  {
    mascota: 'Mía',
    atenciones: [
      { fecha: '18/02', motivo: 'Esterilización', costo: 280000 },
      { fecha: '25/02', motivo: 'Control posquirúrgico', costo: 0 },
    ],
  },
];

for (const historial of historiales) {
  const lista = new ListaEnlazada();
  for (const atencion of historial.atenciones) {
    lista.agregarAlFinal(atencion);
  }

  let tamanioIterativo = 0;
  lista.recorrer(() => {
    tamanioIterativo++;
  });
  assert.equal(lista.tamanioRecursivo(), tamanioIterativo, `${historial.mascota}: tamaño iterativo`);
  assert.equal(tamanioIterativo, lista.obtenerTamanio(), `${historial.mascota}: tamaño almacenado`);

  let costoIterativo = 0;
  lista.recorrer((atencion) => {
    costoIterativo += atencion.costo;
  });
  assert.equal(lista.costoTotalRecursivo(), costoIterativo, `${historial.mascota}: costo`);

  const condicion = (atencion) => atencion.motivo.includes('Control');
  assert.strictEqual(lista.buscarRecursivo(condicion), lista.buscar(condicion), `${historial.mascota}: búsqueda`);
  assert.equal(lista.buscarRecursivo((atencion) => atencion.motivo === 'Peluquería'), null);

  const salidaReversa = [];
  const consolaOriginal = console.log;
  console.log = (dato) => salidaReversa.push(dato);
  try {
    lista.imprimirAlReves();
  } finally {
    console.log = consolaOriginal;
  }
  assert.deepEqual(salidaReversa, [...historial.atenciones].reverse(), `${historial.mascota}: orden inverso`);
}

const listaVacia = new ListaEnlazada();
assert.equal(listaVacia.tamanioRecursivo(), 0);
assert.equal(listaVacia.costoTotalRecursivo(), 0);
assert.equal(listaVacia.buscarRecursivo(() => true), null);

const listaGrande = new ListaEnlazada();
for (let indice = 0; indice < 100000; indice++) {
  listaGrande.agregarAlFinal({ costo: 1 });
}

let errorRecursion = null;
try {
  listaGrande.tamanioRecursivo();
} catch (error) {
  if (!(error instanceof RangeError)) {
    throw error;
  }
  errorRecursion = error;
}

assert.ok(errorRecursion, '100.000 nodos deben exceder la pila de llamadas recursivas');
assert.match(errorRecursion.message, /Maximum call stack size exceeded/);
assert.equal(listaGrande.obtenerTamanio(), 100000);
console.log(`100.000 nodos: ${errorRecursion.name}: ${errorRecursion.message}`);
console.log('Pruebas recursivas superadas: equivalencia, orden inverso y límite de pila.');