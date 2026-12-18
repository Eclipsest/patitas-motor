const Cola = require('../estructuras/Cola');

class Recepcion {
  constructor() {
    this.urgencias = new Cola();
    this.generales = new Cola();
  }

  registrarLlegada(turno) {
    if (turno.tipo === 'Urgencia') {
      this.urgencias.encolar(turno);
      return;
    }

    this.generales.encolar(turno);
  }

  llamarSiguiente() {
    if (!this.urgencias.estaVacia()) {
      return this.urgencias.desencolar();
    }

    if (!this.generales.estaVacia()) {
      return this.generales.desencolar();
    }

    console.log('Sala de espera vacía: no hay turnos para llamar.');
    return null;
  }
}

module.exports = Recepcion;