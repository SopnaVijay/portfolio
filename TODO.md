# TODO: facts only Sopna can supply

Run `npm run dev` to see each of these as a dashed red badge where it appears. Production builds hide them, so the live site never shows a placeholder. Line numbers refer to `content/site.ts`.

## High impact: numbers and evaluation (the case studies get much stronger with these)

- [ ] **WhatsApp Agent, evaluation** (l.150): how intent-routing quality is checked (labelled message set and accuracy, misroute review).
- [ ] **WhatsApp Agent, outcome** (l.154): one real usage number: daily users, messages/day, or median response time.
- [ ] **Meeting Agent, evaluation** (l.186): any measured result, e.g. transcript-match rate before/after.
- [ ] **Meeting Agent, outcome** (l.190): meetings processed per week, or hours of note-taking saved.
- [ ] **AI Insights Agent, evaluation** (l.218): how output quality is judged (advisor review rubric, golden examples, LLM-as-judge).
- [ ] **AI Insights Agent, outcome** (l.222): e.g. fewer duplicate insights, or timeout rate before/after.
- [ ] **Data enrichment agent**: now a two-line "Also built" entry because it's unreleased. Once it ships, it can become a full case study again (the old version is in git history, commit 7afe762).

## Research Automation Agent (published, written by Claude from the outline)

- [ ] Read every sentence and correct anything that isn't how you actually built it: role, the three tools, "tested each tool end to end", "consistent, structured results".
- [ ] Dates (hidden until filled), a success rate, and time saved.
- [ ] Keep the data provider unnamed, and check that automating it is within your employer's licence terms.

## Confirm the "Key design decisions" (3 per case study)

Each case study shows three decisions and the reason behind each, in place of an architecture diagram. The decisions come from your résumé, but most of the *reasons* are Claude's wording. Be ready to defend each one in an interview, and edit any that aren't how it really went, especially:
- [ ] WhatsApp: "One router, many tools" and "Two-tier memory" (the reasons).
- [ ] Meeting: one template for every meeting "produced noise"; duplicate action items "often come up more than once".
- [ ] AI Insights: all three reasons.
- [ ] Research: all three (the whole case study is Claude's concept).

## Facts to confirm

- [ ] **GenAI certificate** (l.481): exact title and issuer. The résumé and LinkedIn disagree.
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
