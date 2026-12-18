const assert = require('node:assert/strict');
const Recepcion = require('./dominio/Recepcion');
const RegistroClinico = require('./dominio/RegistroClinico');
const Editor = require('./dominio/Editor');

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

function simularAtenciones(turnos, alTerminarAtencion = () => {}) {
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

    const turnoAtendido = {
      ...turno,
      horaAtencion: tiempoActual,
      minutosEspera: tiempoActual - turno.horaLlegada,
    };
    atendidos.push(turnoAtendido);
    tiempoActual += DURACION_ATENCION;
    alTerminarAtencion({ ...turnoAtendido, horaFinalizacion: tiempoActual });
  }

  return atendidos;
}

function formatearHora(minutos) {
  const horas = Math.floor(minutos / 60);
  const minutosRestantes = minutos % 60;
  return `${String(horas).padStart(2, '0')}:${String(minutosRestantes).padStart(2, '0')}`;
}

function ejecutarSimulacion() {
  const salaVacia = new Recepcion();
  assert.equal(salaVacia.llamarSiguiente(), null);

  const registroClinico = new RegistroClinico();
  const editor = new Editor(registroClinico);
  let errorCorregido = false;

  const atendidos = simularAtenciones(llegadas, (turno) => {
    const atencion = {
      mascota: turno.mascota,
      fecha: 'Sábado',
      horaLlegada: formatearHora(turno.horaLlegada),
      horaAtencion: formatearHora(turno.horaAtencion),
      horaFinalizacion: formatearHora(turno.horaFinalizacion),
      tipo: turno.tipo,
      motivo: turno.motivo,
      veterinario: 'Veterinario de turno',
      costo: 0,
    };

    if (turno.mascota === 'Kira' && !errorCorregido) {
      const mascotaIncorrecta = 'Toby';
      editor.agregar(mascotaIncorrecta, atencion);
      const historialIncorrecto = registroClinico.historiales.get(mascotaIncorrecta);
      assert.notEqual(historialIncorrecto.buscar((dato) => dato === atencion), null);
      assert.notEqual(atencion.mascota, mascotaIncorrecta);
      console.log(`\nError detectado: atención de ${turno.mascota} registrada a nombre de ${mascotaIncorrecta}.`);

      assert.equal(editor.deshacer(), true);
      assert.equal(historialIncorrecto.buscar((dato) => dato === atencion), null);
      editor.agregar(turno.mascota, atencion);
      assert.equal(editor.pilaRehacer.estaVacia(), true);
      console.log('Corrección aplicada con deshacer; atención registrada en el historial correcto.');
      errorCorregido = true;
    } else {
      editor.agregar(turno.mascota, atencion);
    }

    const historialCorrecto = registroClinico.historiales.get(turno.mascota);
    assert.notEqual(historialCorrecto.buscar((dato) => dato === atencion), null);
  });

  const resultadoComparacion = atendidos.map(({ mascota, horaAtencion, minutosEspera }) => ({
    mascota,
    horaAtencion,
    minutosEspera,
  }));

  assert.deepEqual(resultadoComparacion, trazaManual, 'La simulación debe coincidir con la traza manual.');
  assert.equal(errorCorregido, true, 'El error de registro debe corregirse durante la simulación.');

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

  const totalAtenciones = [...registroClinico.historiales.values()]
    .reduce((total, historial) => total + historial.obtenerTamanio(), 0);
  assert.equal(totalAtenciones, llegadas.length);

  console.log('\nHistoriales clínicos actualizados:');
  for (const [mascota, historial] of registroClinico.historiales) {
    console.log(`${mascota}:`);
    historial.recorrer((atencion) => {
      console.log(
        `  ${atencion.horaAtencion}-${atencion.horaFinalizacion} | ${atencion.tipo} | ${atencion.motivo}`,
      );
    });
  }
}

if (require.main === module) {
  ejecutarSimulacion();
}

module.exports = { simularAtenciones, llegadas, formatearHora };