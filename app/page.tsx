"use client";

import { useState } from "react";

const modes = [
  "Concept Mode",
  "Accounting Mode",
  "CFA Mode",
  "Interview Mode",
];

export default function HomePage() {
  const [activeMode, setActiveMode] = useState(modes[0]);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="relative isolate flex min-h-screen items-center justify-center overflow-hidden px-6 py-16">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
        </div>

        <div className="mx-auto w-full max-w-4xl text-center">
          <p className="mb-5 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-medium tracking-[0.2em] text-cyan-300 uppercase">
            AI Learning Assistant
          </p>

          <h1 className="mx-auto max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
            Master Any Topic with Intelligent, Context-Aware Guidance
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base text-slate-300 sm:text-lg">
            Switch between focused study modes, ask better questions, and get
            clear answers tailored to your learning goals.
          </p>

          <form
            className="mx-auto mt-10 flex w-full max-w-2xl items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 shadow-2xl shadow-black/20 backdrop-blur"
            onSubmit={(event) => event.preventDefault()}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-5 w-5 shrink-0 text-slate-400"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              type="text"
              aria-label="Ask a question"
              placeholder={`Ask in ${activeMode}...`}
              className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-400 focus:outline-none sm:text-base"
            />
            <button
              type="submit"
              className="rounded-xl bg-cyan-500 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-cyan-400"
            >
              Search
            </button>
          </form>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {modes.map((mode) => {
              const isActive = activeMode === mode;

              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setActiveMode(mode)}
                  className={`rounded-xl border px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? "border-cyan-300/60 bg-cyan-400/20 text-cyan-200"
                      : "border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:bg-white/10"
                  }`}
                >
                  {mode}
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
