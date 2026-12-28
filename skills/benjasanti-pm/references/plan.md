# Plan del proyecto

El plan es una lista que el usuario puede auditar. No es un documento para leer de corrido.

1. Junta lo que hay: las issues abiertas del proyecto (estado, prioridad, título) y lo que el
   usuario te diga que viene. Para leerlas usa la API de Linear con `LINEAR_API_KEY`
   (`project(id){ issues(filter:{ state:{ type:{ nin:["completed","canceled"] } } }) }`).
2. Agrúpalas en etapas con un objetivo que el usuario reconozca, por ejemplo "Rutas y punto de
   salida". Una etapa termina cuando el usuario confirma su criterio de salida.
3. Dentro de cada etapa, marca de qué depende cada issue y cuáles tocan las mismas pantallas o
   módulos. Esas no van en paralelo. Para saberlo, revisa el código del repo, no solo el título.
4. Las issues con bandera (`Banderas` del bloque `pm`) van primero en el plan y en cada semana,
   `Urgente` antes que `Prioritaria`. Lo que dependa de ellas se ordena detrás.
5. Marca las issues chicas y claras como express. Las demás pasan por el Grill normal.
6. Si una duda se resuelve mirando el código o con una prueba corta, resuélvela tú. Al usuario
   solo le preguntas producto y prioridades.
7. Muestra el plan en el chat. Con la aprobación del usuario, guárdalo en el bloque `plan`.

## Formato

```md
## Plan del proyecto

### Etapas
| Etapa | Objetivo | Criterio de salida | Estado |
| --- | --- | --- | --- |
| 1 · <nombre> | <objetivo> | <criterio> | En curso |

### Etapa 1 · <nombre>
- [<ISSUE>](<url>) <título>. Depende de: <issues o "nada">. Tipo: express | grill.
- Propuesta: <título>. Depende de: <...>.

### Decisiones
- <AAAA-MM-DD> · <decisión> · <por qué>

### Preguntas abiertas
- <pregunta>
```

Los estados de etapa son `Pendiente`, `En curso` y `Terminada`. Una propuesta pasa a issue solo
cuando el usuario la aprueba. La issue se crea en el equipo del proyecto, asignada al usuario y
dentro del proyecto.
