const assert = require('node:assert/strict');
const {
  catalogo,
  catalogoOriginal,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
} = require('../src/dominio/catalogo');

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

assert.deepEqual(
  rutaDeServicio(catalogo, 'Gata'),
  ['Patitas', 'Cirugías', 'Esterilización', 'Gata'],
);
assert.deepEqual(rutaDeServicio(catalogo, 'Consulta general'), ['Patitas', 'Consultas', 'Consulta general']);
assert.deepEqual(
  rutaDeServicio(catalogo, 'Evaluación ocular'),
  ['Patitas', 'Consultas', 'Especializada', 'Oftalmología', 'Evaluación ocular'],
);
assert.equal(rutaDeServicio(catalogo, 'Peluquería'), null);
assert.equal(buscarServicio(catalogo, 'Consulta general').precio, 60000);
assert.equal(buscarServicio(catalogo, 'Evaluación ocular').precio, 120000);
assert.equal(buscarServicio(catalogo, 'Peluquería'), null);

const categoriaBusquedaTemprana = {
  nombre: 'Prueba',
  servicios: [{ nombre: 'Coincidencia', precio: 1 }],
};
Object.defineProperty(categoriaBusquedaTemprana, 'subcategorias', {
  get() {
    throw new Error('La búsqueda debió detenerse al encontrar el servicio.');
  },
});
assert.equal(buscarServicio(categoriaBusquedaTemprana, 'Coincidencia').nombre, 'Coincidencia');

const cirugias = catalogo.subcategorias.find((categoria) => categoria.nombre === 'Cirugías');
assert.equal(precioPaquete(cirugias), 702000);
assert.equal(precioPaquete({ nombre: 'Vacía', servicios: [], subcategorias: [] }), 0);

const nombresEnRangoOriginal = serviciosEnRango(catalogoOriginal, 80000, 150000)
  .map((servicio) => servicio.nombre);
assert.deepEqual(nombresEnRangoOriginal, [
  'Consulta a domicilio',
  'Dermatología',
  'Cardiología',
  'Con anestesia',
  'Triple felina',
]);

const nombresEnRangoExtendido = serviciosEnRango(catalogo, 80000, 150000)
  .map((servicio) => servicio.nombre);
assert.deepEqual(nombresEnRangoExtendido, [
  'Consulta a domicilio',
  'Dermatología',
  'Cardiología',
  'Evaluación ocular',
  'Con anestesia',
  'Triple felina',
]);
assert.deepEqual(serviciosEnRango({ nombre: 'Vacía', servicios: [], subcategorias: [] }, 0, 100), []);

console.log('Pruebas del catálogo superadas: recursión, rutas, descuentos y rangos.');