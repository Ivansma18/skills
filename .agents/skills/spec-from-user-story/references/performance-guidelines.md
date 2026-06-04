# Performance Guidelines

Use performance guidance only when the story implies latency, scale, data volume, or responsiveness constraints.

Potential assumptions:
- The main user action should complete within an agreed response-time threshold.
- Expensive operations should provide loading feedback.
- Lists should define pagination, filtering, or lazy loading when data volume can grow.
- Backend operations should avoid duplicate writes for repeated submissions.
- UI updates should not block critical user interactions.

Use these assumptions to populate `Requisitos tecnicos`, `Criterios de aceptacion`, or `Riesgos / tradeoffs` when applicable.
