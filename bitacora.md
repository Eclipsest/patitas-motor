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
