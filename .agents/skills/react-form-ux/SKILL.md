---
name: react-form-ux
description: React form UX for large or complex forms. Use when improving form structure, field clarity, accessibility, error states, submit flows, or mobile usability in React applications.
---

# React Form UX

## Ownership

| Field | Value |
| --- | --- |
| Technical owner | frontend |
| Recommended reviewer | ux / frontend |
| Responsible domain | form-ux |

## Scope

Use this Skill to improve the user experience of forms implemented in React. Focus on form structure, field clarity, semantic HTML, accessibility, validation feedback, submit states, progressive disclosure, and responsive behavior.

This Skill is intentionally narrow. It does not replace visual design direction, React component architecture guidance, or schema validation rules.

## Trigger phrases

Use this Skill when the user asks to:

- Improve a large or confusing React form.
- Add accessible labels, fieldsets, helper text, required states, or error messages.
- Refine form submission UX, loading states, disabled states, or validation feedback.
- Make a React form easier to use on mobile and keyboard navigation.
- Review a form for UX, accessibility, and completion risks.

Common valid prompts:

- "Mejora la UX de este formulario React grande."
- "Agrega estados de error y ayudas accesibles al formulario."
- "Revisa este checkout form para mobile y teclado."
- "Convierte este formulario largo en secciones mas claras."

Ambiguous prompts:

- "Hazlo mas bonito." Clarify whether the goal is visual design or form usability.
- "Valida este formulario." Clarify whether the task is UX feedback flow or schema/data validation.
- "Refactoriza este componente." Clarify whether the task is form UX or component architecture.

Do not use this Skill when:

- The task is a full visual redesign unrelated to form usability.
- The task is primarily schema design, parsing, or data contract validation.
- The task is primarily compound component architecture or reusable API design.
- The task is a generic accessibility audit outside form interactions.

Use instead:

- `frontend-design` when the user wants a broad visual redesign, landing page, dashboard, or distinctive aesthetic direction.
- `zod` when the user asks for schemas, `safeParse`, parsing unknown data, or TypeScript types inferred from validation.
- `vercel-composition-patterns` when the user asks for compound components, context-driven APIs, or reducing boolean prop proliferation.

## Expected inputs

The Skill can operate with partial information, but should try to identify:

- Objective: what form problem must be solved.
- Technical context: React version, form libraries, validation approach, styling approach, and target files.
- Constraints: design system, existing component patterns, accessibility requirements, deadlines, and no-new-dependency rules.
- Definition of done: expected behavior, browser/device targets, tests, build, lint, or manual verification steps.

If any input is missing and materially changes the implementation, ask one short clarification question. Otherwise, inspect the codebase and proceed with reasonable assumptions.

## Procedure

1. Inspect the form implementation, CSS, existing components, validation flow, and package dependencies.
2. Diagnose form risks: unclear grouping, missing labels, weak helper text, inaccessible errors, keyboard traps, poor mobile layout, ambiguous submit behavior, and hidden required fields.
3. Separate issues into Required and Recommended changes.
4. Implement the smallest correct changes that improve usability without replacing unrelated design or architecture.
5. Keep native form semantics where possible: `label`, `fieldset`, `legend`, `button`, `input`, `select`, `textarea`, `aria-describedby`, and `aria-invalid`.
6. Prefer visible, contextual feedback over global-only error summaries. Use both when the form is long.
7. Preserve existing visual language unless the user explicitly asks for redesign.
8. Validate with available project checks and manual verification notes.

## Required

- Every interactive field must have an accessible name.
- Related radios and checkboxes must use `fieldset` and `legend`.
- Error messages must be programmatically associated with their fields.
- Invalid fields must expose state with `aria-invalid` when errors are present.
- Submit buttons must communicate pending, disabled, and success/error states when those states exist.
- Keyboard navigation must remain predictable and visible.
- Mobile layout must keep fields readable without horizontal scrolling.

## Recommended

- Group long forms into clear sections with descriptive headings.
- Add helper text for unfamiliar, high-risk, or format-sensitive fields.
- Put validation feedback close to the field that caused it.
- Use an error summary for long forms after submit.
- Prefer native constraints when they improve UX without replacing explicit validation.
- Avoid over-validating while users are still typing unless the feedback is low-noise.

## References

Read these files for detailed guidance instead of expanding this `SKILL.md`:

- `references/form-ux-checklist.md`
- `references/accessibility-rules.md`
- `references/validation-flow.md`

## Examples

Representative examples live in:

- `examples/happy-path.md`
- `examples/edge-cases.md`
- `examples/expected-output.md`

## Output contract

When applying or reporting this Skill, return a verifiable result with:

- Diagnosis: the main form UX/accessibility problems found.
- Suggested actions: prioritized Required and Recommended actions.
- Concrete changes: files changed and behavior changed.
- Risks/tradeoffs: what was intentionally not changed and why.
- Validations: commands run, checks passed/failed, and manual verification steps.

For contribution review, include:

- Reviewer: `ux / frontend`.
- Changelog summary: concise description of changed guidance or behavior.
- Justification: why the Skill or change is needed.
