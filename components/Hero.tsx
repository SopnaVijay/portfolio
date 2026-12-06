import type { CSSProperties } from "react";
import { hero, site } from "@/content/site";

const traceColor: Record<(typeof hero.trace)[number]["kind"], string> = {
  in: "text-ink",
  step: "text-muted",
  tool: "text-signal-ink",
  warn: "text-warn",
  out: "text-ok",
};

function AgentTrace() {
  return (
    <figure className="relative rounded-2xl border border-line bg-surface/80 shadow-2xl shadow-black/20 backdrop-blur">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="pulse-dot size-2 rounded-full bg-ok" aria-hidden="true" />
        <span className="font-mono text-xs text-muted">whatsapp-agent · live trace</span>
        <span className="ml-auto font-mono text-[11px] text-faint">simulated</span>
      </div>
      <ol className="space-y-2 overflow-x-auto px-4 py-5 font-mono text-[11.5px] leading-relaxed sm:text-[13px]">
        {hero.trace.map((line, i) => (
          <li
            key={line.text}
            className={`trace-line flex whitespace-pre-wrap sm:whitespace-pre ${traceColor[line.kind]}`}
            style={{ "--i": i } as CSSProperties}
          >
            <span className="mr-3 shrink-0 text-faint select-none" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            {line.text}
          </li>
        ))}
        <li aria-hidden="true" className="trace-line text-signal" style={{ "--i": hero.trace.length } as CSSProperties}>
          <span className="mr-3 text-faint">{String(hero.trace.length + 1).padStart(2, "0")}</span>
          <span className="caret">▍</span>
        </li>
      </ol>
      <figcaption className="sr-only">
        A simulated trace of the WhatsApp agent handling a message: verify, classify intent, call a tool, use memory, fall back to a second LLM provider, reply.
      </figcaption>
    </figure>
  );
}

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="glow float-glow pointer-events-none absolute -top-40 right-[-10%] size-[640px]" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-16 [&>*]:min-w-0">
        <div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1.5 text-sm text-ink transition-colors hover:border-signal"
          >
            <span className="pulse-dot size-2 rounded-full bg-ok" aria-hidden="true" />
            {site.availability.badge}
          </a>

          <p className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-xl font-medium tracking-tight text-ink sm:text-2xl">{site.name}</span>
            <span className="font-mono text-sm text-muted">{hero.eyebrow}</span>
          </p>
          <h1 id="hero-title" className="mt-4 font-display text-[2.75rem] leading-[1.02] tracking-tight text-ink sm:text-7xl">
            {hero.headline.lead}{" "}
            <em className="text-signal-ink">{hero.headline.accent}</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{hero.sub}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#work"
              className="rounded-full bg-signal px-6 py-3 font-medium text-on-signal transition-transform hover:-translate-y-0.5"
            >
              View my work
            </a>
            <a
              href="#contact"
              className="rounded-full border border-line-strong px-6 py-3 font-medium text-ink transition-colors hover:border-signal"
            >
              Contact me
            </a>
          </div>
        </div>

        <AgentTrace />
      </div>
    </section>
  );
}
