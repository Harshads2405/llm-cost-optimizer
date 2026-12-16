"use client";

import { useState } from "react";
import { defaultWorkloadLine, providerOptions, qualityRequirements, taskTypes, type WorkloadLine } from "@/lib/workload/schema";

export function WorkloadForm() {
  const [lines, setLines] = useState<WorkloadLine[]>([defaultWorkloadLine()]);
  const update = (id: string, field: keyof WorkloadLine, value: string) => setLines((items) => items.map((line) => line.id === id ? { ...line, [field]: ["requestsPerMonth", "inputTokensPerRequest", "outputTokensPerRequest", "repeatedPrefixShare", "batchEligibleShare"].includes(field) ? Number(value) : value } as WorkloadLine : line));
  const add = () => setLines((items) => [...items, { ...defaultWorkloadLine(), id: crypto.randomUUID(), name: `Workload ${items.length + 1}` }]);
  const remove = (id: string) => setLines((items) => items.filter((line) => line.id !== id));

  return <div className="space-y-6">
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
    <div className="flex flex-col justify-between gap-3 sm:flex-row"><button type="button" onClick={add} className="rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 hover:border-teal-600">+ Add another workload</button><button type="button" className="rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800">Review workload</button></div>
  </div>;
}

function NumberInput({ label, field, line, update }: { label: string; field: "requestsPerMonth" | "inputTokensPerRequest" | "outputTokensPerRequest" | "repeatedPrefixShare" | "batchEligibleShare"; line: WorkloadLine; update: (id: string, field: keyof WorkloadLine, value: string) => void }) {
  return <label><span className="label">{label}</span><input className="input" type="number" min="0" max={field.includes("Share") ? 100 : undefined} value={line[field]} onChange={(e) => update(line.id, field, e.target.value)} /></label>;
}
