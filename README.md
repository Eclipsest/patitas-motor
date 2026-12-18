# Patitas Motor v0.2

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
node src/simulacion.js
node src/catalogo.js
node pruebas/catalogo.js
node pruebas/editor.js
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/lista-recursiva.js
node pruebas/cola.js
```

`src/reporte.js` muestra los historiales, sus cantidades, costos y la última
vacunación registrada. Las pruebas ejercitan los nodos y la lista enlazada.
`pruebas/cola.js` valida la atención FIFO y compara el rendimiento con
`push`/`shift` para 100.000 turnos.
`src/simulacion.js` simula la prioridad de recepción y reporta las esperas.
También registra cada atención terminada en su historial clínico, demuestra una
corrección con deshacer y valida el caso de sala vacía sin fallar.
`src/catalogo.js` busca servicios y rutas, calcula paquetes y filtra por rango
de precio recursivamente. `pruebas/catalogo.js` comprueba el conteo, la
profundidad, las rutas y los cálculos.

## Estructuras

- `Nodo`: dato de una atención y referencia al nodo siguiente.
- `ListaEnlazada`: nodos con referencias a cabeza y cola, inserción, búsqueda,
  eliminación y recorrido.
- `RegistroClinico`: un `Map` indexa una lista enlazada por mascota.
- `Cola`: una cola FIFO enlazada para gestionar los turnos de recepción.
- `Recepcion`: prioriza urgencias sobre consultas generales usando dos colas.
- `Pila`: estructura LIFO enlazada con operaciones O(1).
- `Editor`: registra acciones reversibles sobre `RegistroClinico` con pilas de deshacer y rehacer.

Los diagramas y análisis de complejidad están en `bitacora.md`.
