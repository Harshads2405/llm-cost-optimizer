# Architecture

## Stack

- Next.js
- TypeScript
- Tailwind CSS
- Supabase Postgres
- Resend
- Vercel
- Zod
- Vitest and Playwright

## Main flow

1. User enters a workload manually or describes it in plain English.
2. Server-side LLM converts plain English into structured JSON.
3. Zod validates the structured workload.
4. User reviews and edits the workload.
5. Deterministic code calculates costs and savings.
6. User saves the report with an email.
7. The report receives a public URL.
8. Resend emails the report URL to the user.

## Important rule

The LLM is used only for intake parsing. Pricing, calculations, recommendations, and savings logic are deterministic code.
