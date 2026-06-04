# Expected Output Example

## Output shape

```markdown
## Diagnosis

- The form uses placeholders as examples but lacks helper text for format-sensitive fields.
- Radio and checkbox groups are present, but group-level intent should remain explicit with `fieldset` and `legend`.
- Submit feedback does not communicate pending or error states.

## Actions Suggested

- Required: associate every error with its field using `aria-describedby`.
- Required: expose invalid state with `aria-invalid` only when an error exists.
- Recommended: add helper text for phone, document, password, and address fields.

## Concrete Changes

- Updated `src/App.tsx` to add field descriptions and submit status messaging.
- Updated `src/App.css` to support error/helper text and mobile spacing.

## Risks/Tradeoffs

- Did not add a form library because the current form can be improved with native semantics.
- Did not introduce Zod because schema validation was not requested.

## Validations

- Ran `npm run build`.
- Manually verify keyboard tab order, mobile width, and error recovery after submit.
```
