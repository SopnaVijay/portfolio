import { proof } from "@/content/site";
import { TodoBadge } from "./Text";

export function ProofStrip() {
  return (
    <section aria-label="At a glance" className="border-y border-line">
      {/* gap-px over a line-coloured background draws the dividers. */}
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-line lg:grid-cols-4">
        {proof.map((p) => (
          <div key={p.value} className="flex flex-col-reverse justify-end bg-bg px-5 py-7 sm:px-8 sm:py-9">
            <dt className="mt-2 text-sm leading-snug text-muted">
              {p.label}
              {p.note ? <TodoBadge note={p.note} /> : null}
            </dt>
            <dd className="font-display text-3xl text-ink sm:text-4xl">{p.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
