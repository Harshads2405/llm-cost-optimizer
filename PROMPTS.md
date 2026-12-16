# Prompts

## Plain-English workload intake

The intake prompt is defined in `src/app/api/intake/route.ts`. It asks the server-side LLM to return only structured workload JSON. The response is validated with Zod before it reaches the editable form.

The LLM is used only for extraction. It does not calculate costs, choose savings levers, or make pricing decisions.

For the Groq setup, use:

```text
GROQ_API_KEY=your-server-side-key
GROQ_BASE_URL=https://api.groq.com/openai/v1
GROQ_MODEL=openai/gpt-oss-20b
```

Lowercase names (`groq_api_key`, `groq_base_url`, and `groq_model`) are also accepted.

The route also accepts the generic `LLM_INTAKE_*` variables as a fallback.

If the key is missing, the request fails, or the JSON does not match the schema, the user receives an error and can continue with the manual form.
