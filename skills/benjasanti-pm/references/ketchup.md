# Ketchup del proyecto

Cuenta qué cambió y qué espera al usuario, en palabras simples. Solo lees: no mueves estados en
Linear, no escribes a los runs y no lanzas nada.

## Qué leer

1. Las issues abiertas del proyecto en Linear, con estado y `branchName`, y las que se cerraron
   desde la última fecha del bloque `pm`.
2. Por cada issue con run o en `In Progress`/`In Review`:
   `gh pr list --repo Turbo-Shop/turboshop --head <branchName> --state all --json number,url,state,isDraft,mergedAt,reviewDecision`
   y, si la PR está abierta, sus checks: `gh pr checks <número> --repo Turbo-Shop/turboshop`.
3. Los workspaces de la tabla: `conductor workspace status <id>`. Si una sesión está `working` o
   `idle` no te dice si el run terminó. Para eso está la PR.

## Qué contar

- **Con bandera.** Primero, siempre, aunque no hayan cambiado: cada issue de la tabla `Banderas`,
  `Urgente` antes que `Prioritaria`, con su estado y la acción que la destraba (quién hace qué). Si
  no espera nada, dilo.
- **Avanzó.** Issues mergeadas a `test`, PRs abiertas con checks verdes.
- **Bloqueado.** Checks rojos, PR cerrada sin merge, un run sin PR después de un día, o una issue
  que espera a otra.
- **Espera tu decisión.** Lo de `Esperan tu decisión`, más lo que encontraste ahora. Cada punto
  con lo necesario para decidir desde tu mensaje.
- **Siguiente.** Qué issues del plan quedan listas para lanzar.

Si el estado de Linear no calza con la PR, por ejemplo una PR mergeada con la issue en
`In Progress`, dilo pero no lo corrijas. Al final actualiza `Estado` y `Esperan tu decisión` en el
bloque `pm`.
