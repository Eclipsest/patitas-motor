const assert = require('node:assert/strict');
const Recepcion = require('./Recepcion');

const DURACION_ATENCION = 20;

const llegadas = [
  { horaLlegada: 8 * 60, mascota: 'Toby', tipo: 'General', motivo: 'Control de vacunas' },
  { horaLlegada: 8 * 60 + 5, mascota: 'Max', tipo: 'General', motivo: 'Revisión de piel' },
  { horaLlegada: 8 * 60 + 10, mascota: 'Luna', tipo: 'Urgencia', motivo: 'Intoxicación' },
  { horaLlegada: 8 * 60 + 20, mascota: 'Simón', tipo: 'General', motivo: 'Corte de uñas' },
  { horaLlegada: 8 * 60 + 25, mascota: 'Kira', tipo: 'Urgencia', motivo: 'Herida en pata' },
  { horaLlegada: 8 * 60 + 40, mascota: 'Nala', tipo: 'General', motivo: 'Desparasitación' },
  { horaLlegada: 9 * 60, mascota: 'Rocky', tipo: 'Urgencia', motivo: 'Dificultad para respirar' },
];

const trazaManual = [
  { mascota: 'Toby', horaAtencion: 8 * 60, minutosEspera: 0 },
  { mascota: 'Luna', horaAtencion: 8 * 60 + 20, minutosEspera: 10 },
  { mascota: 'Kira', horaAtencion: 8 * 60 + 40, minutosEspera: 15 },
  { mascota: 'Rocky', horaAtencion: 9 * 60, minutosEspera: 0 },
  { mascota: 'Max', horaAtencion: 9 * 60 + 20, minutosEspera: 75 },
  { mascota: 'Simón', horaAtencion: 9 * 60 + 40, minutosEspera: 80 },
  { mascota: 'Nala', horaAtencion: 10 * 60, minutosEspera: 80 },
];

function simularAtenciones(turnos) {
  const recepcion = new Recepcion();
  const llegadasOrdenadas = [...turnos].sort((a, b) => a.horaLlegada - b.horaLlegada);
  const atendidos = [];
  let indiceLlegada = 0;
  let tiempoActual = 0;

  while (
    indiceLlegada < llegadasOrdenadas.length
    || !recepcion.urgencias.estaVacia()
    || !recepcion.generales.estaVacia()
  ) {
    if (
      recepcion.urgencias.estaVacia()
      && recepcion.generales.estaVacia()
      && indiceLlegada < llegadasOrdenadas.length
      && tiempoActual < llegadasOrdenadas[indiceLlegada].horaLlegada
    ) {
      tiempoActual = llegadasOrdenadas[indiceLlegada].horaLlegada;
    }

    while (
      indiceLlegada < llegadasOrdenadas.length
      && llegadasOrdenadas[indiceLlegada].horaLlegada <= tiempoActual
    ) {
      recepcion.registrarLlegada(llegadasOrdenadas[indiceLlegada]);
      indiceLlegada++;
    }

    const turno = recepcion.llamarSiguiente();
    if (turno === null) {
      continue;
    }

    atendidos.push({
      ...turno,
      horaAtencion: tiempoActual,
      minutosEspera: tiempoActual - turno.horaLlegada,
    });
    tiempoActual += DURACION_ATENCION;
  }

  return atendidos;
}

function formatearHora(minutos) {
  const horas = Math.floor(minutos / 60);
  const minutosRestantes = minutos % 60;
  return `${String(horas).padStart(2, '0')}:${String(minutosRestantes).padStart(2, '0')}`;
}

function ejecutarSimulacion() {
  const atendidos = simularAtenciones(llegadas);
  const resultadoComparacion = atendidos.map(({ mascota, horaAtencion, minutosEspera }) => ({
    mascota,
    horaAtencion,
    minutosEspera,
  }));

  assert.deepEqual(resultadoComparacion, trazaManual, 'La simulación debe coincidir con la traza manual.');

  console.log('Orden de atención (coincide con la traza manual):');
  for (const turno of atendidos) {
    console.log(
      `${formatearHora(turno.horaAtencion)} | ${turno.mascota} (${turno.tipo}) | `
      + `llegó ${formatearHora(turno.horaLlegada)} | espera ${turno.minutosEspera} min | ${turno.motivo}`,
    );
  }

  const esperasPorTipo = {
    Urgencia: { total: 0, cantidad: 0 },
    General: { total: 0, cantidad: 0 },
  };

  for (const turno of atendidos) {
    const resumen = esperasPorTipo[turno.tipo];
    resumen.total += turno.minutosEspera;
    resumen.cantidad++;
  }

  console.log('\nTiempo de espera promedio:');
  for (const tipo of ['Urgencia', 'General']) {
    const resumen = esperasPorTipo[tipo];
    const promedio = resumen.total / resumen.cantidad;
    console.log(`${tipo}: ${promedio.toFixed(2)} min`);
  }
}

if (require.main === module) {
  ejecutarSimulacion();
}

module.exports = simularAtenciones;