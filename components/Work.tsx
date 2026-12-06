import { alsoBuilt, caseStudies } from "@/content/site";
import { legend, nodeStyle } from "./ArchDiagram";
import { CaseStudy } from "./CaseStudy";
import { Section } from "./Section";

// Drafts (unfinished case studies) appear only in `npm run dev`.
const studies = caseStudies.filter((c) => !c.draft || process.env.NODE_ENV === "development");

function CaseIndex() {
  return (
    <nav aria-label="Case studies" className="mb-10 flex flex-wrap gap-2">
      {studies.map((c, i) => (
        <a
          key={c.id}
          href={`#${c.id}`}
          className="rounded-full border border-line px-4 py-2 text-sm text-muted transition-colors hover:border-signal hover:text-ink"
        >
          <span className="mr-2 font-mono text-xs text-faint">{String(i + 1).padStart(2, "0")}</span>
          {c.name}
        </a>
      ))}
    </nav>
  );
}

function Legend() {
  return (
    <ul aria-label="Diagram legend" className="mb-8 flex flex-wrap gap-x-5 gap-y-2">
      {legend.map((l) => (
        <li key={l.kind} className="flex items-center gap-2 text-xs text-faint">
          <span aria-hidden="true" className={`inline-block h-3 w-5 rounded border ${nodeStyle[l.kind]}`} />
          {l.label}
        </li>
      ))}
    </ul>
  );
}

function AlsoBuilt() {
  return (
    <div className="reveal mt-16">
      <h3 className="font-mono text-xs tracking-[0.16em] text-faint uppercase">Also built</h3>
      <ul className="mt-5 grid gap-4 md:grid-cols-3">
        {alsoBuilt.map((p) => (
          <li key={p.name} className="flex flex-col rounded-2xl border border-line p-5 transition-colors hover:border-line-strong">
            <p className="font-mono text-xs text-faint">{p.period}</p>
            <h4 className="mt-1 text-lg font-medium text-ink">{p.name}</h4>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.what}</p>
            <p className="mt-4 font-mono text-[11.5px] text-faint">{p.stack.join(" · ")}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Work() {
  return (
    <Section
      id="work"
      index="01"
      label="Featured work"
      title={<>Agents in production, <em className="text-signal-ink">and how I know they work.</em></>}
      intro="Each case covers the problem, the architecture, the stack, how I tested it and what it changed. Employer and client work is described at the architecture level only."
    >
      <CaseIndex />
      <Legend />
      <div className="space-y-8">
        {studies.map((study, i) => (
          <CaseStudy key={study.id} study={study} index={i} />
        ))}
      </div>
      <AlsoBuilt />
    </Section>
  );
}
