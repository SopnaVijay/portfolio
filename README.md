# sopnavj.vercel.app

Portfolio of Sopna Vijay, AI Engineer. Built with Next.js 16 (App Router), TypeScript and Tailwind CSS v4. Every page is prerendered to static HTML.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000, shows TODO badges
npm run build      # production build: TODOs and draft case studies are hidden
npm start          # serve the production build
npm run lint
```

## Edit content

All text lives in **`content/site.ts`**: hero, proof strip, case studies (including architecture diagrams), demo script, skills, experience, education, awards and certifications. Components only render what's there.

- **Gaps** are written as `todo("what's missing")`. In `npm run dev` they show as dashed red badges. In production they're dropped. See `TODO.md` for the full list.
- **Draft case studies** (`draft: true`) only appear in dev. Delete the flag once the case study is complete.
- **Architecture diagrams** are data: an ordered list of `stages`, each with `nodes` of kind `llm | tool | store | guard | io`.
- **Résumé**: replace `public/resume.pdf`.

## Structure

```
app/            layout (fonts, metadata, theme script), page, OG/Twitter image, sitemap, robots, icon
components/     one file per section; AgentDemo and ThemeToggle are the only client components
content/site.ts all content
assets/fonts/   Instrument Serif TTF for the share image (SIL OFL)
```

## Notes

- Theme: `data-theme` on `<html>`, set before paint from the saved choice or the system preference.
- Motion is CSS-only and disabled under `prefers-reduced-motion`. Avoid infinite or repaint-heavy animations: an endlessly scaling glow once cost ~3 s of mobile blocking time.
- No analytics, cookies, forms or tracking.
