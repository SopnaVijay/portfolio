import { awards, certifications, education, experience, languages, paper } from "@/content/site";
import { Section } from "./Section";
import { isVisible, Text, TodoBadge, visibleLines } from "./Text";

function Timeline() {
  return (
    <ol className="relative border-l border-line">
      {experience.map((job, i) => (
        <li key={`${job.org}-${job.period}`} className="reveal relative pb-10 pl-7 last:pb-0">
          <span
            aria-hidden="true"
            className={`absolute top-1.5 -left-[5px] size-[9px] rounded-full ${i === 0 ? "bg-signal shadow-[0_0_0_4px_var(--glow)]" : "bg-line-strong"}`}
          />
          <p className="font-mono text-xs text-faint">
            {job.period}
            {job.place ? ` · ${job.place}` : ""}
          </p>
          <h3 className="mt-1 text-lg text-ink">
            <span className="font-medium">{job.role}</span> <span className="text-muted">· {job.org}</span>
          </h3>
          <ul className="mt-2 space-y-1.5">
            {visibleLines(job.points).map((pt, j) => (
              <li key={j} className="text-[15px] leading-relaxed text-muted">
                <Text line={pt} />
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="reveal rounded-2xl border border-line p-6">
      <h3 className="font-mono text-xs tracking-[0.16em] text-faint uppercase">{title}</h3>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function Credentials() {
  return (
    <div className="space-y-5">
      <Card title="Education">
        <p className="text-lg font-medium text-ink">{education.degree}</p>
        <p className="mt-1 text-muted">{education.school}</p>
        <p className="mt-2 font-mono text-xs text-faint">{education.period} · {education.score}</p>
      </Card>

      <Card title="Conference paper">
        <p className="font-display text-xl leading-snug text-ink">
          {typeof paper.link === "string" ? <a href={paper.link} className="underline decoration-line-strong underline-offset-4 hover:decoration-signal">{paper.title}</a> : paper.title}
        </p>
        <p className="mt-2 font-mono text-xs text-faint">{paper.venue} · {paper.date}</p>
        {isVisible(paper.link) && typeof paper.link !== "string" ? <TodoBadge note={paper.link} /> : null}
      </Card>

      <Card title="Awards">
        <ul className="space-y-2.5">
          {awards.map((a) => (
            <li key={a.name} className="flex items-baseline justify-between gap-4 text-[15px]">
              <span className="text-ink">{a.name} <span className="text-faint">· {a.org}</span></span>
              <span className="shrink-0 font-mono text-xs text-faint">{a.year}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card title="Certifications & languages">
        <ul className="space-y-2">
          {certifications.map((c) => (
            <li key={c.name} className="text-[15px] text-muted">
              <span className="text-ink">{c.name}</span> · {c.org} <span className="font-mono text-xs text-faint">{c.year}</span>
              {c.note ? <TodoBadge note={c.note} /> : null}
            </li>
          ))}
        </ul>
        <p className="mt-4 border-t border-line pt-4 text-sm text-muted">
          <span className="text-faint">Languages: </span>
          {languages.join(" · ")}
        </p>
      </Card>
    </div>
  );
}

export function Experience() {
  return (
    <Section id="experience" index="04" label="Experience & education" title={<>Where I&apos;ve <em className="text-signal-ink">shipped.</em></>}>
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <Timeline />
        <Credentials />
      </div>
    </Section>
  );
}
