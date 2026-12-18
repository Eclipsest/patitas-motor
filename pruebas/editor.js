const assert = require('node:assert/strict');
const Editor = require('../src/dominio/Editor');
const Pila = require('../src/estructuras/Pila');
const RegistroClinico = require('../src/dominio/RegistroClinico');

function pilaDeFondoATope(pila) {
  const acciones = [];
  let actual = pila.tope;
  while (actual !== null) {
    const prefijo = actual.dato.tipo === 'agregar' ? '+' : '-';
    acciones.push(`${prefijo}${actual.dato.atencion.id}`);
    actual = actual.siguiente;
  }
  return acciones.reverse();
}

function verificarEstado(editor, historialEsperado, deshacerEsperado, rehacerEsperado, paso) {
  const historial = editor.registroClinico.historiales.get('Lola');
  const atenciones = historial === undefined ? [] : historial.aArreglo().map((dato) => dato.id);

  assert.deepEqual(atenciones, historialEsperado, `${paso}: historial`);
  assert.deepEqual(pilaDeFondoATope(editor.pilaDeshacer), deshacerEsperado, `${paso}: pila deshacer`);
  assert.deepEqual(pilaDeFondoATope(editor.pilaRehacer), rehacerEsperado, `${paso}: pila rehacer`);
}

const pilaPrueba = new Pila();
assert.equal(pilaPrueba.estaVacia(), true);
assert.equal(pilaPrueba.tamanio(), 0);
assert.equal(pilaPrueba.verTope(), null);
assert.equal(pilaPrueba.desapilar(), null);
pilaPrueba.apilar('primero');
pilaPrueba.apilar('segundo');
assert.equal(pilaPrueba.estaVacia(), false);
assert.equal(pilaPrueba.tamanio(), 2);
assert.equal(pilaPrueba.verTope(), 'segundo');
assert.equal(pilaPrueba.desapilar(), 'segundo');
assert.equal(pilaPrueba.desapilar(), 'primero');
assert.equal(pilaPrueba.tamanio(), 0);
assert.equal(pilaPrueba.desapilar(), null);

const editor = new Editor(new RegistroClinico());
assert.equal(editor.deshacer(), false, 'deshacer vacío no cambia el estado');
assert.equal(editor.rehacer(), false, 'rehacer vacío no cambia el estado');

const atencionA = { id: 'A', motivo: 'Vacunación' };
const atencionB = { id: 'B', motivo: 'Control' };
const atencionC = { id: 'C', motivo: 'Consulta' };

editor.agregar('Lola', atencionA);
verificarEstado(editor, ['A'], ['+A'], [], '1. agregar A');

editor.agregar('Lola', atencionB);
verificarEstado(editor, ['A', 'B'], ['+A', '+B'], [], '2. agregar B');

assert.strictEqual(editor.eliminar('Lola', (dato) => dato.id === 'A'), atencionA);
verificarEstado(editor, ['B'], ['+A', '+B', '-A'], [], '3. eliminar A');

assert.equal(editor.deshacer(), true);
verificarEstado(editor, ['A', 'B'], ['+A', '+B'], ['-A'], '4. deshacer eliminación');

assert.equal(editor.deshacer(), true);
verificarEstado(editor, ['A'], ['+A'], ['-A', '+B'], '5. deshacer agregado B');

assert.equal(editor.rehacer(), true);
verificarEstado(editor, ['A', 'B'], ['+A', '+B'], ['-A'], '6. rehacer agregado B');

editor.agregar('Lola', atencionC);
verificarEstado(editor, ['A', 'B', 'C'], ['+A', '+B', '+C'], [], '7. agregar C limpia rehacer');

assert.equal(editor.rehacer(), false);
verificarEstado(editor, ['A', 'B', 'C'], ['+A', '+B', '+C'], [], '8. rehacer vacío no hace nada');

console.log('Pruebas del editor superadas: ocho pasos y pilas verificadas.');