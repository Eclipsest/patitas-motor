const catalogoOriginal = {
  nombre: 'Patitas',
  servicios: [],
  subcategorias: [
    {
      nombre: 'Consultas',
      servicios: [
        { nombre: 'Consulta general', precio: 60000 },
        { nombre: 'Consulta a domicilio', precio: 90000 },
      ],
      subcategorias: [
        {
          nombre: 'Especializada',
          servicios: [
            { nombre: 'Dermatología', precio: 110000 },
            { nombre: 'Cardiología', precio: 130000 },
          ],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: 'Cirugías',
      servicios: [],
      subcategorias: [
        {
          nombre: 'Esterilización',
          servicios: [
            { nombre: 'Gata', precio: 280000 },
            { nombre: 'Perra', precio: 350000 },
          ],
          subcategorias: [],
        },
        {
          nombre: 'Limpieza dental',
          servicios: [
            { nombre: 'Con anestesia', precio: 150000 },
          ],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: 'Vacunas',
      servicios: [
        { nombre: 'Rabia', precio: 45000 },
        { nombre: 'Triple felina', precio: 85000 },
      ],
      subcategorias: [],
    },
  ],
};

const catalogo = structuredClone(catalogoOriginal);
const especializada = catalogo.subcategorias
  .find((categoria) => categoria.nombre === 'Consultas')
  .subcategorias.find((categoria) => categoria.nombre === 'Especializada');
especializada.subcategorias.push({
  nombre: 'Oftalmología',
  servicios: [{ nombre: 'Evaluación ocular', precio: 120000 }],
  subcategorias: [],
});

function contarServicios(categoria) {
  let total = categoria.servicios.length;

  for (const subcategoria of categoria.subcategorias) {
    total += contarServicios(subcategoria);
  }

  return total;
}

function listarCatalogo(categoria, nivel = 0) {
  const sangria = '  '.repeat(nivel);
  const sangriaServicio = '  '.repeat(nivel + 1);

  console.log(`${sangria}${categoria.nombre}`);
  for (const servicio of categoria.servicios) {
    console.log(`${sangriaServicio}- ${servicio.nombre}: $${servicio.precio.toLocaleString('es-CO')}`);
  }

  for (const subcategoria of categoria.subcategorias) {
    listarCatalogo(subcategoria, nivel + 1);
  }
}

function profundidad(categoria) {
  if (categoria.subcategorias.length === 0) {
    return 1;
  }

  let profundidadMaxima = 0;
  for (const subcategoria of categoria.subcategorias) {
    profundidadMaxima = Math.max(profundidadMaxima, profundidad(subcategoria));
  }

  return profundidadMaxima + 1;
}

function buscarServicio(categoria, nombre) {
  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) {
      return servicio;
    }
  }

  for (const subcategoria of categoria.subcategorias) {
    const encontrado = buscarServicio(subcategoria, nombre);
    if (encontrado !== null) {
      return encontrado;
    }
  }

  return null;
}

function buscarRutaServicio(categoria, nombre, rutaCategoria) {
  const rutaActual = [...rutaCategoria, categoria.nombre];

  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) {
      return [...rutaActual, servicio.nombre];
    }
  }

  for (const subcategoria of categoria.subcategorias) {
    const ruta = buscarRutaServicio(subcategoria, nombre, rutaActual);
    if (ruta !== null) {
      return ruta;
    }
  }

  return null;
}

function rutaDeServicio(categoria, nombre) {
  return buscarRutaServicio(categoria, nombre, []);
}

function sumarPreciosServicios(categoria) {
  let total = 0;
  for (const servicio of categoria.servicios) {
    total += servicio.precio;
  }

  for (const subcategoria of categoria.subcategorias) {
    total += sumarPreciosServicios(subcategoria);
  }

  return total;
}

function precioPaquete(categoria) {
  return Math.round(sumarPreciosServicios(categoria) * 0.9);
}

function agregarServiciosEnRango(categoria, min, max, resultado) {
  for (const servicio of categoria.servicios) {
    if (servicio.precio >= min && servicio.precio <= max) {
      resultado.push(servicio);
    }
  }

  for (const subcategoria of categoria.subcategorias) {
    agregarServiciosEnRango(subcategoria, min, max, resultado);
  }
}

function serviciosEnRango(categoria, min, max) {
  const resultado = [];
  agregarServiciosEnRango(categoria, min, max, resultado);
  return resultado;
}

if (require.main === module) {
  console.log(`Servicios del catálogo original: ${contarServicios(catalogoOriginal)}`);
  console.log(`Profundidad original: ${profundidad(catalogoOriginal)}`);
  console.log(`Servicios con subcategoría nueva: ${contarServicios(catalogo)}`);
  console.log(`Profundidad extendida: ${profundidad(catalogo)}`);
  listarCatalogo(catalogo);
}

module.exports = {
  catalogo,
  catalogoOriginal,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
};