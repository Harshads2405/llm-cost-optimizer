import { NextResponse } from "next/server";
import { z } from "zod";
import { providerOptions, qualityRequirements, taskTypes, workloadLineSchema } from "@/lib/workload/schema";

const intakeResponseSchema = z.object({ lines: z.array(workloadLineSchema.omit({ id: true })).min(1).max(20) });
const systemPrompt = `Convert a plain-English LLM workload description into JSON only. Return {"lines":[...]} where every line has name, provider (${providerOptions.join(" | ")}), model, requestsPerMonth, inputTokensPerRequest, outputTokensPerRequest, taskType (${taskTypes.join(" | ")}), qualityRequirement (${qualityRequirements.join(" | ")}), repeatedPrefixShare (0-100), and batchEligibleShare (0-100). Infer conservatively. Use 0 for unknown numeric values and never invent a precise model.`;

export async function POST(request: Request) {
  const apiKey = process.env.GROQ_API_KEY ?? process.env.groq_api_key ?? process.env.LLM_INTAKE_API_KEY;
  if (!apiKey) return NextResponse.json({ error: "AI intake is not configured. Use the manual form below." }, { status: 503 });
  const body = await request.json().catch(() => null) as { description?: string } | null;
  if (!body?.description || body.description.length > 6000) return NextResponse.json({ error: "Enter a description under 6,000 characters." }, { status: 400 });

  try {
    const response = await fetch(`${process.env.GROQ_BASE_URL ?? process.env.groq_base_url ?? process.env.LLM_INTAKE_BASE_URL ?? "https://api.groq.com/openai/v1"}/chat/completions`, {
      method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({ model: process.env.GROQ_MODEL ?? process.env.groq_model ?? process.env.LLM_INTAKE_MODEL ?? "openai/gpt-oss-20b", temperature: 0, response_format: { type: "json_object" }, messages: [{ role: "system", content: systemPrompt }, { role: "user", content: body.description }] }),
    });
    if (!response.ok) {
      const providerError = await response.text();
      let message = "The AI provider rejected the request.";
      try { message = JSON.parse(providerError).error?.message ?? message; } catch { /* Keep a safe generic message. */ }
      return NextResponse.json({ error: `${message} Check your Groq key, model, and endpoint. Manual form is still available.` }, { status: 502 });
    }
    const payload = await response.json() as { choices?: Array<{ message?: { content?: string } }> };
    const parsed = intakeResponseSchema.safeParse(JSON.parse(payload.choices?.[0]?.message?.content ?? "{}"));
    if (!parsed.success) return NextResponse.json({ error: "The AI returned invalid workload data. Continue with the manual form." }, { status: 422 });
    return NextResponse.json({ lines: parsed.data.lines.map((line, index) => ({
      ...line,
      id: `ai-workload-${index + 1}`,
      inputTokensPerRequest: line.inputTokensPerRequest || 1200,
      outputTokensPerRequest: line.outputTokensPerRequest || 350,
      inferredFields: [
        ...(line.requestsPerMonth === 0 ? ["requestsPerMonth"] : []),
        ...(line.inputTokensPerRequest === 0 ? ["inputTokensPerRequest"] : []),
        ...(line.outputTokensPerRequest === 0 ? ["outputTokensPerRequest"] : []),
        ...(line.repeatedPrefixShare === 0 ? ["repeatedPrefixShare"] : []),
        ...(line.batchEligibleShare === 0 ? ["batchEligibleShare"] : []),
      ],
    })) });
  } catch {
    return NextResponse.json({ error: "The AI intake request could not be completed. Continue with the manual form." }, { status: 502 });
  }
}
