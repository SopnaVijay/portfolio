import { nav, site } from "@/content/site";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-bg/75 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:rounded focus:bg-signal focus:px-3 focus:py-2 focus:text-on-signal"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="group flex items-center gap-3" aria-label={`${site.name}, back to top`}>
          <span className="grid size-9 place-items-center rounded-md border border-line-strong font-display text-lg text-ink transition-colors group-hover:border-signal">
            {site.initials}
          </span>
          <span className="hidden font-mono text-sm text-muted sm:inline">{site.name.toLowerCase().replace(" ", "_")}</span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="rounded-md px-3 py-2 text-sm text-muted transition-colors hover:text-ink">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.resume}
            className="hidden rounded-full border border-line px-4 py-2 text-sm text-ink transition-colors hover:border-signal sm:inline-block"
          >
            Résumé
          </a>
          <ThemeToggle />
          {/* Mobile menu: native <details>, so it needs no JavaScript. */}
          <details className="group relative md:hidden">
            <summary
              aria-label="Open menu"
              className="grid size-10 cursor-pointer list-none place-items-center rounded-full border border-line text-muted [&::-webkit-details-marker]:hidden"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" className="group-open:hidden" />
                <path d="M6 6l12 12M18 6L6 18" className="hidden group-open:block" />
              </svg>
            </summary>
            <nav aria-label="Mobile" className="absolute right-0 mt-3 w-56 rounded-xl border border-line bg-surface p-2 shadow-2xl">
              <ul>
                {nav.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="block rounded-lg px-3 py-3 text-ink hover:bg-surface-2">
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={site.resume} className="block rounded-lg px-3 py-3 text-signal-ink hover:bg-surface-2">
                    Download résumé
                  </a>
                </li>
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
