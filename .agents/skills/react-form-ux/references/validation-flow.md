# Validation Flow

## Required

- Validate on submit at minimum.
- Show field-level errors close to the relevant input.
- Keep error messages specific and actionable.
- Preserve form values after validation failure.
- Prevent duplicate submissions when async submission is pending.

## Recommended

- Validate on blur for fields with clear completion boundaries, such as email or password confirmation.
- Avoid noisy validation on every keystroke for fields users are still composing.
- Use an error summary for long forms with multiple sections.
- Distinguish client-side errors from server-side errors.
- Keep validation rules consistent with any schema or server contract.

## Integration with other Skills

- Use `zod` for schema shape, parsing, `safeParse`, inferred types, and unknown input validation.
- Use this Skill for how validation feedback appears, when it appears, and how users recover from it.
- Use `vercel-composition-patterns` if validation state requires reusable providers or compound form components.
