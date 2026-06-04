# Form UX Checklist

## Required

- Fields are grouped by user intent, not by implementation detail.
- Each section has a clear heading that explains what information is needed.
- Required fields are clearly indicated before submit.
- Field labels are persistent and do not rely only on placeholders.
- Helper text explains format-sensitive inputs such as phone, document ID, date, password, or postal code.
- Primary and secondary actions are visually and semantically distinct.
- Submit behavior prevents duplicate submissions when a pending state exists.
- Long forms provide a path back to invalid fields after submit.

## Recommended

- Keep each section short enough to scan quickly.
- Put destructive or secondary actions away from the primary submit path.
- Use progressive disclosure for optional or advanced fields when appropriate.
- Prefer examples in helper text over vague instructions.
- Preserve entered data after validation errors.
- Use autocomplete attributes for common personal, address, and contact fields when applicable.

## Review questions

- Can a user understand why each field exists?
- Can a user complete the form without reading placeholders?
- Can a user recover from errors without guessing?
- Can a keyboard-only user reach, understand, and submit every control?
- Does the mobile layout preserve the same task flow as desktop?
