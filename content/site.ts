/**
 * Single source of truth for all site content.
 *
 * Edit this file to update the portfolio; components only render what is here.
 *
 * TODO convention: any value wrapped in `todo("...")` is a gap that needs a real
 * fact from Sopna. TODOs render as a visible dashed badge in `npm run dev` and are
 * omitted from the production build, so the live site never shows placeholders.
 * Search this file for `todo(` to find them all (they are also listed in TODO.md).
 */

export type Todo = { todo: string };
export const todo = (note: string): Todo => ({ todo: note });
export type Line = string | Todo;
export const isTodo = (v: unknown): v is Todo =>
  typeof v === "object" && v !== null && "todo" in v;

export type Link = { label: string; href: string };

/* ----------------------------------------------------------------------------
 * Identity
 * ------------------------------------------------------------------------- */

export const site = {
  url: "https://sopnavj.vercel.app",
  name: "Sopna Vijay",
  initials: "SV",
  role: "AI Engineer",
  company: "Elevation AI",
  location: "Chennai, India",
  title: "Sopna Vijay | AI Engineer building production agents",
  description:
    "AI Engineer at Elevation AI. I design, ship and own production AI agents: WhatsApp and meeting agents, multi-agent insight pipelines and LLM data enrichment. Open to roles in Dubai/UAE and remote.",
  email: "sopna10.tech@gmail.com",
  linkedin: "https://www.linkedin.com/in/sopna-vijay-a26232250/",
  github: "https://github.com/SopnaVijay",
  resume: "/resume.pdf",
  availability: {
    badge: "Open to Dubai · Remote",
    statement:
      "I'm open to AI Engineer roles in Dubai and across the UAE (with visa sponsorship), and to fully remote roles.",
  },
} as const;

export const hero = {
  eyebrow: "AI Engineer · Elevation AI",
  // The one-line positioning, split so the accent part can be styled.
  headline: { lead: "I build production AI agents that live", accent: "where teams already work." },
  sub: "Agents that live in WhatsApp, meetings and data pipelines. I take them from architecture to deployment, and write the tests that keep them up in production.",
  trace: [
    { kind: "in", text: 'msg  "what\'s due on my plate this week?"' },
    { kind: "step", text: "verify  webhook signature ✓  ·  dedupe ✓" },
    { kind: "step", text: "intent  tasks.list" },
    { kind: "tool", text: "call    tasks.search(owner=me, due<=fri)" },
    { kind: "step", text: "memory  session cache hit" },
    { kind: "warn", text: "llm     primary timeout → fallback provider" },
    { kind: "out", text: "reply   3 tasks, sorted by due date ✓" },
  ] as const,
};

/* ----------------------------------------------------------------------------
 * Proof strip
 * ------------------------------------------------------------------------- */

export type Proof = { value: string; label: string; note?: Todo };

export const proof: Proof[] = [
  {
    value: "1.5 yrs",
    label: "building production AI at Elevation AI (since June 2025)",
  },
  {
    value: "5",
    label: "AI agents designed & built: conversational, meeting, insights, enrichment, research",
    note: todo(
      "Confirm the count. The resume says '3 production AI systems'; the brief lists 5 agents. Use one honest number everywhere.",
    ),
  },
  {
    value: "LangGraph · MCP",
    label: "LangChain · Vertex AI · FastAPI · GCP",
  },
  {
    value: "MRIET '25",
    label: "conference paper on AI-powered candidate interviews",
  },
];

/* ----------------------------------------------------------------------------
 * Case studies
 * ------------------------------------------------------------------------- */

/**
 * Architecture diagrams are data: an ordered list of stages, each with one or
 * more nodes. The renderer draws them left→right on desktop, top→bottom on
 * mobile. `kind` only changes the styling.
 */
export type ArchNode = { label: string; detail?: string; kind?: "io" | "llm" | "tool" | "store" | "guard" };
export type ArchStage = { name: string; nodes: ArchNode[] };

export type CaseStudy = {
  id: string;
  name: string;
  tagline: string;
  status: "Production" | "In development" | "Built";
  role: Line;
  period: Line;
  problem: Line;
  /** Draft case studies show in `npm run dev` only, until their TODOs are filled. */
  draft?: boolean;
  built: Line[];
  architecture: ArchStage[];
  /** Optional cross-cutting concern shown under the diagram (e.g. a fallback chain). */
  archNote?: string;
  stack: string[];
  evaluation: Line[];
  outcome: Line[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: "whatsapp-agent",
    name: "WhatsApp Agent",
    tagline: "An investment platform's tasks, deal pipeline and research, inside WhatsApp.",
    status: "Production",
    role: "Sole owner, end to end: architecture, build, deployment, maintenance",
    period: "2026 – present",
    problem:
      "The team's tasks, deal pipeline and private-market research lived inside a web platform, but the conversations happened on WhatsApp. Every question meant leaving the chat to go and look something up.",
    built: [
      "An ambient agent that brings the platform into WhatsApp, taken from proof of concept to a live multi-channel deployment.",
      "An LLM intent-classification layer that routes each incoming message to the right tool, acting as the decision layer across the platform's systems.",
      "Multimodal message handling, so the agent works with media as well as text.",
      "A two-tier memory: vector similarity search for long-term institutional memory, and an in-memory cache for session state. Message content stays ephemeral for privacy.",
      "A multi-tier AI-provider fallback, so an outage at one LLM provider doesn't take the agent down.",
    ],
    architecture: [
      { name: "Ingress", nodes: [{ label: "WhatsApp webhook", kind: "io" }, { label: "Auth + dedupe", detail: "signature check, duplicate-message routing, media bounds", kind: "guard" }] },
      { name: "Decide", nodes: [{ label: "Intent classifier", detail: "LLM routing layer", kind: "llm" }] },
      { name: "Act", nodes: [{ label: "Tasks", kind: "tool" }, { label: "Deal pipeline", kind: "tool" }, { label: "Research", kind: "tool" }] },
      { name: "Remember", nodes: [{ label: "Vector memory", detail: "long-term", kind: "store" }, { label: "Session cache", detail: "short-term", kind: "store" }] },
      { name: "Respond", nodes: [{ label: "LLM response", detail: "multi-provider fallback", kind: "llm" }, { label: "WhatsApp reply", kind: "io" }] },
    ],
    archNote: "Every LLM call goes through a tiered provider chain: if the primary times out or errors, the next tier answers.",
    stack: ["Python", "LLM intent routing", "Vector similarity search", "In-memory session cache", "WhatsApp webhooks", "Multi-provider LLM fallback", "CI"],
    evaluation: [
      "A comprehensive automated CI gate that every change has to pass before it ships.",
      "Hardened the edges that break agents in production: webhook authentication, bounded media downloads and duplicate-message routing.",
      "Fallback tiers designed so a provider outage degrades gracefully instead of failing silently.",
      todo("How do you check intent-routing quality? e.g. a labelled set of real messages and the routing accuracy on it, or how misroutes are reviewed."),
    ],
    outcome: [
      "Live in production and used daily by colleagues.",
      todo("Add a real usage number: daily active users, messages per day, or median response time."),
    ],
  },
  {
    id: "meeting-agent",
    name: "Meeting Intelligence Agent",
    tagline: "From calendar to transcript to summaries, decisions and tracked tasks, automatically.",
    status: "Production",
    role: "Builder and owner of the end-to-end pipeline",
    period: "2025 – present",
    problem:
      "Decisions and action items from meetings depended on someone taking notes and following up by hand, so they got lost.",
    built: [
      "Calendar integration that finds eligible meetings and pulls their transcripts from cloud storage, including video-conferencing recordings.",
      "An LLM pipeline that produces structured summaries, key discussion points, decisions and action items.",
      "Structured JSON and HTML reports uploaded to cloud storage automatically, with the summary sent to attendees.",
      "Task extraction with deduplication, synced to external spreadsheets and internal pipeline tools.",
      "Output-format selection that matches the actual meeting type, instead of forcing one rich template on every meeting.",
    ],
    architecture: [
      { name: "Trigger", nodes: [{ label: "Calendar", detail: "eligible meetings", kind: "io" }] },
      { name: "Retrieve", nodes: [{ label: "Transcript match", detail: "cloud storage + recordings", kind: "tool" }] },
      { name: "Understand", nodes: [{ label: "LLM pipeline", detail: "summary · decisions · action items", kind: "llm" }, { label: "Format selector", detail: "by meeting type", kind: "guard" }] },
      { name: "Extract", nodes: [{ label: "Task extraction", detail: "with dedupe", kind: "tool" }, { label: "MySQL", kind: "store" }] },
      { name: "Deliver", nodes: [{ label: "JSON / HTML report", kind: "io" }, { label: "Email to attendees", kind: "io" }, { label: "Task sync", detail: "sheets + pipeline tools", kind: "io" }] },
    ],
    archNote: "A multi-provider LLM fallback chain sits behind the pipeline, so outages never produce blank summaries.",
    stack: ["Python", "LangChain", "FastAPI", "Vertex AI", "Google Cloud", "MySQL", "JSON/HTML outputs"],
    evaluation: [
      "Shipped a comprehensive automated test suite for the pipeline.",
      "Designed the multi-provider fallback chain specifically to remove blank-output failures during provider outages.",
      "Improved transcript-matching accuracy and fixed task-assignment routing and dashboard data defects.",
      todo("Any measured numbers? e.g. transcript-match rate before/after, or % of meetings processed without manual fixes."),
    ],
    outcome: [
      "Meeting summaries and action items are produced and delivered without anyone taking notes.",
      todo("Add scale: meetings processed per week, or hours of note-taking saved."),
    ],
  },
  {
    id: "ai-insights-agent",
    name: "AI Insights Agent",
    tagline: "A multi-agent pipeline that writes portfolio insights for a wealth-management platform.",
    status: "Production",
    role: "Pipeline developer: agents, prompts, reliability fixes",
    period: "2025 – present",
    problem:
      "A wealth-management platform needed insights across many asset classes, covering financial analysis, portfolio tracking and compliance obligations, written to financial-advisory standards.",
    built: [
      "A multi-agent pipeline with dedicated agents for financial analysis, portfolio tracking and compliance-related obligations.",
      "Workflows that analyse client financial data across asset categories to produce investment insights, portfolio snapshots and market-signal detection.",
      "Asset-class-specific prompt templates, tuned for tone and forward-looking language that meets financial-advisory standards.",
    ],
    architecture: [
      { name: "Inputs", nodes: [{ label: "Portfolio data", detail: "SQL", kind: "store" }, { label: "Knowledge graph + vector search", kind: "store" }] },
      { name: "Specialist agents", nodes: [{ label: "Financial analysis", kind: "llm" }, { label: "Portfolio tracking", kind: "llm" }, { label: "Compliance obligations", kind: "llm" }] },
      { name: "Score", nodes: [{ label: "Scoring + dedupe", kind: "guard" }] },
      { name: "Synthesise", nodes: [{ label: "Synthesis pass", detail: "asset-class templates", kind: "llm" }] },
      { name: "Output", nodes: [{ label: "Insights · snapshots · signals", kind: "io" }] },
    ],
    stack: ["Python", "LangGraph", "LangChain", "LLMs", "SQL", "Vector search", "Knowledge graphs"],
    evaluation: [
      "Diagnosed and fixed the failure modes that matter in multi-agent pipelines: timeouts, scoring miscalibration, deduplication failures and synthesis-pass issues.",
      "Iterated prompts against financial-advisory standards for tone, asset-class fit and forward-looking language.",
      todo("How is output quality judged? e.g. a review rubric with advisors, golden examples, or an LLM-as-judge check."),
    ],
    outcome: [
      "More accurate and reliable insight output after the pipeline fixes.",
      todo("Quantify if you can: e.g. reduction in duplicate insights, or the timeout rate before/after."),
    ],
  },
  {
    id: "enrichment-agent",
    name: "Enrichment Agent",
    tagline: "LLM-powered enrichment that turns raw records into structured, auditable data.",
    status: "In development",
    role: "Designing and building the enrichment pipeline",
    period: "2025 – present",
    problem:
      "Raw incoming records lacked the context and structure that downstream analytics and automation need.",
    built: [
      "An enrichment pipeline that normalises, validates and enriches incoming data.",
      "Integrations with multiple external data sources and APIs that add derived insights and metadata to records.",
      "Structured LLM outputs, designed for accuracy, consistency and explainability.",
    ],
    architecture: [
      { name: "Ingest", nodes: [{ label: "Raw records", kind: "io" }] },
      { name: "Normalise", nodes: [{ label: "Normalise + validate", kind: "guard" }] },
      { name: "Enrich", nodes: [{ label: "External APIs", kind: "tool" }, { label: "LLM enrichment", detail: "structured outputs", kind: "llm" }] },
      { name: "Verify", nodes: [{ label: "Schema + consistency checks", kind: "guard" }] },
      { name: "Output", nodes: [{ label: "Enriched, auditable records", kind: "store" }] },
    ],
    stack: ["Python", "LLMs", "Structured outputs", "External APIs", "Data validation"],
    evaluation: [
      "Schema-validated structured outputs, so malformed LLM responses are caught instead of written.",
      "Designed for explainability: enriched fields are traceable, which supports auditable decisions.",
      todo("Add how accuracy is measured, e.g. spot-check sample size, field-level accuracy, or agreement with a source of truth."),
    ],
    outcome: [todo("Is this live yet? If so, change status to Production and add records enriched or coverage gained.")],
  },
  {
    id: "research-automation-agent",
    name: "PitchBook Research Agent",
    draft: true, // TODO: fill in the gaps below, then delete this line to publish.
    tagline: "Browser automation exposed as MCP tools, so an LLM agent can run research workflows.",
    status: "Built",
    role: todo("Your role on this agent"),
    period: todo("Dates"),
    problem: todo("One line: what manual research work did this replace, and for whom?"),
    built: [
      "Browser automation with Playwright, wrapped in an MCP (Model Context Protocol) server so an LLM agent can call it as tools.",
      todo("What the tools do (search, extract a company profile, export…) and what the agent produces at the end."),
    ],
    architecture: [
      { name: "Request", nodes: [{ label: "Agent / user request", kind: "io" }] },
      { name: "Plan", nodes: [{ label: "LLM agent", detail: "tool selection", kind: "llm" }] },
      { name: "Tools", nodes: [{ label: "MCP server", detail: "typed tools", kind: "guard" }] },
      { name: "Execute", nodes: [{ label: "Playwright browser", kind: "tool" }] },
      { name: "Output", nodes: [{ label: "Structured research data", kind: "store" }] },
    ],
    stack: ["Python", "Playwright", "MCP", "LLM agents"],
    evaluation: [todo("How did you test it? e.g. recorded fixtures, selector-break detection, retries, success rate over N runs.")],
    outcome: [todo("Time saved per research task, or how many runs or users.")],
  },
];

/** Shorter "also built" entries: real work that doesn't need a full case study. */
export type AlsoBuilt = { name: string; what: string; stack: string[]; period: string; link?: Link };

export const alsoBuilt: AlsoBuilt[] = [
  {
    name: "Totally Flawless app backend",
    what: "Backend services for a production app: REST APIs for core features, Twilio OTP login, Google Cloud Storage for media, plus API docs and Postman test coverage.",
    stack: ["Node.js", "Express", "Twilio", "GCS", "Postman"],
    period: "2025",
  },
  {
    name: "AI Interviewer (Hireify.ai)",
    what: "Role-based interview simulations with RAG over job-specific data and voice-to-text. This became my MRIET 2025 conference paper.",
    stack: ["Python", "Flask", "Gemini", "AssemblyAI", "Firebase"],
    period: "2025",
  },
  {
    name: "AI fire detection & suppression",
    what: "Real-time fire detection with YOLO and OpenCV, plus anomaly detection to cut false alarms.",
    stack: ["Python", "YOLO", "OpenCV"],
    period: "2024",
  },
];

/* ----------------------------------------------------------------------------
 * Interactive demo (fictional data; runs entirely in the browser)
 * ------------------------------------------------------------------------- */

export type TraceStep = { kind: "guard" | "llm" | "tool" | "store" | "warn" | "ok"; label: string; detail: string };
export type DemoScenario = {
  id: string;
  label: string;
  user: string;
  steps: TraceStep[];
  reply: string;
};

export const demo: { title: string; intro: string; disclaimer: string; scenarios: DemoScenario[] } = {
  title: "Watch the WhatsApp agent think",
  intro:
    "A simulated run of the agent's real decision path: verify, route, call tools, remember, respond. Pick a message and step through it.",
  disclaimer: "Simulation with fictional data. It runs in your browser, with no backend, no LLM calls and no real systems.",
  scenarios: [
    {
      id: "tasks",
      label: "What's on my plate?",
      user: "What's due on my plate this week?",
      steps: [
        { kind: "guard", label: "Webhook verified", detail: "Signature valid · not a duplicate message" },
        { kind: "llm", label: "Intent → tasks.list", detail: "LLM classifier routes to the Tasks tool" },
        { kind: "tool", label: "tasks.search()", detail: "owner = me · due ≤ Friday" },
        { kind: "store", label: "Session cache", detail: "Recent context loaded, nothing stored long-term" },
        { kind: "ok", label: "Reply composed", detail: "Primary LLM provider answered" },
      ],
      reply:
        "You have 3 things due this week:\n1. Review Q3 memo for Northwind (Wed)\n2. Call notes → pipeline for Lumen Labs (Thu)\n3. Send IC deck comments (Fri)",
    },
    {
      id: "deal",
      label: "Deal status",
      user: "Where are we on the Lumen Labs deal?",
      steps: [
        { kind: "guard", label: "Webhook verified", detail: "Signature valid · not a duplicate message" },
        { kind: "llm", label: "Intent → deals.lookup", detail: "Entity: “Lumen Labs”" },
        { kind: "tool", label: "pipeline.get_deal()", detail: "Stage, owner, last activity" },
        { kind: "store", label: "Vector memory", detail: "Similar past notes retrieved for context" },
        { kind: "ok", label: "Reply composed", detail: "Grounded in tool output only" },
      ],
      reply:
        "Lumen Labs is in Due Diligence. Owner: Priya. Last activity was 2 days ago: management call notes added. Next step: financial model review.",
    },
    {
      id: "fallback",
      label: "Provider outage",
      user: "Summarise this week's research on MENA fintech",
      steps: [
        { kind: "guard", label: "Webhook verified", detail: "Signature valid · not a duplicate message" },
        { kind: "llm", label: "Intent → research.summarise", detail: "Topic: MENA fintech · range: 7 days" },
        { kind: "tool", label: "research.search()", detail: "4 notes found" },
        { kind: "warn", label: "Primary LLM timed out", detail: "Fallback chain engaged → tier 2 provider" },
        { kind: "ok", label: "Reply composed", detail: "User never sees the outage" },
      ],
      reply:
        "4 notes this week on MENA fintech. Main themes: embedded payments, open-finance APIs and BNPL. Want the full notes?",
    },
  ],
};

/* ----------------------------------------------------------------------------
 * Skills
 * ------------------------------------------------------------------------- */

export type SkillGroup = { name: string; blurb: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    name: "LLMs & agents",
    blurb: "Orchestration, routing, retrieval and memory",
    items: ["LangGraph", "LangChain", "CrewAI", "MCP", "Vertex AI", "Multi-agent systems", "Intent routing", "Hybrid RAG (BM25 + dense)", "ColBERT re-ranking", "Prompt & context engineering", "Structured outputs", "Human-in-the-loop"],
  },
  {
    name: "Backend",
    blurb: "The services agents run on",
    items: ["Python", "FastAPI", "Pydantic", "SQLAlchemy", "Node.js", "Express", "REST APIs", "Webhooks", "Twilio"],
  },
  {
    name: "Data",
    blurb: "Relational, vector and cache",
    items: ["MySQL", "PostgreSQL + pgvector", "MongoDB Atlas Vector Search", "Qdrant", "Redis", "Pandas", "Power BI"],
  },
  {
    name: "Cloud & DevOps",
    blurb: "Shipping and running it",
    items: ["GCP: Cloud Run, Cloud Build, Cloud SQL, GCS, Secret Manager", "Docker", "Git / GitHub", "CI/CD", "n8n"],
  },
  {
    name: "Reliability & testing",
    blurb: "How I keep agents up",
    items: ["Automated test suites", "CI gates", "Multi-provider LLM fallback", "Cost & context-window management", "Postman API testing"],
  },
];

/* ----------------------------------------------------------------------------
 * Experience & education
 * ------------------------------------------------------------------------- */

export type Job = { role: string; org: string; period: string; place?: string; points: Line[] };

export const experience: Job[] = [
  {
    role: "AI Engineer",
    org: "Elevation AI",
    period: "Jun 2025 – present",
    place: "US company",
    points: [
      "Design, ship and own production AI agents end to end: conversational, meeting automation, portfolio intelligence and data enrichment.",
      "Real-time cloud deployments with multi-turn dialogue, RAG and context management.",
      todo("Confirm: do you work remotely for the US team? If yes, say 'Remote, US team'. That's strong proof you can work remote."),
    ],
  },
  {
    role: "Software Engineer",
    org: "Energy Alternatives India",
    period: "Feb – Apr 2025",
    place: "Chennai",
    points: ["Built and maintained web applications (PHP, MVC) with SQL backends for client-facing sites."],
  },
  {
    role: "Software Engineer Intern",
    org: "EY",
    period: "Aug – Dec 2024",
    place: "Chennai",
    points: [
      "Built a supplier registration portal integrated with SAP MM for onboarding suppliers across India.",
      "Power BI dashboards and Microsoft Planner automation for vendor verification and approvals.",
    ],
  },
  {
    role: "AI Engineer",
    org: "Cybernaut Edu-Tech",
    period: "Mar – Jul 2024",
    place: "Karur",
    points: [todo("One line on what you did at Cybernaut.")],
  },
  {
    role: "Machine Learning Engineer",
    org: "LiveWire",
    period: "Jun – Jul 2023",
    place: "Salem",
    points: ["Built a bank fraud detection model using machine learning."],
  },
];

export const education = {
  school: "Knowledge Institute of Technology (KIOT)",
  degree: "B.Tech, Artificial Intelligence & Data Science",
  period: "2021 – 2025",
  score: "GPA 8.75 / 10 · Rank holder (Silver medal)",
};

export const paper = {
  title: "The Future of Hiring: AI-Powered Interviews for Smarter Candidate Evaluation",
  venue: "MRIET 2025",
  date: "April 2025",
  link: todo("Link to the published paper (DOI or proceedings URL), if there is one."),
};

export const awards: { name: string; org: string; year: string }[] = [
  { name: "Rank Holder, Silver Medalist", org: "KIOT", year: "2025" },
  { name: "Winner, iStart Hackathon", org: "iStart", year: "2024" },
  { name: "Best Emerging Startuppreneur Award", org: "KIOT", year: "2024" },
  { name: "IBM AI Hack Challenge", org: "IBM", year: "2023" },
  { name: "Achiever Award", org: "KIOT", year: "2023 & 2025" },
  { name: "Winner, Smart Minds Hackathon", org: "AIC RAISE", year: "2022" },
];

export const certifications: { name: string; org: string; year: string; note?: Todo }[] = [
  {
    name: "Generative AI with Large Language Models",
    org: "DeepLearning.AI",
    year: "2024",
    note: todo("Exact title and issuer: the resume says 'Gen AI, GAN Networks · Google Deep Learning AI', LinkedIn says 'Generative AI with Large Language Models'."),
  },
  { name: "REST API (Intermediate)", org: "HackerRank", year: "2025" },
  { name: "SQL (Advanced)", org: "HackerRank", year: "2024" },
  { name: "Google Data Analytics Specialization", org: "Google", year: "2023" },
  { name: "Data Analysis with R Programming", org: "Google", year: "2023" },
  { name: "Crash Course on Python", org: "Google", year: "2023" },
  { name: "JLPT N5 (Japanese)", org: "Japan Foundation", year: "2024" },
];

export const languages = ["English", "Tamil", "Telugu", "Hindi", "Japanese (JLPT N5)"];

export const nav: Link[] = [
  { label: "Work", href: "#work" },
  { label: "Demo", href: "#demo" },
  { label: "Stack", href: "#stack" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];
