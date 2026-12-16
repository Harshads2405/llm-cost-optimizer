import { WorkloadForm } from "@/components/WorkloadForm";

export default function Home() {
  return <main className="min-h-screen bg-slate-50 px-5 py-12 text-slate-950 sm:px-8 sm:py-16"><section className="mx-auto max-w-5xl"><div className="mb-10 max-w-3xl"><p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-teal-700">Meterline · LLM Cost Optimizer</p><h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Tell us how your AI workload runs.</h1><p className="mt-4 text-lg leading-8 text-slate-600">Start with the models and traffic you use today. We&apos;ll turn this into a clear cost and savings report.</p></div><WorkloadForm /></section></main>;
}
