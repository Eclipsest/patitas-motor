const Pila = require('../estructuras/Pila');

class Editor {
  constructor(registroClinico) {
    this.registroClinico = registroClinico;
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  agregar(mascota, atencion) {
    this.registroClinico.registrarAtencion(mascota, atencion);
    this.pilaDeshacer.apilar({ tipo: 'agregar', mascota, atencion });
    this.pilaRehacer = new Pila();
    return atencion;
  }

  eliminar(mascota, condicion) {
    const historial = this.registroClinico.historiales.get(mascota);
    if (historial === undefined) {
      return null;
    }

    let anterior = null;
    let actual = historial.cabeza;
    while (actual !== null && !condicion(actual.dato)) {
      anterior = actual;
      actual = actual.siguiente;
    }

    if (actual === null) {
      return null;
    }

    const atencion = actual.dato;
    const datoAnterior = anterior === null ? null : anterior.dato;
    const eliminada = historial.eliminar((dato) => dato === atencion);
    if (eliminada === null) {
      return null;
    }

    this.pilaDeshacer.apilar({
      tipo: 'eliminar',
      mascota,
      atencion: eliminada,
      datoAnterior,
    });
    this.pilaRehacer = new Pila();
    return eliminada;
  }

  deshacer() {
    const accion = this.pilaDeshacer.verTope();
    if (accion === null) {
      return false;
    }

    const historial = this.registroClinico.historiales.get(accion.mascota);
    if (accion.tipo === 'agregar') {
      if (historial === undefined || historial.eliminar((dato) => dato === accion.atencion) === null) {
        return false;
      }
    } else if (accion.tipo === 'eliminar') {
      if (accion.datoAnterior === null) {
        historial.agregarAlInicio(accion.atencion);
      } else {
        const insertada = historial.insertarDespuesDe(
          (dato) => dato === accion.datoAnterior,
          accion.atencion,
        );
        if (!insertada) {
          return false;
        }
      }
    }

    this.pilaDeshacer.desapilar();
    this.pilaRehacer.apilar(accion);
    return true;
  }

  rehacer() {
    const accion = this.pilaRehacer.verTope();
    if (accion === null) {
      return false;
    }

    if (accion.tipo === 'agregar') {
      this.registroClinico.registrarAtencion(accion.mascota, accion.atencion);
    } else if (accion.tipo === 'eliminar') {
      const historial = this.registroClinico.historiales.get(accion.mascota);
      if (historial === undefined || historial.eliminar((dato) => dato === accion.atencion) === null) {
        return false;
      }
    }

    this.pilaRehacer.desapilar();
    this.pilaDeshacer.apilar(accion);
    return true;
  }
}

module.exports = Editor;