import type { CaseStudy as CaseStudyData, Line } from "@/content/site";
import { isVisible, Text, visibleLines } from "./Text";

function Block({ title, accent, children }: { title: string; accent?: boolean; children: React.ReactNode }) {
  return (
    <div className={accent ? "rounded-xl border border-signal/40 bg-signal/[0.06] p-5 sm:p-6" : ""}>
      <h4 className={`font-mono text-xs tracking-[0.16em] uppercase ${accent ? "text-signal-ink" : "text-faint"}`}>{title}</h4>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function Bullets({ lines, marker = "→" }: { lines: Line[]; marker?: string }) {
  return (
    <ul className="space-y-2.5">
      {visibleLines(lines).map((line, i) => (
        <li key={i} className="flex gap-3 leading-relaxed text-muted">
          <span aria-hidden="true" className="mt-px font-mono text-signal-ink">{marker}</span>
          <span><Text line={line} /></span>
        </li>
      ))}
    </ul>
  );
}

const statusStyle: Record<CaseStudyData["status"], string> = {
  Production: "border-ok/40 text-ok",
  "In development": "border-signal/40 text-signal-ink",
  Built: "border-line-strong text-muted",
};

export function CaseStudy({ study, index }: { study: CaseStudyData; index: number }) {
  return (
    <article id={study.id} aria-labelledby={`${study.id}-title`} className="reveal scroll-mt-24 rounded-3xl border border-line bg-surface/60 p-5 sm:p-8 lg:p-10">
      <header className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-faint">
            case {String(index + 1).padStart(2, "0")}
            {isVisible(study.period) ? <> <span aria-hidden="true">/</span> <Text line={study.period} /></> : null}
          </p>
          <h3 id={`${study.id}-title`} className="mt-2 font-display text-3xl text-ink sm:text-[2.6rem] sm:leading-tight">
            {study.name}
          </h3>
          <p className="mt-2 text-lg text-muted">{study.tagline}</p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <span className={`rounded-full border px-3 py-1 font-mono text-xs ${statusStyle[study.status]}`}>{study.status}</span>
        </div>
      </header>

      <div className="mt-8">
        <Block title="Key design decisions">
          <ol className="grid gap-3 md:grid-cols-3">
            {study.decisions.map((d, i) => (
              <li key={d.title} className="rounded-xl border border-line bg-bg/60 p-5">
                <p className="font-mono text-xs text-signal-ink">{String(i + 1).padStart(2, "0")}</p>
                <h5 className="mt-2 font-medium leading-snug text-ink">{d.title}</h5>
                <p className="mt-2 text-sm leading-relaxed text-muted">{d.why}</p>
              </li>
            ))}
          </ol>
        </Block>
      </div>

      <div className="mt-9 grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="space-y-7">
          {isVisible(study.problem) ? (
            <Block title="Problem">
              <p className="leading-relaxed text-ink"><Text line={study.problem} /></p>
            </Block>
          ) : null}
          {isVisible(study.role) ? (
            <Block title="My role">
              <p className="leading-relaxed text-muted"><Text line={study.role} /></p>
            </Block>
          ) : null}
          <Block title="What I built">
            <Bullets lines={study.built} />
          </Block>
        </div>

        <div className="space-y-7">
          {visibleLines(study.evaluation).length ? (
            <Block title="How I evaluated it" accent>
              <Bullets lines={study.evaluation} marker="✓" />
            </Block>
          ) : null}
          <div className="grid gap-7 sm:grid-cols-2">
            {visibleLines(study.outcome).length ? (
              <Block title="Outcome">
                <Bullets lines={study.outcome} marker="◆" />
              </Block>
            ) : null}
            <Block title="Stack">
              <ul className="flex flex-wrap gap-1.5">
                {study.stack.map((s) => (
                  <li key={s} className="rounded-md border border-line px-2 py-1 font-mono text-[11.5px] text-muted">{s}</li>
                ))}
              </ul>
            </Block>
          </div>
        </div>
      </div>
    </article>
  );
}
