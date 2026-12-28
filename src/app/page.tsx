export default function Home() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-12">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,#dbeafe,transparent_38%),radial-gradient(circle_at_bottom_right,#fef3c7,transparent_38%)]" />

      <section className="w-full max-w-4xl rounded-3xl border border-white/70 bg-white/80 p-6 shadow-2xl shadow-slate-200/60 backdrop-blur sm:p-10">
        <div className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="grid size-11 place-items-center rounded-2xl bg-slate-950 text-xl text-white">
              V
            </div>
            <div>
              <p className="font-semibold text-slate-950">Vehicle Demo</p>
              <p className="text-sm text-slate-500">Next.js + TypeScript</p>
            </div>
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
            Ready
          </span>
        </div>

        <div className="grid gap-8 md:grid-cols-[1fr_240px] md:items-center">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              Your vehicle
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
              Toyota Corolla
            </h1>
            <p className="mt-4 max-w-md text-lg leading-8 text-slate-600">
              A simple TypeScript interface and Car class demonstration.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                className="rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-600"
              >
                Start engine
              </button>
              <span className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700">
                2024
              </span>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-950 p-6 text-white">
            <p className="text-sm text-slate-400">Console message</p>
            <p className="mt-3 font-mono text-sm leading-6 text-emerald-300">
              {"\"Car engine started\""}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
