"use client";

import { useEffect, useState } from "react";
import type { DemoScenario, TraceStep } from "@/content/site";

const STEP_MS = 850;

const stepTone: Record<TraceStep["kind"], { dot: string; text: string }> = {
  guard: { dot: "border-dashed border-line-strong", text: "text-ink" },
  llm: { dot: "border-signal bg-signal/20", text: "text-ink" },
  tool: { dot: "border-line-strong bg-surface-2", text: "text-signal-ink" },
  store: { dot: "border-ok/60 bg-ok/10", text: "text-ink" },
  warn: { dot: "border-warn bg-warn/20", text: "text-warn" },
  ok: { dot: "border-ok bg-ok/30", text: "text-ok" },
};

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Scripted, client-only simulation of the WhatsApp agent's decision path. */
export function AgentDemo({ scenarios }: { scenarios: DemoScenario[] }) {
  const [active, setActive] = useState(0);
  // Trace steps revealed; steps.length + 1 = reply shown. Starts completed so a
  // visitor who only scrolls past still sees a full run.
  const [shown, setShown] = useState(scenarios[0].steps.length + 1);
  const [playing, setPlaying] = useState(false);

  const scenario = scenarios[active];
  const total = scenario.steps.length + 1;
  const done = shown >= total;
  const running = playing && !done;

  // Autoplay: reveal one step per tick. setState runs in a timer callback, not in the effect body.
  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setShown((s) => Math.min(s + 1, total)), STEP_MS);
    return () => window.clearTimeout(id);
  }, [running, shown, total]);

  function run(index: number) {
    setActive(index);
    if (prefersReducedMotion()) {
      setPlaying(false);
      setShown(scenarios[index].steps.length + 1);
    } else {
      setShown(0);
      setPlaying(true);
    }
  }

  function step() {
    setPlaying(false);
    setShown((s) => Math.min(s + 1, total));
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      {/* Scenario picker + phone */}
      <div className="flex flex-col gap-4">
        <div role="group" aria-label="Choose a message to send" className="flex flex-wrap gap-2">
          {scenarios.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={i === active}
              onClick={() => run(i)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                i === active ? "border-signal bg-signal/10 text-ink" : "border-line text-muted hover:border-line-strong hover:text-ink"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="overflow-hidden rounded-[1.75rem] border border-line-strong bg-surface shadow-2xl shadow-black/20">
          <div className="flex items-center gap-3 border-b border-line bg-surface-2 px-4 py-3">
            <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-signal/20 font-mono text-xs text-signal-ink">AI</span>
            <div>
              <p className="text-sm font-medium text-ink">Platform Agent</p>
              <p className="text-xs text-faint">{running ? "typing…" : "online"}</p>
            </div>
          </div>
          <div className="flex min-h-[300px] flex-col gap-3 p-4" aria-live="polite">
            <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-signal px-4 py-2.5 text-sm text-on-signal">{scenario.user}</p>
            {done ? (
              <p className="step-in max-w-[90%] whitespace-pre-line rounded-2xl rounded-bl-md border border-line bg-surface-2 px-4 py-2.5 text-sm leading-relaxed text-ink">
                {scenario.reply}
              </p>
            ) : shown > 0 ? (
              <p className="flex w-16 items-center justify-center gap-1 rounded-2xl rounded-bl-md border border-line bg-surface-2 px-3 py-3" aria-label="Agent is working">
                <span className="caret size-1.5 rounded-full bg-muted" />
                <span className="caret size-1.5 rounded-full bg-muted [animation-delay:150ms]" />
                <span className="caret size-1.5 rounded-full bg-muted [animation-delay:300ms]" />
              </p>
            ) : null}
          </div>
        </div>
      </div>

      {/* Agent trace */}
      <div className="flex flex-col rounded-2xl border border-line bg-bg/60 p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-xs tracking-[0.16em] text-faint uppercase">Agent trace</p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={step}
              disabled={done}
              className="rounded-full border border-line px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-line-strong hover:text-ink disabled:opacity-40"
            >
              Step →
            </button>
            <button
              type="button"
              onClick={() => run(active)}
              className="rounded-full bg-signal px-3 py-1.5 font-mono text-xs font-medium text-on-signal"
            >
              {shown === 0 ? "▶ Play" : "↻ Replay"}
            </button>
          </div>
        </div>

        <ol className="mt-5 flex-1 space-y-1" aria-label="Agent steps">
          {scenario.steps.map((s, i) => {
            const visible = i < shown;
            const tone = stepTone[s.kind];
            return (
              <li key={`${scenario.id}-${s.label}`} className="relative flex gap-4 pb-4" aria-hidden={!visible}>
                {i < scenario.steps.length - 1 ? (
                  <span aria-hidden="true" className="absolute top-5 bottom-0 left-[9px] w-px bg-line" />
                ) : null}
                {visible ? (
                  <>
                    <span aria-hidden="true" className={`step-in relative mt-1 size-[19px] shrink-0 rounded-full border-2 ${tone.dot}`} />
                    <div className="step-in">
                      <p className={`font-mono text-sm ${tone.text}`}>{s.label}</p>
                      <p className="mt-0.5 text-sm text-muted">{s.detail}</p>
                    </div>
                  </>
                ) : (
                  // Pending step: a placeholder with no text, so nothing low-contrast is rendered.
                  <>
                    <span aria-hidden="true" className="relative mt-1 size-[19px] shrink-0 rounded-full border-2 border-line" />
                    <div aria-hidden="true" className="flex-1 space-y-2 pt-1.5">
                      <span className="block h-2.5 w-32 rounded bg-surface-2" />
                      <span className="block h-2.5 w-56 max-w-full rounded bg-surface-2" />
                    </div>
                  </>
                )}
              </li>
            );
          })}
        </ol>
        {shown === 0 ? (
          <p className="text-sm text-faint">Press Play, or Step through one decision at a time.</p>
        ) : null}
      </div>
    </div>
  );
}
