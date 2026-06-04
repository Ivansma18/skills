# Accessibility Rules For React Forms

## Required

- Use native labels with `htmlFor` and matching field `id`, or wrap the control in a `label` when appropriate.
- Use `fieldset` and `legend` for radio groups and checkbox groups.
- Associate helper text and errors with fields using `aria-describedby`.
- Set `aria-invalid="true"` only when a field currently has an error.
- Do not remove the browser focus outline unless a visible replacement exists.
- Buttons must use the correct `type`: `submit`, `button`, or `reset`.
- Error text must not rely on color alone.

## Recommended

- Use an error summary with links for long forms after submit.
- Move focus to the error summary only after submit failures, not on every keystroke.
- Use `aria-live="polite"` for non-disruptive async status messages.
- Prefer semantic HTML before ARIA.
- Add `autoComplete` values for common fields when the data type is clear.

## Common mistakes

- Placeholder-only labels.
- Custom div-based buttons without keyboard behavior.
- Radio options without a shared group label.
- Error messages visually near a field but not programmatically connected.
- Disabled submit buttons with no explanation for why submission is unavailable.
