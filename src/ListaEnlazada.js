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
}

module.exports = ListaEnlazada;