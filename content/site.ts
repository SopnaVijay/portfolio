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
    "AI Engineer, agentic systems. I architect agentic AI workflows from scratch to production, working close to clients and business workflows, with a grounding in finance and a focus on reliability and measurable outcomes.",
  email: "sopna10.tech@gmail.com",
  linkedin: "https://www.linkedin.com/in/sopna-vijay-a26232250/",
  github: "https://github.com/SopnaVijay",
  topmate: "https://topmate.io/sopna_v",
  resume: "/resume.pdf",
  availability: {
    statement:
      "I'm open to AI Engineer roles in Dubai and across the UAE (with visa sponsorship), and to fully remote roles.",
  },
} as const;

export const hero = {
  role: "AI Engineer · Agentic Systems",
  sub: "I turn business workflows into agentic AI systems, from the first architecture sketch to production. Working close to clients and grounded in finance, I start from the workflow that drives the outcome, then use AI to connect the data, tools and people around it. My bar is simple: it holds up in production, and it measurably moves the result. And I love walking people through how it all works.",
  trace: [
    { kind: "in", text: 'msg  "what\'s due on my plate this week?"' },
    { kind: "step", text: "check   input validated ✓" },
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

/** Start of full-time AI engineering work. The proof strip counts from here. */
const careerStart = { year: 2025, month: 6 };

/** Whole half-years since careerStart, e.g. "1.5 yrs". Recomputed whenever the page regenerates (daily). */
function experienceLabel(now = new Date()): string {
  const months = (now.getFullYear() - careerStart.year) * 12 + (now.getMonth() + 1 - careerStart.month);
  if (months < 12) return `${Math.max(months, 1)} mos`;
  const years = Math.floor(months / 6) / 2;
  return `${years} ${years === 1 ? "yr" : "yrs"}`;
}

export const proof: Proof[] = [
  {
    // A getter, so it's computed at render time, not once when the module loads.
    get value() {
      return experienceLabel();
    },
    label: "building production AI agents (since June 2025)",
  },
  {
    value: "3",
    label: "AI agents in production (WhatsApp, meetings, multi-agent insights), plus a client app backend shipped",
  },
  {
    value: "LangGraph · MCP",
    label: "LangChain · FastAPI · vector search · cloud ML",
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
 * Case studies show design decisions (what was chosen and why) instead of
 * architecture diagrams, so no system layout of employer work is published.
 */
export type Decision = { title: string; why: string };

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
  /** Three key decisions and the reasoning behind each. */
  decisions: Decision[];
  stack: string[];
  evaluation: Line[];
  outcome: Line[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: "whatsapp-agent",
    name: "WhatsApp Agent",
    tagline: "A business platform's tasks, projects and research, available inside WhatsApp.",
    status: "Production",
    role: "Sole owner, end to end: architecture, build, deployment, maintenance",
    period: "2026 – present",
    problem:
      "The team's tasks, projects and research lived in a web platform, but their conversations happened on WhatsApp. Every question meant leaving the chat to go and look something up.",
    built: [
      "An ambient agent that brings the platform into WhatsApp, taken from proof of concept to a live multi-channel deployment.",
      "LLM intent routing that sends each message to the right tool: tasks, projects or research.",
      "Multimodal message handling, so the agent works with media as well as text.",
      "Memory for both the current conversation and longer-term context.",
      "Input validation and abuse protection on every incoming message.",
    ],
    decisions: [
      {
        title: "One router, many tools",
        why: "Every message passes through a single intent classifier that picks the tool. Adding a capability means adding a tool, not rewriting the agent.",
      },
      {
        title: "Two-tier memory",
        why: "Long-term context lives in vector search; the live conversation sits in a fast in-memory cache. Each turn stays quick without forgetting what came before.",
      },
      {
        title: "Tiered provider fallback",
        why: "Any LLM call can fall back to another provider, so one provider's outage never takes the agent down.",
      },
    ],
    stack: ["Python", "LLM intent routing", "Vector search", "In-memory session cache", "Webhooks", "Multi-provider LLM fallback", "CI"],
    evaluation: [
      "A comprehensive automated CI gate that every change has to pass before it ships.",
      "Hardened the edges that break messaging agents in production, with input validation and abuse protection at ingress.",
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
      "Calendar integration that picks up meetings and matches each one to its transcript.",
      "An LLM pipeline that produces structured summaries, key discussion points, decisions and action items.",
      "Structured reports generated and stored automatically, with the summary sent to attendees.",
      "Task extraction, synced to the team's task tools.",
    ],
    decisions: [
      {
        title: "Format chosen by meeting type",
        why: "A quick check-in and a planning session need different summaries. Forcing one rich template on every meeting produced noise.",
      },
      {
        title: "De-duplicate before syncing tasks",
        why: "The same action item often comes up more than once in a meeting. Removing duplicates before sync keeps the team's task list clean.",
      },
      {
        title: "Never a blank summary",
        why: "A multi-provider fallback chain sits behind the pipeline, so a provider outage delays a summary instead of producing an empty one.",
      },
    ],
    stack: ["Python", "LangChain", "FastAPI", "Cloud ML platform", "SQL", "Structured outputs"],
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
    tagline: "A multi-agent pipeline that writes domain-specific insights for a financial services platform.",
    status: "Production",
    role: "Pipeline developer: agents, prompts, reliability fixes",
    period: "2025 – present",
    problem:
      "A financial services platform needed regular, accurate insights across many categories of data, written to the tone and standards its domain requires.",
    built: [
      "A multi-agent pipeline with specialist agents for different kinds of analysis.",
      "Workflows that turn structured data into insights, periodic snapshots and signal detection.",
      "Prompt templates tuned for the tone and wording expected in domain-specific advisory content.",
    ],
    decisions: [
      {
        title: "Specialists over one big prompt",
        why: "Each agent owns one kind of analysis, so its prompt stays focused and it can be tested on its own.",
      },
      {
        title: "Score and de-duplicate before writing",
        why: "Candidate insights are scored and de-duplicated before the final synthesis pass, so the output isn't repetitive or low-value.",
      },
      {
        title: "Templates per category",
        why: "Different categories of data need different tone and framing, so each gets its own template instead of one generic prompt.",
      },
    ],
    stack: ["Python", "LangGraph", "LangChain", "LLMs", "SQL", "Vector search", "Knowledge graphs"],
    evaluation: [
      "Diagnosed and fixed the failure modes that matter in multi-agent pipelines: timeouts, scoring miscalibration, deduplication failures and synthesis-pass issues.",
      "Iterated prompts against the domain's content standards for tone, category fit and wording.",
      todo("How is output quality judged? e.g. a review rubric with advisors, golden examples, or an LLM-as-judge check."),
    ],
    outcome: [
      "More accurate and reliable insight output after the pipeline fixes.",
      todo("Quantify if you can: e.g. reduction in duplicate insights, or the timeout rate before/after."),
    ],
  },
  {
    id: "research-automation-agent",
    name: "Research Automation Agent",
    tagline: "Browser automation exposed as MCP tools, so an LLM agent can run research workflows.",
    status: "Built",
    role: "Designed and built the MCP tool layer and the browser automation behind it",
    period: todo("Dates"),
    problem:
      "Company research on a web-based data platform was done by hand: search, open each profile, copy the details into notes. It was slow and repetitive, and the results depended on who did it.",
    built: [
      "Browser automation with Playwright, wrapped in an MCP (Model Context Protocol) server so any MCP-capable LLM agent can call it as tools.",
      "A small set of typed tools (search, open a profile, extract key fields) with clear input and output schemas.",
      "Structured results instead of raw page text, so the agent's output can go straight into notes or downstream pipelines.",
    ],
    decisions: [
      {
        title: "A few typed tools, not one big one",
        why: "Small, well-described tools with schemas make the agent's tool choice more reliable than a single do-everything tool.",
      },
      {
        title: "Browser details stay behind the server",
        why: "Page navigation lives behind the MCP boundary, so the agent reasons about research steps, not about web pages.",
      },
      {
        title: "MCP for reuse",
        why: "Because the tools speak a standard protocol, any MCP-capable agent can use them without changes.",
      },
    ],
    stack: ["Python", "Playwright", "MCP", "LLM agents", "Structured outputs"],
    evaluation: [
      "Typed schemas on every tool's input and output, so a bad call fails clearly instead of returning wrong data.",
      "Tested each tool end to end against real research tasks before connecting it to the agent, then tested the agent's full research flow.",
      todo("Add a success rate if you have one, e.g. completed research runs out of N, or how selector breaks are detected."),
    ],
    outcome: [
      "Company lookups that used to be manual clicking and copying can now be run by asking the agent, with consistent, structured results.",
      todo("Add time saved per research task, or number of runs."),
    ],
  },
];

/** Shorter "also built" entries: real work that doesn't need a full case study. */
export type AlsoBuilt = { name: string; what: string; stack: string[]; period: string; link?: Link };

export const alsoBuilt: AlsoBuilt[] = [
  {
    // Unreleased work: kept to two lines on purpose. Promote to a case study once it ships.
    name: "Data enrichment agent",
    what: "An LLM pipeline that normalises, validates and enriches incoming records, with schema-validated structured outputs.",
    stack: ["Python", "LLMs", "Structured outputs"],
    period: "In development",
  },
  {
    name: "Client app backend",
    what: "Delivered for a client and shipped to production: REST APIs for core features, OTP login, cloud storage for media, plus API docs and Postman test coverage.",
    stack: ["Node.js", "Express", "Twilio", "Postman"],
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
    "A simulated run of the agent's decision path: validate, route, call tools, remember, respond. Pick a message and step through it.",
  disclaimer: "Simulation with fictional data. It runs in your browser, with no backend, no LLM calls and no real systems.",
  scenarios: [
    {
      id: "tasks",
      label: "What's on my plate?",
      user: "What's due on my plate this week?",
      steps: [
        { kind: "guard", label: "Input validated", detail: "Message accepted" },
        { kind: "llm", label: "Intent → tasks.list", detail: "LLM classifier routes to the Tasks tool" },
        { kind: "tool", label: "tasks.search()", detail: "owner = me · due ≤ Friday" },
        { kind: "store", label: "Session cache", detail: "Recent conversation context loaded" },
        { kind: "ok", label: "Reply composed", detail: "Primary LLM provider answered" },
      ],
      reply:
        "You have 3 things due this week:\n1. Review the launch checklist (Wed)\n2. Send notes from the Orbit kickoff (Thu)\n3. Comment on the Q3 roadmap draft (Fri)",
    },
    {
      id: "project",
      label: "Project status",
      user: "Where are we on Project Orbit?",
      steps: [
        { kind: "guard", label: "Input validated", detail: "Message accepted" },
        { kind: "llm", label: "Intent → projects.lookup", detail: "Entity: “Project Orbit”" },
        { kind: "tool", label: "projects.get()", detail: "Stage, owner, last activity" },
        { kind: "store", label: "Vector memory", detail: "Similar past notes retrieved for context" },
        { kind: "ok", label: "Reply composed", detail: "Grounded in tool output only" },
      ],
      reply:
        "Project Orbit is in the build phase. Owner: Priya. Last activity was 2 days ago: kickoff notes added. Next step: design review on Thursday.",
    },
    {
      id: "fallback",
      label: "Provider outage",
      user: "Summarise this week's research on renewable energy",
      steps: [
        { kind: "guard", label: "Input validated", detail: "Message accepted" },
        { kind: "llm", label: "Intent → research.summarise", detail: "Topic: renewable energy · range: 7 days" },
        { kind: "tool", label: "research.search()", detail: "4 notes found" },
        { kind: "warn", label: "Primary LLM timed out", detail: "Fallback chain engaged → tier 2 provider" },
        { kind: "ok", label: "Reply composed", detail: "User never sees the outage" },
      ],
      reply:
        "4 notes this week on renewable energy. Main themes: grid storage, offshore wind and green hydrogen. Want the full notes?",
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
    place: "Remote · San Francisco-based company",
    points: [
      "Design, ship and own production AI agents end to end: conversational, meeting automation, multi-agent insights and data enrichment.",
      "Real-time cloud deployments with multi-turn dialogue, RAG and context management.",
      "Work fully remotely from India with a San Francisco-based team, across time zones.",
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
    points: [
      "Worked on the agent layer of AI automation tools that helped companies and colleges manage their data within the application.",
    ],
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

// No public link exists for the paper. Add `link` here if one is published later.
export const paper: { title: string; venue: string; date: string; link?: string } = {
  title: "The Future of Hiring: AI-Powered Interviews for Smarter Candidate Evaluation",
  venue: "MRIET 2025",
  date: "April 2025",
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
