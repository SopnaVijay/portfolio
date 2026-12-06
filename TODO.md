# TODO: facts only Sopna can supply

Run `npm run dev` to see each of these as a dashed red badge where it appears. Production builds hide them, so the live site never shows a placeholder. Line numbers refer to `content/site.ts`.

## High impact: numbers and evaluation (the case studies get much stronger with these)

- [ ] **WhatsApp Agent, evaluation** (l.150): how intent-routing quality is checked (labelled message set and accuracy, misroute review).
- [ ] **WhatsApp Agent, outcome** (l.154): one real usage number: daily users, messages/day, or median response time.
- [ ] **Meeting Agent, evaluation** (l.186): any measured result, e.g. transcript-match rate before/after.
- [ ] **Meeting Agent, outcome** (l.190): meetings processed per week, or hours of note-taking saved.
- [ ] **AI Insights Agent, evaluation** (l.218): how output quality is judged (advisor review rubric, golden examples, LLM-as-judge).
- [ ] **AI Insights Agent, outcome** (l.222): e.g. fewer duplicate insights, or timeout rate before/after.
- [ ] **Enrichment Agent, evaluation** (l.250): how accuracy is measured.
- [ ] **Enrichment Agent, status/outcome** (l.252): is it live? If yes, set `status: "Production"` and add coverage or volume.

## PitchBook Research Agent (hidden until done, l.257)

- [ ] Role, dates, the problem it solved, what the MCP tools do, how you tested it, outcome (l.260–276).
- [ ] Then delete `draft: true` to publish it.
- [ ] Check that automating PitchBook is within your employer's PitchBook licence terms before publishing it by name. If in doubt, call it "Research Automation Agent" and drop the brand.

## Facts to confirm

- [ ] **Proof strip count** (l.75): the résumé says "3 production AI systems", the site says "5 AI agents designed & built". Pick one honest number and use it in both places.
- [ ] **Remote work** (l.417): do you work remotely for Elevation AI's US team? If yes, say "Remote, US team". It's your best evidence for remote roles.
- [ ] **Cybernaut Edu-Tech** (l.442): one line on what you did there (Mar–Jul 2024).
- [ ] **Conference paper link** (l.464): DOI or proceedings URL for the MRIET 2025 paper.
- [ ] **GenAI certificate** (l.481): exact title and issuer. The résumé and LinkedIn disagree.
- [ ] **Naming**: OK to name "Totally Flawless" and describe the client as "an investment / wealth-management platform"? Both come from your résumé.
- [ ] **Award spelling**: "Best Emerging Startuppreneur Award" is copied from your résumé. Is that the official name?

## Assets

- [ ] **Résumé PDF** (`public/resume.pdf`): currently your `Resume (2).pdf`. Fix before relying on it:
  - The "Built workflows analyzing client financial data…" bullet appears under both WhatsApp Agent and AI Insights Agent.
  - "3 production AI systems" vs the agents listed.
  - Typos: "CERTIfiCATIONS", "Whatsapp", "Engineering,Vertex AI", "Docker Git / GitHub ,CI/CD".
  - Add your GitHub URL and a full LinkedIn URL.
  - It includes your phone number. That's normal for a résumé, but it means the number is public once deployed.
- [ ] **Headshot** (optional): the old photo has a large EY logo behind you, so it isn't used. If you want a photo, send a plain-background headshot.
- [ ] **LinkedIn**: change Japanese from "Professional Working" to "Elementary" to match JLPT N5. Recruiters cross-check.

## After deploying

- [ ] Run PageSpeed Insights on the deployed URL (mobile and desktop). See the deploy notes in the hand-off.
- [ ] Paste the URL into LinkedIn's Post Inspector to check the share card.
