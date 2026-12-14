export type ActThemeId = "act1" | "act2" | "act3" | "act4" | "act5";

export interface ActTheme {
  id: ActThemeId;
  actLabel: string;
  surfaceBg: string;
  surfaceContainer: string;
  surfaceElevated: string;
  accent: string;
  onAccent: string;
  secondaryAccent: string;
  onSecondaryAccent: string;
  mutedText: string;
  border: string;
}

export const ACT_THEMES: Record<ActThemeId, ActTheme> = {
  act1: {
    id: "act1",
    actLabel: "Act I: The Shift",
    surfaceBg: "#0D1F16",
    surfaceContainer: "#153224",
    surfaceElevated: "#1D4532",
    accent: "#D9FF54",
    onAccent: "#0D1F16",
    secondaryAccent: "#D0BCFF",
    onSecondaryAccent: "#1D1133",
    mutedText: "#A6C9B3",
    border: "rgba(217, 255, 84, 0.24)",
  },
  act2: {
    id: "act2",
    actLabel: "Act II: Economics",
    surfaceBg: "#141024",
    surfaceContainer: "#1F1938",
    surfaceElevated: "#2B234D",
    accent: "#D0BCFF",
    onAccent: "#190F2E",
    secondaryAccent: "#FFB4A9",
    onSecondaryAccent: "#2E0E0A",
    mutedText: "#B9AED6",
    border: "rgba(208, 188, 255, 0.24)",
  },
  act3: {
    id: "act3",
    actLabel: "Act III: Harness Craft",
    surfaceBg: "#0D1F16",
    surfaceContainer: "#153224",
    surfaceElevated: "#1D4532",
    accent: "#7BF1A8",
    onAccent: "#072013",
    secondaryAccent: "#D9FF54",
    onSecondaryAccent: "#0D1F16",
    mutedText: "#A6C9B3",
    border: "rgba(123, 241, 168, 0.24)",
  },
  act4: {
    id: "act4",
    actLabel: "Act IV: Bottlenecks",
    surfaceBg: "#1C1410",
    surfaceContainer: "#2B1F19",
    surfaceElevated: "#3B2B23",
    accent: "#FFB77C",
    onAccent: "#291202",
    secondaryAccent: "#7BF1A8",
    onSecondaryAccent: "#072013",
    mutedText: "#D4BEB2",
    border: "rgba(255, 183, 124, 0.24)",
  },
  act5: {
    id: "act5",
    actLabel: "Act V: Archetype",
    surfaceBg: "#0E1528",
    surfaceContainer: "#16213E",
    surfaceElevated: "#203057",
    accent: "#7CE8FF",
    onAccent: "#061926",
    secondaryAccent: "#D9FF54",
    onSecondaryAccent: "#0D1F16",
    mutedText: "#AFC2E3",
    border: "rgba(124, 232, 255, 0.26)",
  },
};

export interface ReceiptItem {
  source: string;
  url: string;
  detail: string;
}

export interface WrappedCardData {
  id: number;
  slug: string;
  act: ActThemeId;
  title: string;
  heroStat: string;
  takeaway: string;
  receipts: ReceiptItem[];
}

export const WRAPPED_CARDS: WrappedCardData[] = [
  {
    id: 1,
    slug: "feb-6-takeover",
    act: "act1",
    title: "February 6, 2026",
    heroStat: "19% → 79%",
    takeaway:
      "Agent keys overtook human keys in February and kept climbing all year.",
    receipts: [
      {
        source: "OpenRouter State of AI 2026",
        url: "https://openrouter.ai/state-of-ai/2026",
        detail:
          "3.13 quadrillion tokens & 209B requests (Dec 2025–Nov 2026). Agentic keys crossed human keys on Feb 6, 2026, averaging 86,200 tokens/req (24× human), 112 turns, 80% tool-use, and 94:1 input-to-output ratio.",
      },
      {
        source: "Vercel AI Gateway Production Index",
        url: "https://vercel.com/blog/the-state-of-production-ai-in-2026",
        detail:
          "By November 2026, agents accounted for nearly 9 in 10 dollars spent on Vercel AI Gateway.",
      },
    ],
  },
  {
    id: 2,
    slug: "25-days-sota",
    act: "act2",
    title: "Top models lasted weeks",
    heroStat: "150d → 25d",
    takeaway:
      "Holding #1 on benchmarks brought zero extra share, and 82% of Oct traffic hit models under 3 months old.",
    receipts: [
      {
        source: "Benchmark Almanac",
        url: "https://www.benchmarkalmanac.com/insights/frontier/",
        detail:
          "2026 median #1 reigns: AA Intelligence Index 25d (vs 150d in '25), LMArena Text 29d (vs 40d), Epoch Capabilities 42d (vs 55d), Self-Reported 22d (vs 56d).",
      },
      {
        source: "Zhang & Xu (arXiv:2612.00902)",
        url: "https://arxiv.org/html/2612.00902",
        detail:
          "Daily AA captures (2024–Nov 2026) show typical frontier advances equal ~6 weeks of trend progress; OpenRouter share responds smoothly to quality/price with no first-place premium. Caveat: index re-basing inflated raw 2026 turnover counts.",
      },
      {
        source: "OpenRouter State of AI 2026",
        url: "https://openrouter.ai/state-of-ai/2026",
        detail:
          "82% of Oct 2026 tokens went to models <3 months old (43% <1 month; >6 months fell to 6%).",
      },
    ],
  },
  {
    id: 3,
    slug: "84-percent-drop",
    act: "act2",
    title: "You built the price drop",
    heroStat: "-84%",
    takeaway:
      "Prompt caching (-33 pp) and open-weight routing (-28 pp) outweighed vendor list cuts by 20×.",
    receipts: [
      {
        source: "OpenRouter State of AI 2026 (Shapley Decomposition)",
        url: "https://openrouter.ai/state-of-ai/2026",
        detail:
          "Blended price per 1M paid tokens fell $0.88 → $0.14 (Jan–Nov 2026). Shapley attribution: Prompt caching (-33 pp; paid input cached share jumped 28%→85%), open-weight shift (-28 pp), input-heavy agent mix (-16 pp), cheaper successor list prices (-3 pp). Agentic cache hit rate hit 91%.",
      },
      {
        source: "Epoch AI — The Plunging Price of Thought",
        url: "https://epoch.ai/publications/the-plunging-price-of-thought",
        detail:
          "Fixed-capability inference costs fell ~47% per quarter (13×/year) since 2023, and 66%/quarter (75×/yr) right after SOTA debut.",
      },
    ],
  },
  {
    id: 4,
    slug: "hidden-reasoning-tax",
    act: "act2",
    title: "The hidden reasoning bill",
    heroStat: "59%",
    takeaway:
      "Per-token pricing hid a 100× cost spread per task, pushing top startups to route across 19 models.",
    receipts: [
      {
        source: "OpenRouter State of AI 2026",
        url: "https://openrouter.ai/state-of-ai/2026",
        detail:
          "Output tokens per agentic request doubled Dec→Oct, with reasoning tokens making up 59% of output. Top-decile startups routed across 19 models/8 labs/mo (enterprises: 18); ~60% used a hub-and-spoke topology.",
      },
      {
        source: "Artificial Analysis via kachar.dev",
        url: "https://kachar.dev/blog/state-of-ai-2026-for-people-who-ship",
        detail:
          "Cost per AA Intelligence Index task spanned >100× ($0.06 to $7.63). On a 20-hour coding benchmark, GPT-6 Astra scored 65.5% at $1,030/attempt vs Claude Opus 5.5 at 62.3% for $99/attempt.",
      },
    ],
  },
  {
    id: 5,
    slug: "open-tokens-closed-dollars",
    act: "act2",
    title: "Open tokens, closed spend",
    heroStat: "78% / 86%",
    takeaway:
      "Open-weight models handled most inference volume while Anthropic and OpenAI kept 86% of enterprise API spend.",
    receipts: [
      {
        source: "OpenRouter State of AI 2026",
        url: "https://openrouter.ai/state-of-ai/2026",
        detail:
          "Open-weight reached 78% of tokens (Nov 23) up from 31% (Dec '25), while closed labs kept ~75% of spend. DeepSeek V4.1 Flash 1017 + V4.1 Flash handled >1/3 of all tokens; Meta Llama fell <0.1%.",
      },
      {
        source: "Menlo Ventures — 2026 State of Enterprise AI",
        url: "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/",
        detail:
          "$177B enterprise AI spend survey: Anthropic (55%) + OpenAI (31%) captured 86% of enterprise LLM API spend. Open-source held 19% of enterprise tokens but 4% of spend ($0.13/M vs $0.70/M).",
      },
      {
        source: "Vercel — State of Production AI 2026",
        url: "https://vercel.com/blog/the-state-of-production-ai-in-2026",
        detail:
          "Open-weight hit 62% of AI Gateway tokens and 30.7% of spend; US inference providers captured 96¢ of every $1 spent on Chinese open-weight models.",
      },
    ],
  },
  {
    id: 6,
    slug: "zero-of-eleven",
    act: "act3",
    title: "Frameworks skipped in prod",
    heroStat: "0 / 11",
    takeaway:
      "Every audited coding harness ran on a plain async loop, a Markdown repo map, and zero agent frameworks.",
    receipts: [
      {
        source: "Darrigol — Harness Engineering Audit (arXiv:2609.00006)",
        url: "https://arxiv.org/html/2609.00006",
        detail:
          "Source-code anatomy of 11 harnesses (~4M LoC: Claude Code, Codex CLI, Gemini CLI, Mistral Vibe, OpenHands, Aider, Mini-SWE-Agent, Hermes, Pi, OpenCode, OpenClaw): 0/11 import LangChain/LangGraph/AutoGen; 9/11 adopt SKILL.md; 8/11 adopt MCP; 6/11 ACP.",
      },
      {
        source: "Galster et al. (ACM 2026) & OpenAI Harness Engineering",
        url: "https://openai.com/index/harness-engineering/",
        detail:
          "Across 2,926 repos, CLAUDE.md (45.4%) and AGENTS.md (40.6%) dominate configuration. OpenAI shipped ~1M LoC across ~1,500 PRs with Codex using a ~100-line AGENTS.md table of contents pointing to versioned docs/.",
      },
    ],
  },
  {
    id: 7,
    slug: "addition-by-subtraction",
    act: "act3",
    title: "Fewer tools, higher pass rate",
    heroStat: "-80%",
    takeaway:
      "Deleting bespoke tool schemas in favor of sandboxed bash lifted task success to 100% and cut latency 3.5×.",
    receipts: [
      {
        source: "Vercel — We Removed 80% of Our Agent's Tools",
        url: "https://vercel.com/blog/we-removed-80-percent-of-our-agents-tools",
        detail:
          "Replacing specialized text-to-SQL tools with a single sandboxed bash/filesystem tool lifted success 80%→100%, cut latency 3.5× (274.8s→77.4s), tokens -37%, and steps -42% (requires clean semantic docs).",
      },
      {
        source: "Anthropic Code Execution with MCP & MCP Turns Two",
        url: "https://www.anthropic.com/research/code-execution-with-mcp",
        detail:
          "MCP reached 10,000+ public servers and 5B+ SDK downloads (action tools jumped 27%→65%). Presenting MCP servers as code APIs cut upfront tokens 150k→2k (-98.7%). CE-MCP study (arXiv:2602.15945) warns of 16 MAESTRO attack classes needing sandbox isolation.",
      },
    ],
  },
  {
    id: 8,
    slug: "hybrid-retrieval-truth",
    act: "act3",
    title: "Hybrid retrieval took the crown",
    heroStat: "88.7%",
    takeaway:
      "Single-shot vector RAG fell behind, while pairing pre-indexed search with an agent loop beat pure grep.",
    receipts: [
      {
        source: "Zenodo 24043607 — FinanceBench (150 Qs, 54k pages)",
        url: "https://zenodo.org/records/24043607/files/paper.pdf",
        detail:
          "Using qwen3.6-27b on identical markdown: Classic 1-shot RAG 78.0% (117/150, 9.7s, $2.08) < Agentic Grep 84.7% (127/150, 12.5s, $3.84) < Agentic Hybrid RAG 88.7% (133/150, 8.7s, $2.95).",
      },
      {
        source: "SWE-QA & LongMemEval-S Studies (2026)",
        url: "https://arxiv.org/html/2608.01507",
        detail:
          "On LongMemEval-S (arXiv:2605.15184), inline grep beat inline vector 10/10 times. Yet on SWE-QA repo QA, pre-indexed semantic search beat subagent grep 65.2% vs 46.2% (<half cost) because 41.8% of subagent failures occurred silently at the planner-subagent handoff.",
      },
    ],
  },
  {
    id: 9,
    slug: "zero-from-swarms",
    act: "act3",
    title: "Multi-agent swarms stalled",
    heroStat: "0.0%",
    takeaway:
      "Across 260 controlled configs, extra agents averaged zero net gain and hurt every SWE-bench variant.",
    receipts: [
      {
        source: "Kim et al. — Nature Machine Intelligence (2026)",
        url: "https://www.nature.com/articles/s42256-026-01268-y.pdf",
        detail:
          "260 configurations across 6 benchmarks: mean MAS gain = 0.0% (-70% PlanCraft to +80.8% Finance Agent). Every multi-agent variant degraded SWE-bench Verified (-1.3% to -12.8%). Above ~45% single-agent baseline, extra agents amplify errors.",
      },
      {
        source: "Datadog & Alibaba Cloud 2026 Surveys",
        url: "https://www.datadoghq.com/state-of-ai-engineering/",
        detail:
          "59% of prod agentic requests on Datadog make 1 service call (18% >=3). In Alibaba's survey (n=1,906), 60% cite state/context degradation during multi-agent collaboration as #1 pain. In Zenodo 22957164, single-agent hit 94.44% vs LLM-orchestrated MAS 74.44%.",
      },
    ],
  },
  {
    id: 10,
    slug: "review-bottleneck",
    act: "act4",
    title: "Code got faster. Reviews didn't.",
    heroStat: "+441.5%",
    takeaway:
      "Median PR review time quadrupled, and 80% task reliability shrank from 12 hours down to 70 minutes.",
    receipts: [
      {
        source: "Faros AI 2026 & GitHub Octoverse 2026",
        url: "https://pages.faros.ai/hubfs/AI%5FEngineering%5FReport%5F2026%5FThe%5FAcceleration%5FWhiplash%5FFaros.pdf",
        detail:
          "22k devs / 4k teams: +51.3% PR size, +59.7% files/PR, +156.6% wait to 1st review, +441.5% median review time, +31.3% unreviewed merges. GitHub Octoverse: >40% of Sept 2026 PRs (110M) started with an agent draft.",
      },
      {
        source: "Atlassian/DX SDLC Index & METR Time Horizon 1.1",
        url: "https://metr.org/time-horizons/",
        detail:
          "Atlassian/DX (340k+ devs): AI-authored merged code rose 49%→70%, code survival fell 80%→68%, 172 hrs/yr lost waiting on review + CI. METR TH1.1: Opus 4.6 hits 12h at 50% success vs 1h 10m at 80% success (GPT-5.4: 5.7h vs 54m).",
      },
    ],
  },
  {
    id: 11,
    slug: "82-percent-stalled",
    act: "act4",
    title: "Still stuck in pilot",
    heroStat: "82%",
    takeaway:
      "Integration work, security reviews, and rate-limit retry storms stalled four out of five enterprise initiatives.",
    receipts: [
      {
        source: "Prosigns, EY, Wing VC & McKinsey (2026)",
        url: "https://prosigns.io/docs/prosigns-state-of-enterprise-ai-2026.pdf",
        detail:
          "Strict prod bar (live users, owned infra, uptime owner): 82% ungraduated (47% killed), 12-mo median timeline. Top blockers: Integration & data readiness (EY 78%, Wing 50%/49%, Prosigns 38%) and Security/governance (McKinsey ~66%, Prosigns 31%).",
      },
      {
        source: "Datadog & Menlo Ventures (2026)",
        url: "https://www.datadoghq.com/state-of-ai-engineering/",
        detail:
          "Datadog live traces: exceeded rate limits = #1 LLM error (60% of Feb errors; ~8.4M in Mar) from ReAct retry storms. Menlo: enterprises planned 1.9× spend growth and actually spent 4.7× (2.5× budget overrun).",
      },
    ],
  },
];

export type ArchetypeId = "minimalist" | "router" | "zealot" | "plumber";

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: {
    label: string;
    archetype: ArchetypeId;
  }[];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "sota-drop",
    prompt: "A new #1 model beats the leaderboard by 2 points on Monday morning. What do you do?",
    options: [
      {
        label: "Add it as a fallback route, keep my 91%-cached daily driver",
        archetype: "router",
      },
      {
        label: "Run our 50-case CI trajectory evals before touching prod",
        archetype: "zealot",
      },
      {
        label: "Ignore it. My 90-line loop and AGENTS.md already work",
        archetype: "minimalist",
      },
      {
        label: "Wait six months for infosec to approve the new endpoint",
        archetype: "plumber",
      },
    ],
  },
  {
    id: "context-bloat",
    prompt: "Your agent burns 120k context tokens before step 1. What gets cut first?",
    options: [
      {
        label: "Remove 80% of the custom tools and give it sandboxed bash",
        archetype: "minimalist",
      },
      {
        label: "Route routine turns off to a cheaper Flash model",
        archetype: "router",
      },
      {
        label: "Strip unverified subagent handoffs and add step gates",
        archetype: "zealot",
      },
      {
        label: "Clean up stale chunks, source permissions, and retrieval",
        archetype: "plumber",
      },
    ],
  },
  {
    id: "eval-truth",
    prompt: "How did you actually know your agent worked in production?",
    options: [
      {
        label: "Automated trajectory evals wired into CI/CD",
        archetype: "zealot",
      },
      {
        label: "Step traces paired with cost-per-task dashboards",
        archetype: "router",
      },
      {
        label: "Ephemeral git worktree tests and repo checks",
        archetype: "minimalist",
      },
      {
        label: "Manual spot checks and human sign-off on every write",
        archetype: "plumber",
      },
    ],
  },
  {
    id: "page-3pm",
    prompt: "What actually paged your team at 3 PM?",
    options: [
      {
        label: "A runaway ReAct loop blew through provider rate limits",
        archetype: "plumber",
      },
      {
        label: "Hidden reasoning loops pushed spend 2.5× over budget",
        archetype: "router",
      },
      {
        label: "A confident hallucination slipped past spot-check review",
        archetype: "zealot",
      },
      {
        label: "An agent framework upgrade broke half our tool schemas",
        archetype: "minimalist",
      },
    ],
  },
];

export interface ArchetypeProfile {
  id: ArchetypeId;
  shortName: string;
  name: string;
  badgeTag: string;
  accent: string;
  onAccent: string;
  headline: string;
  summary: string;
  playbookRule: string;
  signatureStats: [string, string, string];
}

export const ARCHETYPE_PROFILES: Record<ArchetypeId, ArchetypeProfile> = {
  minimalist: {
    id: "minimalist",
    shortName: "Minimalist",
    name: "Harness Minimalist",
    badgeTag: "0 / 11 FRAMEWORKS",
    accent: "#D9FF54",
    onAccent: "#0D1F16",
    headline: "You deleted the framework and shipped a while loop.",
    summary:
      "You stripped out custom tool wrappers, gave the model sandboxed bash, and kept system rules in a 100-line AGENTS.md.",
    playbookRule: "Clean filesystems beat 40 brittle JSON schemas.",
    signatureStats: ["0/11 Frameworks", "-80% Tools", "100-Line Map"],
  },
  router: {
    id: "router",
    shortName: "Router",
    name: "Cost Router",
    badgeTag: "91% CACHE HIT",
    accent: "#D0BCFF",
    onAccent: "#1D1133",
    headline: "You tracked cost per finished task instead of $/1M tokens.",
    summary:
      "High-volume turns went to cached open-weight Flash models while frontier models handled only the hard tail.",
    playbookRule: "Prompt caching and smart routing beat chasing #1 leaderboards.",
    signatureStats: ["91% Cached", "-84% Blended $", "19 Models/Mo"],
  },
  zealot: {
    id: "zealot",
    shortName: "Eval",
    name: "Eval Engineer",
    badgeTag: "THE 9% CI CLUB",
    accent: "#7CE8FF",
    onAccent: "#061926",
    headline: "You put trajectory gates in CI before trusting autonomy.",
    summary:
      "While half the industry spot-checked Slack logs, you blocked unverified handoffs with automated eval suites.",
    playbookRule: "Teams running automated evals are twice as likely to hit 70% reliability.",
    signatureStats: ["9% CI/CD Evals", "2× Reliability", "80% Horizon"],
  },
  plumber: {
    id: "plumber",
    shortName: "Plumber",
    name: "Prod Plumber",
    badgeTag: "18% PROD SURVIVOR",
    accent: "#FFB77C",
    onAccent: "#291202",
    headline: "You fixed the unglamorous bottlenecks around the model.",
    summary:
      "You spent the year wiring legacy APIs, RBAC, and retry backoff while steering pilots through security review.",
    playbookRule: "Data readiness, quotas, and governance decide what reaches production.",
    signatureStats: ["78% Integration", "60% Rate-Limits", "12-Mo Prod Path"],
  },
};
