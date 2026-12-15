export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-20 text-white">
      <section className="mx-auto max-w-4xl">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-teal-400">
          Meterline
        </p>

        <h1 className="max-w-3xl text-5xl font-bold tracking-tight">
          Find out what your LLM workload should actually cost.
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-slate-300">
          LLM Cost Optimizer helps teams understand their current AI spend and
          discover practical savings through better models, caching, batching,
          and routing.
        </p>

        <button className="mt-8 rounded-lg bg-teal-400 px-6 py-3 font-semibold text-slate-950">
          Analyze my workload
        </button>
      </section>
    </main>
  );
}