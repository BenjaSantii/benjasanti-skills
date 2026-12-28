# Lanzar issues

Lanzas con el lanzador de Issue Delivery Orchestrator Local, el mismo que el usuario usa desde su
Mac. Crea el workspace hijo, espera su preparación, abre la sesión Generador y lo mueve a la
sección `En Proceso` o `express`.

## Antes de lanzar

- El usuario dijo "dale" para esas issues en este chat.
- Ninguna depende de una issue que siga abierta, según el plan y los bloqueos de Linear.
- No hay otra issue en curso que toque los mismos archivos.

## Comandos

El plugin está en la ruta que muestra `claude plugin list --json` para
`issue-delivery-orchestrator-local`. Desde la raíz del checkout:

```bash
export ISSUE_DELIVERY_REPOSITORY="$(git rev-parse --show-toplevel)"
python3 <plugin-root>/scripts/issue-delivery <ISSUE> cloud-launch [--express | --grill]
python3 <plugin-root>/scripts/issue-delivery <ISSUE> cloud-launch [--express | --grill] --confirm
```

- `--express` para las issues que el plan marca como express. `--grill` para las que no tienen
  spec. Sin flag, la issue debe tener spec y tickets aprobados.
- El primer comando solo muestra el plan. Revisa `workspaceBaseBehindPrTarget`: si la issue
  depende de trabajo que solo está en `test`, agrega `--base test`.
- Con `--confirm` el comando espera hasta 25 minutos. Lánzalo en segundo plano y lanza las issues
  de a una.
- Si responde `FAILED`, muéstrale la causa al usuario. Si se corta por tiempo, reanuda con
  `cloud-launch --confirm --workspace <id>`.

Después de lanzar, agrega la fila a `Runs lanzados` y dile al usuario qué workspace abrir. En
express y grill, el usuario tiene que entrar al Generador para responder el Grill.
