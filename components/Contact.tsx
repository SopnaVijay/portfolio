import { site } from "@/content/site";

const links = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "LinkedIn", value: "in/sopna-vijay-a26232250", href: site.linkedin },
  { label: "GitHub", value: "SopnaVijay", href: site.github },
  { label: "Topmate", value: "topmate.io/sopna_v", href: site.topmate },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden border-t border-line py-24 sm:py-32">
      <div className="glow pointer-events-none absolute -bottom-60 left-1/2 size-[720px] -translate-x-1/2" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <p className="font-mono text-xs tracking-[0.2em] text-signal-ink uppercase">
          05 <span className="text-faint">/</span> Contact
        </p>
        <h2 id="contact-title" className="reveal mt-4 max-w-4xl font-display text-5xl leading-[1.02] text-ink sm:text-7xl">
          Building AI agents? <em className="text-signal-ink">Let&apos;s talk.</em>
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{site.availability.statement}</p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href={`mailto:${site.email}`} className="rounded-full bg-signal px-6 py-3 font-medium text-on-signal transition-transform hover:-translate-y-0.5">
            Email me
          </a>
          <a href={site.resume} download="Sopna-Vijay-Resume.pdf" className="rounded-full border border-line-strong px-6 py-3 font-medium text-ink transition-colors hover:border-signal">
            Download résumé (PDF)
          </a>
        </div>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {links.map((l) => (
            <li key={l.label} className="bg-bg">
              <a
                href={l.href}
                {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex items-center justify-between gap-3 p-6 transition-colors hover:bg-surface"
              >
                <span>
                  <span className="block font-mono text-xs text-faint">{l.label}</span>
                  <span className="mt-1 block break-all text-ink">{l.value}</span>
                </span>
                <span aria-hidden="true" className="text-faint transition-transform group-hover:translate-x-1 group-hover:text-signal-ink">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 font-mono text-xs text-faint sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} {site.name}. Built with Next.js, deployed on Vercel.</p>
        <p>{site.location}</p>
      </div>
    </footer>
  );
}
