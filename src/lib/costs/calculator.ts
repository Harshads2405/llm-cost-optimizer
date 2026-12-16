import type { WorkloadLine } from "@/lib/workload/schema";

type ModelPrice = { inputPerMillion: number; outputPerMillion: number; sourceUrl: string };

const modelPrices: Record<string, ModelPrice> = {
  "GPT-4o": { inputPerMillion: 2.5, outputPerMillion: 10, sourceUrl: "https://platform.openai.com/pricing" },
  "GPT-4o-mini": { inputPerMillion: 0.15, outputPerMillion: 0.6, sourceUrl: "https://platform.openai.com/pricing" },
  "Claude 3.5 Sonnet": { inputPerMillion: 3, outputPerMillion: 15, sourceUrl: "https://www.anthropic.com/pricing#api" },
  "Claude 3 Haiku": { inputPerMillion: 0.25, outputPerMillion: 1.25, sourceUrl: "https://www.anthropic.com/pricing#api" },
  "Gemini 1.5 Pro": { inputPerMillion: 1.25, outputPerMillion: 5, sourceUrl: "https://ai.google.dev/gemini-api/docs/pricing" },
  "Gemini 1.5 Flash": { inputPerMillion: 0.075, outputPerMillion: 0.3, sourceUrl: "https://ai.google.dev/gemini-api/docs/pricing" },
  "DeepSeek-V4.1-Flash": { inputPerMillion: 0.15, outputPerMillion: 0.6, sourceUrl: "https://api-docs.deepseek.com/quick_start/pricing/" },
  "Mistral Large 4": { inputPerMillion: 0.7, outputPerMillion: 2.1, sourceUrl: "https://docs.mistral.ai/inference/pricing" },
  "Llama 3.3 70B": { inputPerMillion: 0.59, outputPerMillion: 0.79, sourceUrl: "https://groq.com/pricing" },
  "GPT-OSS 20B": { inputPerMillion: 0.17, outputPerMillion: 0.36, sourceUrl: "https://console.groq.com/docs/models" },
  "openai/gpt-oss-20b": { inputPerMillion: 0.17, outputPerMillion: 0.36, sourceUrl: "https://console.groq.com/docs/models" },
};

const fallbackPrice: ModelPrice = { inputPerMillion: 0, outputPerMillion: 0, sourceUrl: "" };

export type CostLine = WorkloadLine & { monthlyCost: number; priceSource: "catalogue" | "missing"; sourceUrl: string };

export function calculateLineCost(line: WorkloadLine): CostLine {
  const price = modelPrices[line.model] ?? fallbackPrice;
  const inputTokens = line.requestsPerMonth * line.inputTokensPerRequest;
  const outputTokens = line.requestsPerMonth * line.outputTokensPerRequest;
  const monthlyCost = inputTokens / 1_000_000 * price.inputPerMillion + outputTokens / 1_000_000 * price.outputPerMillion;

  return { ...line, monthlyCost, priceSource: modelPrices[line.model] ? "catalogue" : "missing", sourceUrl: price.sourceUrl };
}

export function calculateWorkload(lines: WorkloadLine[]) {
  const breakdown = lines.map(calculateLineCost);
  const monthlyCost = breakdown.reduce((sum, line) => sum + line.monthlyCost, 0);
  return { breakdown, monthlyCost, annualCost: monthlyCost * 12 };
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(value);
}
