import type { ReactNode } from "react";

type Props = {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
};

/** Shared section shell: mono index + label, serif title, consistent rhythm. */
export function Section({ id, index, label, title, intro, children, className = "" }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`cv-auto border-t border-line py-20 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <header className="reveal mb-12 max-w-3xl sm:mb-16">
          <p className="font-mono text-xs tracking-[0.2em] text-signal-ink uppercase">
            {index} <span className="text-faint">/</span> {label}
          </p>
          <h2 id={`${id}-title`} className="mt-4 font-display text-4xl leading-[1.05] text-ink sm:text-6xl">
            {title}
          </h2>
          {intro ? <p className="mt-5 text-lg leading-relaxed text-muted">{intro}</p> : null}
        </header>
        {children}
      </div>
    </section>
  );
}
