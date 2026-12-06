import { skills } from "@/content/site";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section
      id="stack"
      index="03"
      label="Skills & stack"
      title={<>The stack, <em className="text-signal-ink">grouped by what it&apos;s for.</em></>}
    >
      <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <li key={g.name} className={`reveal bg-bg p-6 sm:p-7 ${i === 0 ? "lg:row-span-2" : ""}`}>
            <h3 className="text-lg font-medium text-ink">{g.name}</h3>
            <p className="mt-1 text-sm text-faint">{g.blurb}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {g.items.map((item) => (
                <li
                  key={item}
                  className={`rounded-md border px-2.5 py-1 text-sm ${
                    i === 0 ? "border-signal/40 bg-signal/[0.07] text-ink" : "border-line text-muted"
                  }`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}
