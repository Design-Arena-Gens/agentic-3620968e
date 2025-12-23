import { useState } from "react";
import type { AgentStep } from "@/lib/types";

interface Props {
  step: AgentStep;
}

function formatDuration(ms: number) {
  if (ms >= 60_000) {
    const minutes = ms / 60_000;
    return `${minutes.toFixed(1)} min`;
  }
  return `${Math.round(ms / 1000)} s`;
}

export function AgentStepCard({ step }: Props) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="rounded-2xl border border-zinc-200 bg-white/80 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900/80">
      <header className="flex items-start justify-between gap-6 p-5">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">{step.id.replace(/-/g, " ")}</p>
          <h3 className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-50">{step.label}</h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{step.summary}</p>
        </div>
        <div className="rounded-full border border-zinc-200 px-3 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-700 dark:text-zinc-300">
          {formatDuration(step.durationMs)}
        </div>
      </header>
      <footer className="border-t border-zinc-100 bg-zinc-50/70 px-5 py-4 text-sm dark:border-zinc-800 dark:bg-zinc-900/60">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="flex w-full items-center justify-between text-left font-medium text-zinc-700 transition hover:text-zinc-900 dark:text-zinc-200 dark:hover:text-white"
        >
          <span>{expanded ? "Hide detailed breakdown" : "View detailed breakdown"}</span>
          <span aria-hidden className="text-lg">{expanded ? "−" : "+"}</span>
        </button>
        {expanded && (
          <pre className="mt-4 max-h-96 overflow-auto rounded-xl bg-white/90 p-4 text-xs leading-relaxed text-zinc-700 shadow-inner dark:bg-black/60 dark:text-zinc-200">
            {JSON.stringify(step.details, null, 2)}
          </pre>
        )}
      </footer>
    </section>
  );
}
