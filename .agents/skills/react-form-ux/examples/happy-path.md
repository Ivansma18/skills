# Happy Path Example

## Prompt

"Mejora la UX de este formulario React grande sin cambiar el stack."

## Correct approach

- Inspect the form component, CSS, package dependencies, and existing conventions.
- Keep the current React and styling setup.
- Add persistent labels, helper text, clearer sections, accessible field groups, and submit states.
- Run available validation such as `npm run build` or `npm run lint`.

## Incorrect approach

- Rebuild the form with a new form library without being asked.
- Replace the whole visual design when the task is usability.
- Add schema validation rules that are not connected to user-facing feedback.

## Expected output

- Diagnosis of form usability issues.
- Required and Recommended changes.
- File-level summary of concrete edits.
- Validation commands and manual checks.
