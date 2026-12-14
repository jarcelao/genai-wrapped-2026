# 2026 GenAI Wrapped for FDEs — 12-Card Storyboard

> **Format:** 12 cards (11 data story cards + 1 interactive archetype quiz finale)  
> **Rule:** One hero number or chart + one sharp FDE takeaway per card. Supporting citations live in an optional Receipts drawer.

---

## Act I — The Hook
### Card 1: "February 6, 2026."
* **Hero Visual:** Two crossing trend lines on OpenRouter (Agentic vs. Human tokens, Dec 2025 → Nov 2026).
* **Hero Metric:** **19% → 79%** of OpenRouter tokens from agentic API keys (overtake date: **Feb 6, 2026**).
* **The 1 Takeaway:** You stopped building for chat windows and started feeding autonomous loops (**86.2k tokens/req**, **112 turns**, **94:1 input:output**).

---

## Act II — The Economics & Model Mirage
### Card 2: "25 Days."
* **Hero Metric:** **25 days** median #1 reign on the Artificial Analysis Intelligence Index (down from **150 days** in 2025).
* **Supporting Beat:** **82%** of OpenRouter tokens ran on models <3 months old—yet holding #1 gave labs **zero extra market-share premium**.
* **The 1 Takeaway:** Chasing Monday's leaderboard winner was a mirage; routing architecture beat model loyalty.

### Card 3: "The 84% Drop You Built Yourself."
* **Hero Visual:** Waterfall decomposition of the **-84%** blended price drop ($0.88 → $0.14 per 1M paid tokens).
* **Breakdown:** Prompt caching (**-33 pp**, hitting **91%** on agent loops) + open-weight shift (**-28 pp**) + input-heavy mix (**-16 pp**) vs. cheaper successor list prices (**-3 pp**).
* **The 1 Takeaway:** Model labs didn't give you 84% savings—your caching and routing engineering did.

### Card 4: "The Tax You Couldn't See."
* **Hero Metric:** **59%** of agentic output tokens were hidden **reasoning tokens**.
* **Supporting Visual:** Cost-per-finished-task spread (**>100×**: $0.06 to $7.63; 20h coding eval: GPT-6 Astra **$1,030** @ 65.5% vs. Opus 5.5 **$99** @ 62.3%).
* **The 1 Takeaway:** $/1M tokens lied to you; the only unit metric that survived 2026 was cost per finished task.

### Card 5: "Volume Went Open. Spend Stayed Closed."
* **Hero Visual:** Opposing split bars—Open-weight **78% of OpenRouter tokens** (62% on Vercel) vs. Closed labs **86% of enterprise API spend** (Anthropic 55% + OpenAI 31%).
* **Supporting Note:** US inference hosts captured **96¢ of every $1** spent on Chinese open-weight models.
* **The 1 Takeaway:** 2026 split into two distinct markets: open-weight workhorses for massive volume, frontier closed models for the high-stakes reliability tail.

---

## Act III — The FDE Craft Inversion
### Card 6: "0 of 11."
* **Hero Metric:** **0 / 11** production coding harnesses (~4M LoC) import a general-purpose agent framework.
* **Supporting Visual:** Adoption checklist inside real harnesses—hand-rolled async `while` loop, **`SKILL.md` (9/11)**, **MCP (8/11)**, **`CLAUDE.md` (45.4%) / `AGENTS.md` (40.6%)** kept as a ~100-line map.
* **The 1 Takeaway:** The heavy chain/DAG era blinked; the winning runtime was a clean loop plus progressive-disclosure context.

### Card 7: "Addition by Subtraction."
* **Hero Visual:** Before/After comparison on Vercel's `d0` agent (**80% of custom tools deleted → 100% success, 3.5× faster**).
* **Supporting Metric:** Exposing MCP tools via sandboxed code execution cut upfront schema tokens **-98.7%** (150k → 2k) across 10k+ MCP servers / 5B+ SDK downloads.
* **The 1 Takeaway:** Stop hand-feeding 50 JSON tool schemas—give the model bash/code in a sandbox (and lock down the 16 new attack surfaces).

### Card 8: "Classic RAG Died. Retrieval Didn't."
* **Hero Visual:** 3-rung accuracy ladder on 54k enterprise pages (FinanceBench): Classic 1-shot RAG (**78.0%**) → Agentic Grep (**84.7%**) → **Agentic Hybrid RAG (88.7%)**.
* **Supporting Contrast:** **0/11** code harnesses embed repos, and `grep` beat vectors **10/10** on memory haystacks—yet subagent grep lost **65.2% vs. 46.2%** on SWE-QA because **41.8%** of failures died silently at the subagent handoff.
* **The 1 Takeaway:** Single-shot vector RAG is dead, but hybrid retrieval inside a single agent loop still beats blind subagent grep at scale.

### Card 9: "0.0% From Swarms."
* **Hero Metric:** **0.0%** mean net gain from multi-agent orchestration across 260 controlled configs (*Nature MI* 2026; degraded **every** SWE-bench Verified variant).
* **Supporting Contrast:** **59%** of prod agent calls still make just 1 service call; **60%** of orgs cite multi-agent state degradation as their #1 pain.
* **The 1 Takeaway:** Until your single loop hits a hard ceiling, adding agents multiplies state corruption faster than intelligence.

---

## Act IV — Where the Bottleneck Moved
### Card 10: "Write Time Halved. Review Time 4×'d."
* **Hero Metric:** **+441.5%** median time in PR review (Faros AI, 22k devs).
* **Supporting Contrast:** **>40%** of GitHub PRs started with an agent draft (**~70%** AI-authored merged code in DX), yet METR's frontier reliability drops from **12h (50% success)** to **1h 10m (80% success)**.
* **The 1 Takeaway:** Coding agents solved typing, not trust—human review and verification became the new throughput wall (**172 hrs/yr** lost waiting on review + CI).

### Card 11: "82% Never Left Pilot—And None of the Walls Were Model IQ."
* **Hero Visual:** Ranked non-model blocker bars (**78%** integration & data readiness, **66%** security & governance, **60%** of Feb LLM errors from rate limits, **2.5×** budget overruns) against **82%** ungraduated 2024 initiatives.
* **The 1 Takeaway:** In 2026, models cleared the bar—enterprise plumbing, compliance gates, and bursty loop capacity didn't.

---

## Act V — The Identity Climax (Interactive Mini-Quiz)
### Card 12: "Your 2026 FDE Archetype"
* **Structure:** 4 rapid-fire engineering trade-off questions (live/interactive or presenter "show of hands" toggle) resolving into one of 4 shareable Archetype cards.

#### Quiz Questions
1. **Monday SOTA Drop:** *A new #1 model tops the Index by 2 points on Monday morning. What's your move?*
   - A) Swap the default route to see if it sticks *(Unit-Economics Router)*
   - B) Hold—run your 50-case CI trajectory suite first *(Eval & Guardrail Zealot)*
   - C) Ignore it—your 91%-cached loop + `AGENTS.md` already ships cleanly *(Harness Minimalist)*
   - D) Won't clear infosec review for 6 months anyway *(Enterprise Plumber)*
2. **The 120k-Token Crisis:** *Your agent is choking on context before step 1. What do you delete first?*
   - A) 80% of the custom tools—give it bash in a sandbox *(Harness Minimalist)*
   - B) Uncached history + move routine calls to DeepSeek Flash *(Unit-Economics Router)*
   - C) Unverified subagent handoffs—add deterministic step gates *(Eval & Guardrail Zealot)*
   - D) Stale indexed docs—fix source permissions and hybrid chunking *(Enterprise Plumber)*
3. **The Eval Confession (weaving in the 9% vs. 55% prod eval stat):** *Be honest: how did you verify your agent worked in prod?*
   - A) Automated trajectory evals wired into CI/CD *(the 9%!)* *(Eval & Guardrail Zealot)*
   - B) Tracing + cost-per-finished-task dashboards *(Unit-Economics Router)*
   - C) Tight `git` worktree tests + `AGENTS.md` invariants *(Harness Minimalist)*
   - D) Manual Slack spot checks + human approval before writes *(the 55% / HITL)* *(Enterprise Plumber)*
4. **The 3 PM Outage:** *Why did your team actually get paged in 2026?*
   - A) Runaway ReAct loop hit provider rate limits *(60% of Feb errors)* *(Enterprise Plumber)*
   - B) 2.5× token bill spike from hidden reasoning loops *(Unit-Economics Router)*
   - C) A silent hallucination slipped past spot-check review *(Eval & Guardrail Zealot)*
   - D) Upstream framework upgrade broke tool schemas *(Harness Minimalist)*

#### The 4 FDE Archetypes
1. **The Harness Minimalist** — *Allergic to bloat. Ripped out the chain framework, deleted 80% of tools, shipped a 90-line `while` loop with `grep` and a bash sandbox.*
2. **The Unit-Economics Router** — *Treats tokens like cloud egress. Hit 91% cache rates, routed grunt work to DeepSeek Flash, and reserved Opus for the hard 5%.*
3. **The Eval & Guardrail Zealot** — *One of the rare 9% running CI trajectory evals. Knows 50% time horizons lie and refuses to ship without deterministic gates.*
4. **The Enterprise Plumber** — *Knows model IQ stopped being the blocker. Spent 2026 taming legacy APIs, RBAC, compliance queues, and rate-limit backpressure.*
