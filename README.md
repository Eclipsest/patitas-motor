# Patitas Motor v0.1

Motor clínico en JavaScript para registrar y consultar historiales veterinarios
de varias mascotas, usando listas enlazadas para guardar las atenciones en
orden cronológico.

## Requisitos

- Node.js
- Git

## Ejecutar

Desde la raíz del repositorio:

```bash
node src/reporte.js
node pruebas/nodos.js
node pruebas/lista.js
```

`src/reporte.js` muestra los historiales, sus cantidades, costos y la última
vacunación registrada. Las pruebas ejercitan los nodos y la lista enlazada.

## Estructuras

- `Nodo`: dato de una atención y referencia al nodo siguiente.
- `ListaEnlazada`: nodos con referencias a cabeza y cola, inserción, búsqueda,
  eliminación y recorrido.
- `RegistroClinico`: un `Map` indexa una lista enlazada por mascota.

Los diagramas y análisis de complejidad están en `bitacora.md`.
