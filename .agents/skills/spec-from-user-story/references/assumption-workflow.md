# Assumption Workflow

The workflow requires exactly 10 assumptions before creating the final spec.

Minimum inputs the workflow can use:
- Objetivo.
- Contexto tecnico.
- Restricciones.
- Definicion de terminado.

If one or more inputs are missing, represent the missing information as assumptions unless the request is too vague to continue.

Confirmation flow:
- Generate 10 assumptions.
- Let the user reject assumptions by number.
- For each rejected assumption, provide 4 alternatives plus `Otra`.
- Keep a 10-slot progress bar using `#` and `-`.
- Show a final summary after all assumptions are confirmed.
- Ask for explicit approval before creating `spec.md`.

Standard output elements:
- Diagnostico.
- Acciones sugeridas.
- Cambios concretos.
- Riesgos/tradeoffs.
- Validaciones.

Never create the final spec before confirmation.
