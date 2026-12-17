# Historial de atenciones de Lola

Lola es una gata de 4 años. Cada nodo guarda una atención en `dato` y una
referencia al siguiente nodo en `siguiente`.

```text
cabeza
	|
	v
[02/02 | Vacunación | Dra. Ríos | $85.000] ->
[15/03 | Control de peso | Dr. Gómez | $40.000] ->
[20/05 | Limpieza dental | Dra. Ríos | $150.000] -> null
```

El recorrido desde `cabeza` visita las tres atenciones en orden cronológico.
El costo total del historial es **$275.000**.

## Enlace perdido

Al asignar `nodo1.siguiente = null`, el diagrama queda así:

```text
cabeza
	|
	v
[02/02 | Vacunación] -> null

[15/03 | Control de peso] -> [20/05 | Limpieza dental] -> null
```

El recorrido que empieza en `cabeza` ahora imprime solo la vacunación: el ciclo
avanza siguiendo `siguiente`, y ya no hay un enlace desde el primer nodo hacia
los otros dos. Los nodos posteriores dejan de ser alcanzables desde `cabeza`
(aunque una variable que aún los referencie podría conservarlos).

## Cambios de referencias al insertar

En los dibujos, cada letra representa un nodo y `siguiente` apunta al nodo de
la derecha. `null` indica que no hay otro nodo.

### Agregar al final

Lista vacía, `tamanio: 0 -> 1`:

```text
Antes: cabeza -> null     cola -> null
Después: cabeza, cola -> [A] -> null
```

Un nodo, `tamanio: 1 -> 2`:

```text
Antes: cabeza -> [A] -> null <- cola
Después: cabeza -> [A] -> [B] -> null <- cola
						 A.siguiente = B
```

Varios nodos, `tamanio: n -> n + 1`:

```text
Antes: cabeza -> [A] -> [B] -> [C] -> null <- cola
Después: cabeza -> [A] -> [B] -> [C] -> [D] -> null <- cola
									  C.siguiente = D
									  cola = D
```

### Agregar al inicio

Lista vacía, `tamanio: 0 -> 1`:

```text
Antes: cabeza -> null     cola -> null
Después: cabeza, cola -> [A] -> null
```

Un nodo, `tamanio: 1 -> 2`:

```text
Antes: cabeza -> [A] -> null <- cola
Después: cabeza -> [B] -> [A] -> null <- cola
				  B.siguiente = A
```

Varios nodos, `tamanio: n -> n + 1`:

```text
Antes: cabeza -> [A] -> [B] -> [C] -> null <- cola
Después: cabeza -> [X] -> [A] -> [B] -> [C] -> null <- cola
				  X.siguiente = A
				  cabeza = X
```

## Complejidad de las operaciones

Sea `n` la cantidad de nodos de la lista.

| Operación | Tiempo | Espacio adicional | Motivo |
| --- | --- | --- | --- |
| `constructor()` | O(1) | O(1) | Inicializa cabeza, cola y tamaño. |
| `agregarAlFinal(dato)` | O(1) | O(1) | Enlaza desde la cola actual y actualiza la cola; no recorre nodos. |
| `agregarAlInicio(dato)` | O(1) | O(1) | Enlaza el nodo nuevo con la cabeza actual y actualiza la cabeza. |
| `recorrer(callback)` | O(n) | O(1) | Visita cada nodo una vez y ejecuta el callback. |
| `aArreglo()` | O(n) | O(n) | Recorre la lista y almacena sus datos en el arreglo de salida. |
| `estaVacia()` | O(1) | O(1) | Consulta el tamaño, sin recorrer la lista. |
| `obtenerTamanio()` | O(1) | O(1) | Devuelve el contador mantenido por la lista. |
