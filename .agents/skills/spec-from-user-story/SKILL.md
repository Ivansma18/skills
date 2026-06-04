---
name: spec-from-user-story
description: spec.md from user story. Use when the user asks to create, formalize, refine, or document a spec.md from a historia de usuario or user story using assumptions, confirmation, and a structured specification template.
---

# Spec From User Story

## Scope

Use this Skill to transform a user story, feature request, product idea, or informal requirement into a formal `spec.md` through a guided assumption-confirmation workflow.

The Skill must:
- Work in Spanish by default unless the user asks for another language.
- Generate exactly 10 assumptions related to the user story.
- Let the user reject or refine assumptions by number.
- Show 4 replacement options plus `Otra` for custom input when an assumption is rejected.
- Track confirmation progress with a 10-slot progress bar.
- Show a final summary before creating the spec.
- Ask for explicit approval before creating or writing `spec.md`.

Out of scope:
- Implementing the feature described by the spec.
- Designing UI screens beyond documenting requirements.
- Writing tests, schemas, API clients, or production code.
- Creating specs from already complete technical documents that do not need assumption discovery.

## Trigger phrases

Use this Skill when the user asks to:
- Create a `spec.md` from a user story.
- Formalize a feature request into a specification.
- Convert an informal requirement into an implementation-ready spec.
- Refine a product idea through assumptions before writing a spec.
- Document scope, functional requirements, technical requirements, acceptance criteria, and risks from a story.

Common valid prompts:
- "Crea una spec.md en base a esta historia de usuario: como admin quiero aprobar solicitudes para controlar accesos."
- "Ayudame a formalizar esta historia de usuario antes de implementarla."
- "Convierte este requerimiento en una spec con asunciones y criterios de aceptacion."
- "Necesito una spec.md para esta feature, primero validemos asunciones."
- "Genera 10 asunciones sobre esta historia y luego crea la spec."

Ambiguous prompts:
- "Documenta esta feature."
- "Haz una especificacion."
- "Ayudame con esta historia."
- "Define los requisitos."

For ambiguous prompts, ask one short clarification question if it is not clear whether the user wants the assumption-driven `spec.md` workflow.

Do not use this Skill when:
- The user asks to implement code directly.
- The user asks for UI design, components, styling, or frontend polish.
- The user asks for validation schemas, API contracts, or type definitions only.
- The user asks for a code review or PR review.
- The user already provides a complete spec and only asks to edit wording or grammar.

Use instead:
- `frontend-design` when the task is to build or improve web UI, pages, layouts, or visual design.
- `zod` when the task is to define validation schemas, parsing, or type-safe validation.
- `vercel-composition-patterns` when the task is React component API design, compound components, render props, or composition architecture.

## Inputs esperados

Expected inputs can include:
- Objetivo: what outcome the user wants from the feature or spec.
- Contexto tecnico: current system, stack, architecture, dependencies, or implementation environment.
- Restricciones: business, technical, performance, accessibility, security, timeline, or scope constraints.
- Definicion de terminado: conditions that make the spec or feature complete.
- A user story in the format "Como [actor], quiero [accion], para [beneficio]".
- A short feature request.
- Product context or business goal.
- Known constraints, dependencies, roles, permissions, or edge cases.
- A target location for the `spec.md`, if the user wants the file written.

The Skill must be able to operate when the user provides only partial information for these minimum inputs. Missing inputs should be converted into explicit assumptions instead of blocking, unless the story is too vague to generate useful assumptions.

If the story is too vague to generate useful assumptions, ask one concise clarification question before generating assumptions.

## Procedimiento

### 1. Understand the story

Extract:
- Actor or user type.
- Desired action or capability.
- Expected benefit or business value.
- Known constraints.
- Ambiguities that require assumptions.

### 2. Generate 10 assumptions

Generate exactly 10 numbered assumptions. Each assumption must be concrete, testable, and related to the story.

Cover these dimensions when relevant:
- User flow.
- Data inputs and outputs.
- Permissions and roles.
- Validation and error states.
- Edge cases.
- Integrations or dependencies.
- Technical constraints.
- Accessibility or usability.
- Performance expectations.
- Out-of-scope behavior.

Use this format:

```markdown
## Asunciones propuestas

1. ...
2. ...
3. ...
4. ...
5. ...
6. ...
7. ...
8. ...
9. ...
10. ...

Progreso: [----------] 0/10 confirmadas

Responde `confirmar` si todas te sirven, o responde con el numero de la asuncion que quieres cambiar.
```

### 3. Refine rejected assumptions

If the user responds with a number from 1 to 10, treat that assumption as rejected or unclear.

Show exactly 4 alternative assumptions related to the rejected assumption, plus a fifth option named `Otra`.

Use this format:

```markdown
La asuncion {numero} actual es:
"{texto actual}"

Elige una alternativa:

1. ...
2. ...
3. ...
4. ...
5. Otra: escribe la asuncion exacta que quieres usar.

Progreso: [{barra}] {confirmadas}/10 confirmadas
```

Rules:
- If the user chooses options 1 to 4, replace the original assumption with that option.
- If the user chooses `Otra` or writes custom text, use the custom text as the replacement assumption.
- A replaced assumption is not automatically confirmed unless the user clearly accepts it.
- After replacing an assumption, show the updated list of 10 assumptions and ask again whether to confirm or change another assumption.

### 4. Track confirmation progress

Progress bar rules:
- The bar has 10 slots.
- Use `#` for confirmed assumptions and `-` for pending assumptions.
- Example with 6 confirmed: `[######----] 6/10 confirmadas`.

Confirmation rules:
- An assumption is confirmed when the user accepts the full list or explicitly confirms that assumption.
- If the user says `confirmar`, `ok`, `aprobado`, `continua`, or equivalent after seeing the full list, mark all current assumptions as confirmed.

### 5. Show final summary before spec

Once the 10 assumptions are confirmed, show:
- Original user story.
- Final 10 assumptions.
- Relevant decisions or exclusions discovered during refinement.

Then ask:

```markdown
Las 10 asunciones estan confirmadas.

Quieres que continue y cree el `spec.md` con el template acordado?
```

Do not write the spec until the user answers yes or gives equivalent approval.

### 6. Create the spec

When the user approves creating the spec, generate the content using exactly this section structure and order:

```markdown
## Contexto
Que problema se quiere resolver y por que.

## Objetivo
Resultado esperado del cambio.

## Alcance
Que entra y que no entra.

## Requisitos funcionales
Comportamientos esperados.

## Requisitos tecnicos
Restricciones de arquitectura, performance, accesibilidad, tipos o validacion.

## Criterios de aceptacion
Condiciones verificables para considerar terminado el cambio.

## Riesgos / tradeoffs
Posibles impactos o decisiones abiertas.

## Skills sugeridas
Skills que deberian aplicarse durante la implementacion.
```

Replace placeholder descriptions with specific content derived from the user story and confirmed assumptions. Keep the headings unchanged.

If the user asks to write the file, create or update `spec.md` in the appropriate project location. If no location is obvious, ask one short question asking where to place it.

Before overwriting an existing `spec.md`, read it first and ask for confirmation unless the user explicitly requested replacement.

## References

- `references/assumption-workflow.md` for assumption generation and refinement rules.
- `references/accessibility-checklist.md` for accessibility assumptions and technical requirement prompts.
- `references/performance-guidelines.md` for performance assumptions and non-functional requirement prompts.
- `references/zod-validation-rules.md` for validation-related assumptions when schemas or typed parsing are relevant.

## Assets

- `assets/spec-template.md` for the reusable final `spec.md` template.

## Examples

- `examples/access-request.input.md` for a realistic user story input.
- `examples/access-request.assumptions.output.md` for expected assumptions from that input.
- `examples/access-request.spec.output.md` for an expected final spec shape.
- `examples/rejected-assumption.input.md` for a rejected-assumption input.
- `examples/rejected-assumption.output.md` for the replacement-option flow.
- `examples/edge-cases.md` for relevant edge cases and expected handling.
- `examples/output-contract.md` for standardized output shapes.

## Output contract

The Skill output must follow these contracts:
- Include a diagnostic when starting from a story or requirement: summarize the problem, current ambiguity, and what must be clarified through assumptions.
- Include suggested actions: usually confirming assumptions, selecting an alternative, writing a custom assumption, or approving spec creation.
- Include concrete changes: the confirmed assumptions and, after approval, the generated `spec.md` content or file update.
- Include risks/tradeoffs: unresolved decisions, scope boundaries, edge cases, or implementation impacts discovered during the workflow.
- Include validations: acceptance criteria, confirmation status, progress bar, and any checks needed before considering the spec complete.
- During assumption generation, output exactly 10 numbered assumptions and one progress bar.
- During rejection handling, output exactly 4 alternatives plus `Otra`.
- Before spec creation, output a complete summary and ask for explicit approval.
- For final specs, output or write a `spec.md` with the required headings in the required order.
- Do not skip confirmation steps.
- Do not implement application code as part of this Skill.
