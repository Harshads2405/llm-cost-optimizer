import { z } from "zod";

export const providerOptions = ["OpenAI", "Anthropic", "Google Gemini", "Mistral", "DeepSeek", "Groq"] as const;
export const taskTypes = ["Chat", "Classification / extraction", "Summarisation", "Code generation", "RAG / Q&A", "Agentic / multi-step"] as const;
export const qualityRequirements = ["Must stay frontier", "Good enough is fine", "Cheapest that works"] as const;

export const workloadLineSchema = z.object({
  id: z.string(), name: z.string().min(1), provider: z.enum(providerOptions), model: z.string().min(1),
  requestsPerMonth: z.number().int().min(0), inputTokensPerRequest: z.number().int().min(0), outputTokensPerRequest: z.number().int().min(0),
  taskType: z.enum(taskTypes), qualityRequirement: z.enum(qualityRequirements), repeatedPrefixShare: z.number().min(0).max(100), batchEligibleShare: z.number().min(0).max(100), inferredFields: z.array(z.string()).optional(),
});

export type WorkloadLine = z.infer<typeof workloadLineSchema>;
export const defaultWorkloadLine = (): WorkloadLine => ({ id: "primary-workload", name: "Primary workload", provider: "OpenAI", model: "GPT-4o", requestsPerMonth: 40000, inputTokensPerRequest: 1200, outputTokensPerRequest: 350, taskType: "Chat", qualityRequirement: "Good enough is fine", repeatedPrefixShare: 0, batchEligibleShare: 0 });
