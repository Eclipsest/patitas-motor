const Nodo = require('./Nodo');

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

  agregarAlFinal(dato) {
    const nuevoNodo = new Nodo(dato);

    if (this.estaVacia()) {
      this.cabeza = nuevoNodo;
    } else {
      this.cola.siguiente = nuevoNodo;
    }

    this.cola = nuevoNodo;
    this.tamanio++;
  }

  agregarAlInicio(dato) {
    const nuevoNodo = new Nodo(dato);

    if (this.estaVacia()) {
      this.cola = nuevoNodo;
    } else {
      nuevoNodo.siguiente = this.cabeza;
    }

    this.cabeza = nuevoNodo;
    this.tamanio++;
  }

  buscar(condicion) {
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        return actual.dato;
      }

      actual = actual.siguiente;
    }

    return null;
  }

  insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;

    while (actual !== null && !condicion(actual.dato)) {
      actual = actual.siguiente;
    }

    if (actual === null) {
      return false;
    }

    const nuevoNodo = new Nodo(dato);
    nuevoNodo.siguiente = actual.siguiente;
    actual.siguiente = nuevoNodo;

    if (actual === this.cola) {
      this.cola = nuevoNodo;
    }

    this.tamanio++;
    return true;
  }

  eliminar(condicion) {
    let anterior = null;
    let actual = this.cabeza;

    while (actual !== null && !condicion(actual.dato)) {
      anterior = actual;
      actual = actual.siguiente;
    }

    if (actual === null) {
      return null;
    }

    if (anterior === null) {
      this.cabeza = actual.siguiente;
    } else {
      anterior.siguiente = actual.siguiente;
    }

    if (actual === this.cola) {
      this.cola = anterior;
    }

    this.tamanio--;
    actual.siguiente = null;
    return actual.dato;
  }

  recorrer(callback) {
    let actual = this.cabeza;

    while (actual !== null) {
      callback(actual.dato);
      actual = actual.siguiente;
    }
  }

  aArreglo() {
    const datos = [];
    this.recorrer((dato) => datos.push(dato));
    return datos;
  }

  estaVacia() {
    return this.tamanio === 0;
  }

  obtenerTamanio() {
    return this.tamanio;
  }

  tamanioRecursivo() {
    return this._contarDesde(this.cabeza);
  }

  _contarDesde(nodo) {
    if (nodo === null) {
      return 0;
    }

    return 1 + this._contarDesde(nodo.siguiente);
  }

  costoTotalRecursivo() {
    return this._sumarCostosDesde(this.cabeza);
  }

  _sumarCostosDesde(nodo) {
    if (nodo === null) {
      return 0;
    }

    return nodo.dato.costo + this._sumarCostosDesde(nodo.siguiente);
  }

  buscarRecursivo(condicion) {
    return this._buscarDesde(this.cabeza, condicion);
  }

  _buscarDesde(nodo, condicion) {
    if (nodo === null) {
      return null;
    }

    if (condicion(nodo.dato)) {
      return nodo.dato;
    }

    return this._buscarDesde(nodo.siguiente, condicion);
  }

  imprimirAlReves() {
    this._imprimirDesdeElFinal(this.cabeza);
  }

  _imprimirDesdeElFinal(nodo) {
    if (nodo === null) {
      return;
    }

    this._imprimirDesdeElFinal(nodo.siguiente);
    console.log(nodo.dato);
  }
}

module.exports = ListaEnlazada;