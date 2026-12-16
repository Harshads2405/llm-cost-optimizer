"use client";

import { useState } from "react";
import { defaultWorkloadLine, providerOptions, qualityRequirements, taskTypes, workloadLineSchema, type WorkloadLine } from "@/lib/workload/schema";

export function WorkloadForm({ onReview }: { onReview: (lines: WorkloadLine[]) => void }) {
  const [lines, setLines] = useState<WorkloadLine[]>([defaultWorkloadLine()]);
  const [error, setError] = useState<string | null>(null);
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  async function parseDescription() {
    setLoading(true); setError(null);
    try {
      const response = await fetch("/api/intake", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ description }) });
      const data = await response.json() as { lines?: WorkloadLine[]; error?: string };
      if (!response.ok || !data.lines) throw new Error(data.error ?? "AI intake failed.");
      setLines(data.lines); setError("AI extracted these fields. Review and edit them before calculating.");
    } catch (caught) { setError(caught instanceof Error ? caught.message : "AI intake failed. Manual form is still available."); }
    finally { setLoading(false); }
  }
  const update = (id: string, field: keyof WorkloadLine, value: string) => setLines((items) => items.map((line) => line.id === id ? { ...line, [field]: ["requestsPerMonth", "inputTokensPerRequest", "outputTokensPerRequest", "repeatedPrefixShare", "batchEligibleShare"].includes(field) ? Number(value) : value } as WorkloadLine : line));
  const add = () => setLines((items) => [...items, { ...defaultWorkloadLine(), id: crypto.randomUUID(), name: `Workload ${items.length + 1}` }]);
  const remove = (id: string) => setLines((items) => items.filter((line) => line.id !== id));

  return <div className="space-y-6">
    <div className="rounded-2xl border border-teal-200 bg-teal-50 p-6"><p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-800">Faster start</p><h2 className="mt-2 text-2xl font-bold">Describe your workload in plain English</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-teal-900/75">For example: “We run a support bot on GPT-4o, about 40k chats a month, with 1,200 input tokens and 350 output tokens per request.”</p><textarea className="input mt-4 min-h-28" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Tell us what your AI workload does..." /><button type="button" disabled={loading || !description.trim()} onClick={parseDescription} className="mt-3 rounded-xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40">{loading ? "Extracting..." : "Extract fields with AI"}</button></div>
    {lines.map((line, index) => <fieldset key={line.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Workload {index + 1}</p><h2 className="mt-1 text-xl font-semibold">Describe one line of usage</h2></div>{lines.length > 1 && <button type="button" onClick={() => remove(line.id)} className="text-sm text-slate-500 hover:text-red-600">Remove</button>}</div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="md:col-span-2"><span className="label">Workload name</span><input className="input" value={line.name} onChange={(e) => update(line.id, "name", e.target.value)} /></label>
        <label><span className="label">Current provider</span><select className="input" value={line.provider} onChange={(e) => update(line.id, "provider", e.target.value)}>{providerOptions.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label><span className="label">Current model</span><input className="input" value={line.model} onChange={(e) => update(line.id, "model", e.target.value)} /></label>
        <NumberInput label="Requests per month" field="requestsPerMonth" line={line} update={update} />
        <NumberInput label="Input tokens / request" field="inputTokensPerRequest" line={line} update={update} />
        <NumberInput label="Output tokens / request" field="outputTokensPerRequest" line={line} update={update} />
        <label><span className="label">Task type</span><select className="input" value={line.taskType} onChange={(e) => update(line.id, "taskType", e.target.value)}>{taskTypes.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label><span className="label">Quality requirement</span><select className="input" value={line.qualityRequirement} onChange={(e) => update(line.id, "qualityRequirement", e.target.value)}>{qualityRequirements.map((item) => <option key={item}>{item}</option>)}</select></label>
        <NumberInput label="Repeated prefix (%)" field="repeatedPrefixShare" line={line} update={update} />
        <NumberInput label="Batch eligible (%)" field="batchEligibleShare" line={line} update={update} />
      </div>
    </fieldset>)}
    {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
    <div className="flex flex-col justify-between gap-3 sm:flex-row"><button type="button" onClick={add} className="rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 hover:border-teal-600">+ Add another workload</button><button type="button" onClick={() => { const parsed = lines.map((line) => workloadLineSchema.safeParse(line)); if (parsed.some((item) => !item.success)) { setError("Please complete each workload and use valid non-negative values."); return; } setError(null); onReview(parsed.map((item) => item.data)); }} className="rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800">Review workload</button></div>
  </div>;
}

function NumberInput({ label, field, line, update }: { label: string; field: "requestsPerMonth" | "inputTokensPerRequest" | "outputTokensPerRequest" | "repeatedPrefixShare" | "batchEligibleShare"; line: WorkloadLine; update: (id: string, field: keyof WorkloadLine, value: string) => void }) {
  const inferred = line.inferredFields?.includes(field);
  return <label><span className="label">{label} {inferred && <em className="ml-1 text-xs font-normal text-teal-700">AI estimate</em>}</span><input className="input" type="number" min="0" max={field.includes("Share") ? 100 : undefined} value={line[field]} onChange={(e) => update(line.id, field, e.target.value)} /></label>;
}
