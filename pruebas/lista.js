const assert = require('node:assert/strict');
const ListaEnlazada = require('../src/estructuras/ListaEnlazada');

function verificarEstado(lista, datosEsperados, caso) {
  assert.deepEqual(lista.aArreglo(), datosEsperados, `${caso}: orden`);
  assert.equal(lista.tamanio, datosEsperados.length, `${caso}: tamanio`);
  assert.equal(lista.obtenerTamanio(), datosEsperados.length, `${caso}: obtenerTamanio`);
  assert.equal(lista.estaVacia(), datosEsperados.length === 0, `${caso}: estaVacia`);

  if (datosEsperados.length === 0) {
    assert.equal(lista.cabeza, null, `${caso}: cabeza`);
    assert.equal(lista.cola, null, `${caso}: cola`);
  } else {
    assert.equal(lista.cabeza.dato, datosEsperados[0], `${caso}: dato de cabeza`);
    assert.equal(lista.cola.dato, datosEsperados[datosEsperados.length - 1], `${caso}: dato de cola`);
    assert.equal(lista.cola.siguiente, null, `${caso}: cola.siguiente`);

    if (datosEsperados.length === 1) {
      assert.strictEqual(lista.cabeza, lista.cola, `${caso}: cabeza y cola son el mismo nodo`);
    } else {
      assert.notStrictEqual(lista.cabeza, lista.cola, `${caso}: cabeza y cola son distintos`);
    }
  }

  const recorridos = [];
  lista.recorrer((dato) => recorridos.push(dato));
  assert.deepEqual(recorridos, datosEsperados, `${caso}: callback de recorrer`);
}

function probarAgregarAlFinalEnVacia() {
  const lista = new ListaEnlazada();
  verificarEstado(lista, [], 'final en vacía: inicial');
  lista.agregarAlFinal('A');
  verificarEstado(lista, ['A'], 'final en vacía');
}

function probarAgregarAlFinalConUnNodo() {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  verificarEstado(lista, ['A'], 'final con un nodo: inicial');
  lista.agregarAlFinal('B');
  verificarEstado(lista, ['A', 'B'], 'final con un nodo');
}

function probarAgregarAlFinalConVariosNodos() {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  verificarEstado(lista, ['A'], 'final con varios: A');
  lista.agregarAlFinal('B');
  verificarEstado(lista, ['A', 'B'], 'final con varios: B');
  lista.agregarAlFinal('C');
  verificarEstado(lista, ['A', 'B', 'C'], 'final con varios: C');
  lista.agregarAlFinal('D');
  verificarEstado(lista, ['A', 'B', 'C', 'D'], 'final con varios');
}

function probarAgregarAlInicioEnVacia() {
  const lista = new ListaEnlazada();
  verificarEstado(lista, [], 'inicio en vacía: inicial');
  lista.agregarAlInicio('A');
  verificarEstado(lista, ['A'], 'inicio en vacía');
}

function probarAgregarAlInicioConUnNodo() {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  verificarEstado(lista, ['A'], 'inicio con un nodo: inicial');
  lista.agregarAlInicio('B');
  verificarEstado(lista, ['B', 'A'], 'inicio con un nodo');
}

function probarAgregarAlInicioConVariosNodos() {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  verificarEstado(lista, ['A'], 'inicio con varios: A');
  lista.agregarAlFinal('B');
  verificarEstado(lista, ['A', 'B'], 'inicio con varios: B');
  lista.agregarAlFinal('C');
  verificarEstado(lista, ['A', 'B', 'C'], 'inicio con varios: C');
  lista.agregarAlInicio('X');
  verificarEstado(lista, ['X', 'A', 'B', 'C'], 'inicio con varios');
}

function probarBuscar() {
  const lista = new ListaEnlazada();
  const primeraVacuna = { motivo: 'Vacunación', fecha: '02/02' };
  lista.agregarAlFinal(primeraVacuna);
  lista.agregarAlFinal({ motivo: 'Control de peso', fecha: '15/03' });
  lista.agregarAlFinal({ motivo: 'Vacunación', fecha: '20/05' });

  assert.strictEqual(
    lista.buscar((atencion) => atencion.motivo === 'Vacunación'),
    primeraVacuna,
    'buscar devuelve el primer dato coincidente',
  );
  assert.equal(lista.buscar((atencion) => atencion.motivo === 'Limpieza dental'), null);
  verificarEstado(lista, lista.aArreglo(), 'buscar no modifica la lista');
}

function probarInsertarDespuesDeNodoIntermedio() {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  lista.agregarAlFinal('C');
  verificarEstado(lista, ['A', 'C'], 'insertar después del intermedio: inicial');

  assert.equal(lista.insertarDespuesDe((dato) => dato === 'A', 'B'), true);
  verificarEstado(lista, ['A', 'B', 'C'], 'insertar después del intermedio');
}

function probarEliminarEnListaVacia() {
  const lista = new ListaEnlazada();
  assert.equal(lista.eliminar((dato) => dato === 'A'), null);
  verificarEstado(lista, [], 'eliminar en vacía');
}

function probarEliminarUnicoNodo() {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  verificarEstado(lista, ['A'], 'eliminar único: inicial');

  assert.equal(lista.eliminar((dato) => dato === 'A'), 'A');
  verificarEstado(lista, [], 'eliminar único');
}

function probarEliminarCabeza() {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  lista.agregarAlFinal('B');
  lista.agregarAlFinal('C');
  verificarEstado(lista, ['A', 'B', 'C'], 'eliminar cabeza: inicial');

  assert.equal(lista.eliminar((dato) => dato === 'A'), 'A');
  verificarEstado(lista, ['B', 'C'], 'eliminar cabeza');
}

function probarEliminarCola() {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  lista.agregarAlFinal('B');
  lista.agregarAlFinal('C');
  verificarEstado(lista, ['A', 'B', 'C'], 'eliminar cola: inicial');

  assert.equal(lista.eliminar((dato) => dato === 'C'), 'C');
  verificarEstado(lista, ['A', 'B'], 'eliminar cola');
  assert.equal(lista.cola.siguiente, null, 'la nueva cola termina en null');
}

function probarEliminarNodoIntermedio() {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  lista.agregarAlFinal('B');
  lista.agregarAlFinal('C');
  verificarEstado(lista, ['A', 'B', 'C'], 'eliminar intermedio: inicial');

  assert.equal(lista.eliminar((dato) => dato === 'B'), 'B');
  verificarEstado(lista, ['A', 'C'], 'eliminar intermedio');
}

function probarEliminarDatoInexistente() {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  lista.agregarAlFinal('B');
  verificarEstado(lista, ['A', 'B'], 'eliminar inexistente: inicial');

  assert.equal(lista.eliminar((dato) => dato === 'X'), null);
  verificarEstado(lista, ['A', 'B'], 'eliminar inexistente');
}

function probarInsertarDespuesDeCola() {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  lista.agregarAlFinal('B');
  verificarEstado(lista, ['A', 'B'], 'insertar después de cola: inicial');

  assert.equal(lista.insertarDespuesDe((dato) => dato === 'B', 'C'), true);
  verificarEstado(lista, ['A', 'B', 'C'], 'insertar después de cola');
}

probarAgregarAlFinalEnVacia();
probarAgregarAlFinalConUnNodo();
probarAgregarAlFinalConVariosNodos();
probarAgregarAlInicioEnVacia();
probarAgregarAlInicioConUnNodo();
probarAgregarAlInicioConVariosNodos();
probarBuscar();
probarInsertarDespuesDeNodoIntermedio();
probarEliminarEnListaVacia();
probarEliminarUnicoNodo();
probarEliminarCabeza();
probarEliminarCola();
probarEliminarNodoIntermedio();
probarEliminarDatoInexistente();
probarInsertarDespuesDeCola();

console.log('Pruebas de ListaEnlazada superadas: inserciones, búsqueda y eliminaciones verificadas.');