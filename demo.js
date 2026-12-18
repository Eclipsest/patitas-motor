const assert = require('node:assert/strict');
const {
  catalogo,
  listarCatalogo,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
} = require('./src/dominio/catalogo');
const RegistroClinico = require('./src/dominio/RegistroClinico');
const Editor = require('./src/dominio/Editor');
const { simularAtenciones, llegadas, formatearHora } = require('./src/simulacion');

const DURACION_ATENCION = 20;

console.log('1. Catálogo de servicios');
listarCatalogo(catalogo);

console.log('\n2. Simulación de la mañana');
const atendidos = simularAtenciones(llegadas);
for (const turno of atendidos) {
  console.log(
    `${formatearHora(turno.horaAtencion)} ${turno.mascota} (${turno.tipo}), `
    + `llegó ${formatearHora(turno.horaLlegada)}, espera ${turno.minutosEspera} min`,
  );
}

console.log('\n3. Corrección con deshacer y rehacer');
const registro = new RegistroClinico();
const editor = new Editor(registro);
for (const turno of atendidos) {
  const atencion = {
    fecha: 'Sábado',
    horaLlegada: formatearHora(turno.horaLlegada),
    horaAtencion: formatearHora(turno.horaAtencion),
    horaFinalizacion: formatearHora(turno.horaAtencion + DURACION_ATENCION),
    tipo: turno.tipo,
    motivo: turno.motivo,
    veterinario: 'Veterinario de turno',
    costo: 0,
  };

  if (turno.mascota === 'Kira') {
    editor.agregar('Toby', atencion);
    console.log('Error simulado: la atención de Kira se guardó bajo Toby.');
    assert.equal(editor.deshacer(), true);
    assert.equal(registro.historiales.get('Toby').buscar((dato) => dato === atencion), null);
    console.log('Deshacer retiró la atención del historial equivocado.');

    editor.agregar('Kira', atencion);
    assert.equal(editor.deshacer(), true);
    assert.equal(editor.rehacer(), true);
    console.log('La atención se registró en Kira; deshacer/rehacer confirmó la corrección.');
  } else {
    editor.agregar(turno.mascota, atencion);
  }
}

console.log('\n4. Historiales finales');
let cantidadAtenciones = 0;
for (const [mascota, historial] of registro.historiales) {
  console.log(`${mascota}:`);
  historial.recorrer((atencion) => {
    cantidadAtenciones++;
    console.log(
      `  ${atencion.horaAtencion}-${atencion.horaFinalizacion} | ${atencion.tipo} | ${atencion.motivo}`,
    );
  });
}
assert.equal(cantidadAtenciones, llegadas.length);
assert.equal(registro.historiales.get('Toby').buscar((atencion) => atencion.motivo === 'Herida en pata'), null);
assert.notEqual(registro.historiales.get('Kira').buscar((atencion) => atencion.motivo === 'Herida en pata'), null);

console.log('\n5. Búsqueda y paquete');
const servicio = buscarServicio(catalogo, 'Gata');
const ruta = rutaDeServicio(catalogo, 'Gata');
const cirugias = catalogo.subcategorias.find((categoria) => categoria.nombre === 'Cirugías');
console.log(`Servicio: ${servicio.nombre} | Precio: $${servicio.precio.toLocaleString('es-CO')}`);
console.log(`Ruta: ${ruta.join(' > ')}`);
console.log(`Paquete Cirugías con 10 % de descuento: $${precioPaquete(cirugias).toLocaleString('es-CO')}`);