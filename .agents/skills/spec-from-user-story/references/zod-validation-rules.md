# Zod Validation Rules

Use validation guidance when the story involves forms, user input, API payloads, persisted data, or typed contracts.

Potential assumptions:
- User input must be validated at system boundaries before business logic runs.
- Required fields, formats, and ranges must be explicit in the spec.
- Invalid input must produce actionable error messages.
- API request and response shapes should be represented by schemas when the stack uses Zod.
- Parsed output types should be derived from schemas to avoid drift between validation and implementation.

If detailed Zod implementation guidance is needed, use the `zod` Skill during implementation.
