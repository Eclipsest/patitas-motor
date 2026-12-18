const RegistroClinico = require('./dominio/RegistroClinico');

const registro = new RegistroClinico();
const atenciones = [
  { mascota: 'Lola (gata)', fecha: '02/02', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 },
  { mascota: 'Lola (gata)', fecha: '15/03', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000 },
  { mascota: 'Lola (gata)', fecha: '20/05', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 },
  { mascota: 'Toby (perro)', fecha: '10/01', motivo: 'Consulta por cojera', veterinario: 'Dr. Gómez', costo: 60000 },
  { mascota: 'Toby (perro)', fecha: '12/01', motivo: 'Radiografía de pata', veterinario: 'Dr. Gómez', costo: 120000 },
  { mascota: 'Toby (perro)', fecha: '05/04', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 },
  { mascota: 'Mía (gata)', fecha: '18/02', motivo: 'Esterilización', veterinario: 'Dra. Ríos', costo: 280000 },
  { mascota: 'Mía (gata)', fecha: '25/02', motivo: 'Control posquirúrgico', veterinario: 'Dra. Ríos', costo: 0 },
];

for (const atencionRegistrada of atenciones) {
  const { mascota, ...atencion } = atencionRegistrada;
  registro.registrarAtencion(mascota, atencion);
}

function esVacunacion(atencion) {
  return atencion.motivo.toLowerCase().includes('vacunación');
}

function formatearCosto(costo) {
  return `$${costo.toLocaleString('es-CO')}`;
}

for (const [mascota, historial] of registro.historiales) {
  let cantidad = 0;
  let costoTotal = 0;
  let ultimaVacunacionRecorrida = null;

  console.log(`\nHistorial de ${mascota}`);
  historial.recorrer((atencion) => {
    cantidad++;
    costoTotal += atencion.costo;
    if (esVacunacion(atencion)) {
      ultimaVacunacionRecorrida = atencion;
    }
    console.log(
      `${atencion.fecha} | ${atencion.motivo} | ${atencion.veterinario} | ${formatearCosto(atencion.costo)}`,
    );
  });

  const ultimaVacunacion = ultimaVacunacionRecorrida === null
    ? null
    : historial.buscar((atencion) => atencion === ultimaVacunacionRecorrida);

  console.log(`Atenciones: ${cantidad}`);
  console.log(`Costo total: ${formatearCosto(costoTotal)}`);
  if (ultimaVacunacion === null) {
    console.log('Última vacunación: sin registro');
  } else {
    console.log(
      `Última vacunación: ${ultimaVacunacion.fecha} | ${ultimaVacunacion.motivo} | ${ultimaVacunacion.veterinario}`,
    );
  }
}