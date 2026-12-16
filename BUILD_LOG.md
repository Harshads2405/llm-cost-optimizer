# Day 1 - 2026-12-15


**Shipped today:** Project initialized with Next.js, TypeScript, Tailwind CSS, linting, testing dependencies, and required documentation files.

**Learned:** The project requires deterministic cost calculations, server-side LLM calls, pricing sources, deployment, tests, and product documentation.

**Stuck:** None.

**Tomorrow:** Build the manual workload input form and define the workload data schema.

## Day 2 — 2026-12-16


**Shipped today:** Added the typed workload schema and editable multi-line manual workload form. Users can enter provider, model, traffic, token counts, task type, quality requirement, caching share, and batch-eligible share.

**Learned:** Next.js production prerendering evaluates initial client component state, so browser-only randomness must stay inside event handlers. The build also needs to avoid network-only font imports.

**Stuck:** None.

**Tomorrow:** Add the plain-English intake route, structured output validation, and a clear manual-form fallback.

### Day 2 continuation

**Shipped today:** Added the plain-English intake UI, server-side OpenAI-compatible intake endpoint, structured JSON response validation with Zod, editable AI-extracted fields, and manual fallback behavior. Replaced fabricated fallback pricing with a dated provider pricing catalogue and source documentation.

**AI boundary:** The LLM only extracts workload fields. Cost calculations remain deterministic code.

**Day 2 status:** Complete. Manual submission now uses the same Zod schema, and AI-estimated fields are visibly marked for review.
