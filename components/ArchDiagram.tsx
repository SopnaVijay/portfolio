import type { ArchNode, ArchStage } from "@/content/site";

export const nodeStyle: Record<NonNullable<ArchNode["kind"]>, string> = {
  io: "border-line-strong bg-surface-2 text-ink",
  llm: "border-signal/70 bg-signal/10 text-ink shadow-[0_0_24px_-8px_var(--signal)]",
  tool: "border-line-strong bg-surface text-ink",
  store: "border-ok/50 bg-ok/5 text-ink rounded-2xl",
  guard: "border-dashed border-line-strong bg-transparent text-ink",
};

export const legend: { kind: NonNullable<ArchNode["kind"]>; label: string }[] = [
  { kind: "llm", label: "LLM step" },
  { kind: "tool", label: "Tool / service" },
  { kind: "store", label: "Data / memory" },
  { kind: "guard", label: "Guardrail / check" },
  { kind: "io", label: "Input / output" },
];

function Arrow() {
  return (
    <span aria-hidden="true" className="flex shrink-0 items-center justify-center text-faint lg:w-6">
      <svg viewBox="0 0 24 24" className="size-4 rotate-90 lg:rotate-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12h15M13 6l6 6-6 6" />
      </svg>
    </span>
  );
}

/**
 * Data-driven pipeline diagram. An ordered list, so it reads correctly to screen
 * readers; it flows left→right on large screens and top→bottom on phones.
 */
export function ArchDiagram({ stages, label }: { stages: ArchStage[]; label: string }) {
  return (
    <ol aria-label={`${label} architecture`} className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-stretch lg:gap-0">
      {stages.map((stage, i) => (
        <li key={stage.name} className="flex flex-col gap-2 lg:min-w-0 lg:flex-1 lg:flex-row lg:gap-0">
          <div className="flex flex-1 flex-col gap-2 rounded-xl border border-line bg-bg/40 p-3">
            <p className="font-mono text-[10.5px] tracking-[0.14em] text-faint uppercase">
              {String(i + 1).padStart(2, "0")} · {stage.name}
            </p>
            <ul className="flex flex-1 flex-col justify-center gap-2">
              {stage.nodes.map((node) => (
                <li key={node.label} className={`rounded-lg border px-3 py-2 text-[13px] leading-snug ${nodeStyle[node.kind ?? "tool"]}`}>
                  <span className="font-medium">{node.label}</span>
                  {node.detail ? <span className="mt-0.5 block font-mono text-[11px] text-muted">{node.detail}</span> : null}
                </li>
              ))}
            </ul>
          </div>
          {i < stages.length - 1 ? <Arrow /> : null}
        </li>
      ))}
    </ol>
  );
}
