# Edge Cases Example

Relevant edge cases:
- The user story is too vague: ask one clarification question before generating assumptions.
- The user rejects an assumption by number: show 4 alternatives plus `Otra`.
- The user writes a custom assumption: replace the original assumption with the custom text.
- The user asks to create `spec.md` before assumptions are confirmed: continue the confirmation workflow first.
- A `spec.md` already exists: read it and ask before overwriting unless replacement was explicitly requested.
- The user asks to implement the feature: do not implement code as part of this Skill; offer to proceed after the spec is approved.

Expected handling for a vague story:

```markdown
Antes de generar las 10 asunciones, necesito una aclaracion: cual es el actor principal de esta historia de usuario?
```
