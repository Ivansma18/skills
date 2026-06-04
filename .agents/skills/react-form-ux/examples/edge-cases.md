# Edge Cases Example

## Prompt

"Valida este formulario."

## Ambiguity

This can mean schema validation, UX validation feedback, accessibility validation, or runtime tests.

## Correct approach

- Ask one short clarification question if the implementation path depends on the answer.
- If code context makes the intent obvious, proceed with the narrow form UX interpretation and document assumptions.

## Incorrect approach

- Assume Zod schema work when the user is asking about form UX.
- Assume visual redesign when the user is asking about validation behavior.

## Expected output

- Clarified scope or stated assumption.
- Validation feedback flow, error association, submit behavior, and recovery path.

## Prompt

"Haz el formulario mas bonito."

## Correct approach

- Treat as ambiguous.
- Use `frontend-design` if the user wants a broad aesthetic redesign.
- Use this Skill only if the user means usability, readability, and completion rate.
