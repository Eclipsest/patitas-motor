const assert = require('node:assert/strict');
const Nodo = require('../src/estructuras/Nodo');
const ListaEnlazada = require('../src/estructuras/ListaEnlazada');
const Cola = require('../src/estructuras/Cola');
const Pila = require('../src/estructuras/Pila');
const RegistroClinico = require('../src/dominio/RegistroClinico');
const Recepcion = require('../src/dominio/Recepcion');
const Editor = require('../src/dominio/Editor');
const {
  catalogo,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
} = require('../src/dominio/catalogo');
const { simularAtenciones, llegadas } = require('../src/simulacion');

let fallas = 0;

function probar(nombre, prueba) {
  try {
    prueba();
    console.log(`OK - ${nombre}`);
  } catch (error) {
    fallas++;
    console.log(`FALLA - ${nombre}: ${error.message}`);
  }
}

probar('Nodo: dato y enlace inicial', () => {
  const nodo = new Nodo('dato');
  assert.equal(nodo.dato, 'dato');
  assert.equal(nodo.siguiente, null);
});

probar('ListaEnlazada: inserción y eliminación; vacía', () => {
  const lista = new ListaEnlazada();
  assert.equal(lista.eliminar(() => true), null);
  lista.agregarAlFinal('A');
  assert.equal(lista.buscar((dato) => dato === 'A'), 'A');
  assert.equal(lista.tamanioRecursivo(), 1);
  assert.equal(lista.eliminar((dato) => dato === 'A'), 'A');
  assert.equal(lista.estaVacia(), true);
  assert.equal(lista.cabeza, null);
  assert.equal(lista.cola, null);
  assert.equal(lista.costoTotalRecursivo(), 0);
  assert.equal(lista.buscarRecursivo(() => true), null);
});

probar('Cola: FIFO; vacía', () => {
  const cola = new Cola();
  assert.equal(cola.desencolar(), null);
  cola.encolar('primero');
  cola.encolar('segundo');
  assert.equal(cola.desencolar(), 'primero');
  assert.equal(cola.desencolar(), 'segundo');
  assert.equal(cola.final, null);
});

probar('Pila: LIFO; vacía', () => {
  const pila = new Pila();
  assert.equal(pila.desapilar(), null);
  pila.apilar('primero');
  pila.apilar('segundo');
  assert.equal(pila.desapilar(), 'segundo');
  assert.equal(pila.desapilar(), 'primero');
  assert.equal(pila.tamanio(), 0);
});

probar('RegistroClinico: crea historial y agrega; mascota inexistente', () => {
  const registro = new RegistroClinico();
  assert.equal(registro.historiales.get('Lola'), undefined);
  registro.registrarAtencion('Lola', { motivo: 'Control' });
  assert.equal(registro.historiales.get('Lola').obtenerTamanio(), 1);
  assert.equal(registro.historiales.get('Toby'), undefined);
});

probar('Recepcion: urgencia prioritaria; sala vacía', () => {
  const recepcion = new Recepcion();
  const salidaOriginal = console.log;
  console.log = () => {};
  try {
    assert.equal(recepcion.llamarSiguiente(), null);
  } finally {
    console.log = salidaOriginal;
  }
  recepcion.registrarLlegada({ mascota: 'General', tipo: 'General' });
  recepcion.registrarLlegada({ mascota: 'Urgencia', tipo: 'Urgencia' });
  assert.equal(recepcion.llamarSiguiente().mascota, 'Urgencia');
  assert.equal(recepcion.llamarSiguiente().mascota, 'General');
});

probar('Editor: agregar, deshacer y rehacer; pilas vacías', () => {
  const editor = new Editor(new RegistroClinico());
  assert.equal(editor.deshacer(), false);
  assert.equal(editor.rehacer(), false);
  const atencion = { motivo: 'Vacunación' };
  editor.agregar('Lola', atencion);
  assert.equal(editor.deshacer(), true);
  assert.equal(editor.registroClinico.historiales.get('Lola').obtenerTamanio(), 0);
  assert.equal(editor.rehacer(), true);
  assert.equal(editor.registroClinico.historiales.get('Lola').buscar((dato) => dato === atencion), atencion);
});

probar('Catálogo: búsqueda, ruta, paquete y rango; servicio ausente', () => {
  assert.equal(buscarServicio(catalogo, 'Gata').precio, 280000);
  assert.deepEqual(rutaDeServicio(catalogo, 'Gata'), ['Patitas', 'Cirugías', 'Esterilización', 'Gata']);
  assert.equal(buscarServicio(catalogo, 'Peluquería'), null);
  assert.equal(rutaDeServicio(catalogo, 'Peluquería'), null);
  assert.equal(precioPaquete(catalogo.subcategorias[1]), 702000);
  assert.ok(serviciosEnRango(catalogo, 80000, 150000).length >= 5);
});

probar('Simulación: siete llegadas producen siete atenciones', () => {
  const resultado = simularAtenciones(llegadas);
  assert.equal(resultado.length, 7);
  assert.equal(resultado[0].mascota, 'Toby');
  assert.equal(resultado[1].mascota, 'Luna');
  assert.ok(resultado.every((turno) => turno.horaAtencion >= turno.horaLlegada));
});

if (fallas > 0) {
  console.log(`FALLA - ${fallas} prueba(s) fallaron.`);
  process.exitCode = 1;
} else {
  console.log('OK - Todas las pruebas finales pasaron.');
}