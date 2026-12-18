const assert = require('node:assert/strict');
const {
  catalogo,
  catalogoOriginal,
  contarServicios,
  listarCatalogo,
  profundidad,
} = require('../src/catalogo');

assert.equal(contarServicios(catalogoOriginal), 9);
assert.equal(profundidad(catalogoOriginal), 3);
assert.equal(contarServicios(catalogo), 10);
assert.equal(profundidad(catalogo), 4);

const lineasOriginales = [];
const registrarLinea = console.log;
console.log = (linea) => lineasOriginales.push(linea);
try {
  listarCatalogo(catalogoOriginal);
} finally {
  console.log = registrarLinea;
}

assert.ok(lineasOriginales.includes('Patitas'));
assert.ok(lineasOriginales.includes('  Consultas'));
assert.ok(lineasOriginales.includes('    Especializada'));
assert.ok(lineasOriginales.includes('      - Dermatología: $110.000'));
assert.ok(!lineasOriginales.some((linea) => linea.includes('Oftalmología')));

const lineasExtendidas = [];
console.log = (linea) => lineasExtendidas.push(linea);
try {
  listarCatalogo(catalogo);
} finally {
  console.log = registrarLinea;
}

assert.ok(lineasExtendidas.includes('      Oftalmología'));
assert.ok(lineasExtendidas.includes('        - Evaluación ocular: $120.000'));
console.log('Pruebas del catálogo superadas: conteo, profundidad y jerarquía recursiva.');