"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { AgentStepCard } from "@/components/agent-step-card";
import type { AgentStep, AgentToolSelection, PipelineResult } from "@/lib/types";

const defaultStory = `Nova was an ordinary kid until the night she followed a flock of neon fireflies into a forgotten warehouse. There she discovered a sentient AI laboratory that could rewind and remix reality like a video editor. The lab begged Nova to help stop a reckless inventor who planned to weaponize childhood dreams.`;

type Status = "idle" | "running" | "complete" | "error";

const initialTools: AgentToolSelection = {
  animation: "runway-gen-3",
  voice: "elevenlabs",
  sound: "stable-audio",
  assembler: "ffmpeg",
};

export default function Home() {
  const [story, setStory] = useState(defaultStory);
  const [niche, setNiche] = useState("AI-powered storytelling");
  const [audience, setAudience] = useState("Gen Z & family audiences");
  const [tools, setTools] = useState<AgentToolSelection>(initialTools);
  const [status, setStatus] = useState<Status>("idle");
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<PipelineResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (status !== "running") {
      setProgress(status === "complete" ? 100 : 0);
      return;
    }
    setProgress(8);
    const interval = setInterval(() => {
      setProgress((prev) => Math.min(prev + 7 + Math.random() * 10, 92));
    }, 420);
    return () => clearInterval(interval);
  }, [status]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("running");
    setResult(null);
    setError(null);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          story,
          niche,
          audience,
          selectedTools: tools,
        }),
      });

      if (!response.ok) {
        throw new Error("Generation failed");
      }

      const data = (await response.json()) as PipelineResult;
      setResult(data);
      setStatus("complete");
      setProgress(100);
    } catch (err) {
      console.error(err);
      setStatus("error");
      setError("Something went wrong while generating the workflow. Try again.");
    }
  };

  const agentSteps = useMemo<AgentStep[]>(() => result?.steps ?? [], [result]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-slate-950 to-black text-zinc-100">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 pb-24 pt-16">
        <header className="space-y-4">
          <p className="text-xs uppercase tracking-[0.5em] text-emerald-400/80">
            1-Click AI YouTube Video Workflow
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Text → Viral 15-Minute Animated Video → Monetized Upload
          </h1>
          <p className="max-w-3xl text-lg text-zinc-300">
            Drop your story concept, hit run, and automatically orchestrate eight specialized agents that deliver a
            ready-to-upload cinematic episode—complete with strategy, script, animation directives, voices, sound, edit,
            and YouTube growth pack.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur md:grid-cols-[2fr,1fr]"
        >
          <div className="space-y-6">
            <div>
              <label htmlFor="story" className="flex items-center justify-between text-sm font-medium text-zinc-200">
                Story Input <span className="text-xs text-zinc-400">Feeds the full agent stack</span>
              </label>
              <textarea
                id="story"
                required
                value={story}
                onChange={(event) => setStory(event.target.value)}
                rows={8}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/40 p-4 font-mono text-sm leading-relaxed text-zinc-100 shadow-inner placeholder:text-zinc-500 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/60"
                placeholder="Paste the concept or raw text you want to transform into a video..."
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="niche" className="text-sm font-medium text-zinc-200">
                  Niche
                </label>
                <input
                  id="niche"
                  value={niche}
                  onChange={(event) => setNiche(event.target.value)}
                  placeholder="e.g. Animated sci-fi explainers"
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/60"
                />
              </div>
              <div>
                <label htmlFor="audience" className="text-sm font-medium text-zinc-200">
                  Target Audience
                </label>
                <input
                  id="audience"
                  value={audience}
                  onChange={(event) => setAudience(event.target.value)}
                  placeholder="e.g. Kids who binge Marvel + Roblox"
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/60"
                />
              </div>
            </div>
          </div>

          <div className="space-y-6 rounded-3xl border border-white/10 bg-black/30 p-6 shadow-lg">
            <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300/90">
              Toolchain Overrides
            </h2>
            <p className="text-sm text-zinc-400">
              Choose the automation stack per agent. Defaults are pre-optimized for cinematic viral episodes.
            </p>
            <fieldset className="space-y-4">
              <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">Animation</label>
              <select
                value={tools.animation}
                onChange={(event) =>
                  setTools((prev) => ({ ...prev, animation: event.target.value as AgentToolSelection["animation"] }))
                }
                className="w-full rounded-2xl border border-white/10 bg-black/60 px-4 py-3 text-sm text-zinc-100 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/60"
              >
                <option value="runway-gen-3">Runway Gen-3 Alpha</option>
                <option value="pika-labs">Pika Labs Sequencer</option>
                <option value="luma-dream-machine">Luma Dream Machine</option>
              </select>
            </fieldset>
            <fieldset className="space-y-4">
              <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">Voice</label>
              <select
                value={tools.voice}
                onChange={(event) =>
                  setTools((prev) => ({ ...prev, voice: event.target.value as AgentToolSelection["voice"] }))
                }
                className="w-full rounded-2xl border border-white/10 bg-black/60 px-4 py-3 text-sm text-zinc-100 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/60"
              >
                <option value="elevenlabs">ElevenLabs Multi-Voice</option>
                <option value="playht">PlayHT Studio</option>
              </select>
            </fieldset>
            <fieldset className="space-y-4">
              <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">Sound</label>
              <select
                value={tools.sound}
                onChange={(event) =>
                  setTools((prev) => ({ ...prev, sound: event.target.value as AgentToolSelection["sound"] }))
                }
                className="w-full rounded-2xl border border-white/10 bg-black/60 px-4 py-3 text-sm text-zinc-100 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/60"
              >
                <option value="stable-audio">Stable Audio 2.0</option>
                <option value="soundraw">Soundraw Sequencer</option>
                <option value="pixabay-audio">Pixabay Audio API</option>
              </select>
            </fieldset>
            <fieldset className="space-y-4">
              <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">Assembler</label>
              <select
                value={tools.assembler}
                onChange={(event) =>
                  setTools((prev) => ({ ...prev, assembler: event.target.value as AgentToolSelection["assembler"] }))
                }
                className="w-full rounded-2xl border border-white/10 bg-black/60 px-4 py-3 text-sm text-zinc-100 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/60"
              >
                <option value="ffmpeg">FFmpeg Automation</option>
                <option value="runway">Runway Editor</option>
                <option value="descript">Descript Timeline</option>
              </select>
            </fieldset>
            <button
              type="submit"
              disabled={status === "running"}
              className="group flex w-full items-center justify-center gap-3 rounded-2xl bg-emerald-400/90 px-6 py-4 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-950 transition hover:bg-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-400/60 disabled:cursor-not-allowed disabled:bg-emerald-500/40"
            >
              {status === "running" ? (
                <>
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-900" />
                  Processing
                </>
              ) : (
                <>
                  <span className="text-lg leading-none">▶</span>
                  Run Workflow
                </>
              )}
            </button>
            <div className="h-2 w-full rounded-full bg-white/10">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-emerald-400 via-sky-400 to-cyan-400 transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
            {error && <p className="text-sm text-red-400">{error}</p>}
          </div>
        </form>

        {status === "running" && (
          <section className="rounded-3xl border border-white/10 bg-white/5 p-8 text-sm text-zinc-300 backdrop-blur">
            <p className="font-medium uppercase tracking-[0.3em] text-sky-300/80">Agents Spinning Up…</p>
            <p className="mt-2 text-lg font-medium text-white">
              Linking controller brain, prepping prompts, and reserving GPU render slots.
            </p>
            <p className="mt-4 text-zinc-400">
              The system sequencer is aligning Auto-GPT style agents. This takes around six minutes on the default
              configuration.
            </p>
          </section>
        )}

        {status === "complete" && result && (
          <section className="space-y-10">
            <div className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur sm:grid-cols-3">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-emerald-400/80">Pipeline Runtime</p>
                <p className="mt-2 text-3xl font-semibold text-white">~6 minutes</p>
                <p className="mt-2 text-sm text-zinc-400">
                  Estimated wall-clock time for full render assuming GPU-backed automation.
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-emerald-400/80">Deliverables</p>
                <ul className="mt-2 space-y-2 text-sm text-zinc-200">
                  {result.deliverables.map((item) => (
                    <li key={item.filename}>
                      <span className="font-medium text-white">{item.label}</span> — {item.filename}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-emerald-400/80">Controller Notes</p>
                <ul className="mt-2 space-y-2 text-sm text-zinc-200">
                  {result.finalNotes.map((note) => (
                    <li key={note} className="leading-relaxed">
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.4em] text-sky-300/80">Execution Timeline</p>
              <div className="grid gap-4 md:grid-cols-3">
                {result.timeline.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/10 bg-black/30 p-4 text-sm text-zinc-200"
                  >
                    <p className="text-xs uppercase tracking-[0.3em] text-emerald-300/70">{item.offset}</p>
                    <p className="mt-2 font-semibold text-white">{item.label}</p>
                    <p className="mt-2 text-zinc-400">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {agentSteps.map((step) => (
                <AgentStepCard key={step.id} step={step} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
