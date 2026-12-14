"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { RotateCcw, Zap } from "lucide-react";
import { ActTheme } from "@/data/wrapped-cards";
import {
  DiamondSquircle,
  ScallopShape,
  StarburstShape,
} from "./m3-shapes";

interface CardVisualProps {
  cardId: number;
  theme: ActTheme;
  instant?: boolean;
  card3Choice?: "labs" | "caching" | null;
  onCard3Pick?: (choice: "labs" | "caching" | null) => void;
}

function ScaleBar({
  pct,
  color,
  delay = 0,
  instant = false,
}: {
  pct: number;
  color: string;
  delay?: number;
  instant?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const skip = reduceMotion || instant;
  const target = Math.max(0.05, Math.min(1, pct / 100));

  return (
    <div className="h-4 w-full rounded-full bg-white/10 overflow-hidden">
      <motion.div
        className="h-full w-full rounded-full origin-left"
        style={{ backgroundColor: color }}
        initial={skip ? { scaleX: target } : { scaleX: 0.05 }}
        animate={{ scaleX: target }}
        transition={
          skip
            ? { duration: 0 }
            : { type: "spring", duration: 0.52, bounce: 0.14, delay }
        }
      />
    </div>
  );
}

export function CardVisual({
  cardId,
  theme,
  instant = false,
  card3Choice = null,
  onCard3Pick,
}: CardVisualProps) {
  const reduceMotion = useReducedMotion();
  const skip = reduceMotion || instant;

  const [costTab, setCostTab] = useState<"anatomy" | "eval">("anatomy");
  const [sandboxed, setSandboxed] = useState(true);

  switch (cardId) {
    case 1: {
      // Exact mathematical intersection at (92, 82) with expanded chart canvas
      return (
        <div className="flex flex-col justify-center gap-3 w-full">
          <div className="flex items-center justify-between text-xs font-sans font-semibold tracking-tight">
            <span className="font-bold" style={{ color: theme.accent }}>
              Agentic 19% → 79%
            </span>
            <span className="text-white/80">Human 81% → 21%</span>
          </div>

          <svg
            viewBox="0 0 320 190"
            className="w-full h-52 sm:h-56 overflow-visible"
            aria-label="Agentic vs human token share crossing on February 6, 2026"
          >
            <line
              x1="8"
              y1="82"
              x2="312"
              y2="82"
              stroke="rgba(255,255,255,0.12)"
              strokeDasharray="4 4"
            />
            <line
              x1="92"
              y1="14"
              x2="92"
              y2="156"
              stroke={theme.secondaryAccent}
              strokeOpacity="0.45"
              strokeDasharray="3 3"
            />
            {/* Both cubic segments share exact vertex (92, 82) */}
            <motion.path
              d="M 10 24 C 46 26, 68 58, 92 82 C 145 128, 225 142, 310 146"
              fill="none"
              stroke="rgba(255,255,255,0.38)"
              strokeWidth="3.5"
              strokeLinecap="round"
              initial={skip ? undefined : { pathLength: 0.15, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={skip ? { duration: 0 } : { duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
            />
            <motion.path
              d="M 10 140 C 46 138, 68 106, 92 82 C 145 36, 225 22, 310 18"
              fill="none"
              stroke={theme.accent}
              strokeWidth="5"
              strokeLinecap="round"
              initial={skip ? undefined : { pathLength: 0.15, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={skip ? { duration: 0 } : { duration: 0.72, ease: [0.23, 1, 0.32, 1] }}
            />
            <circle cx="92" cy="82" r="7" fill={theme.secondaryAccent} />
            <text
              x="10"
              y="178"
              fill="rgba(255,255,255,0.75)"
              fontSize="11"
              fontWeight="700"
              fontFamily="var(--font-jakarta)"
            >
              DEC &apos;25
            </text>
            <text
              x="92"
              y="178"
              textAnchor="middle"
              fill={theme.secondaryAccent}
              fontSize="11"
              fontFamily="var(--font-jakarta)"
              fontWeight="700"
            >
              FEB 6
            </text>
            <text
              x="310"
              y="178"
              textAnchor="end"
              fill="rgba(255,255,255,0.75)"
              fontSize="11"
              fontWeight="700"
              fontFamily="var(--font-jakarta)"
            >
              NOV &apos;26
            </text>
          </svg>
        </div>
      );
    }

    case 2: {
      // Larger Starburst + thick decay comparison filling vertical room
      return (
        <div className="flex flex-col justify-center gap-6 py-2">
          <div className="flex items-center gap-5">
            <motion.div
              initial={skip ? undefined : { scale: 0.92, rotate: -6 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={skip ? { duration: 0 } : { type: "spring", duration: 0.5, bounce: 0.24 }}
              className="relative w-36 h-36 shrink-0 flex items-center justify-center"
              style={{ color: theme.accent }}
            >
              <StarburstShape className="w-36 h-36" />
              <div className="absolute text-center" style={{ color: theme.onAccent }}>
                <div className="font-display font-black text-4xl leading-none">
                  25d
                </div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider mt-1">
                  2026 #1
                </div>
              </div>
            </motion.div>

            <div className="space-y-5 flex-1 min-w-0">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-white/75">2025 median</span>
                  <span className="font-display font-bold text-white/85 tracking-tight">
                    150d
                  </span>
                </div>
                <ScaleBar pct={100} color="rgba(255,255,255,0.28)" instant={instant} />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm font-bold">
                  <span style={{ color: theme.accent }}>2026 median</span>
                  <span
                    className="font-display font-bold tracking-tight"
                    style={{ color: theme.accent }}
                  >
                    25d
                  </span>
                </div>
                <ScaleBar pct={17} color={theme.accent} delay={0.08} instant={instant} />
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 3: {
      // Neutral Pre-Card Guess -> Revealed Shapley Breakdown
      const drivers = [
        { label: "Prompt Caching (28% → 85%)", pp: -33, pct: (33 / 84) * 100, highlight: false },
        { label: "Open-Weight Shift", pp: -28, pct: (28 / 84) * 100, highlight: false },
        { label: "Input-Heavy Loops (94:1)", pp: -16, pct: (16 / 84) * 100, highlight: false },
        { label: "Lab List-Price Cuts", pp: -3, pct: (3 / 84) * 100, highlight: true },
      ];

      if (!card3Choice) {
        return (
          <div className="flex flex-col justify-center gap-5 py-2">
            <div className="space-y-2">
              <div
                className="font-display font-black text-4xl sm:text-5xl leading-none"
                style={{ color: theme.accent }}
              >
                $0.88 → $0.14
              </div>
              <p className="text-base font-semibold text-white leading-snug">
                Blended token prices crashed 84% in 2026. What cut your bill the most?
              </p>
            </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => onCard3Pick?.("labs")}
              className="press-btn w-full rounded-2xl py-4 px-4 text-sm font-bold text-left cursor-pointer border border-white/15 bg-black/30 hover-lift"
            >
              Frontier labs cutting API list prices
            </button>
            <button
              type="button"
              onClick={() => onCard3Pick?.("caching")}
              className="press-btn w-full rounded-2xl py-4 px-4 text-sm font-bold text-left cursor-pointer border border-white/15 bg-black/30 hover-lift"
            >
              Prompt caching and open-weight routing
            </button>
          </div>
        </div>
      );
    }

    return (
      <motion.div
        initial={skip ? undefined : { opacity: 0.5, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={skip ? { duration: 0 } : { duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
        className="flex flex-col justify-center gap-4 py-1"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold" style={{ color: theme.secondaryAccent }}>
            {card3Choice === "caching"
              ? "Right. Lab list cuts were 3 of 84 points."
              : "Nope. Lab list cuts were just 3 of 84 points."}
          </span>
            <button
              type="button"
              onClick={() => onCard3Pick?.(null)}
              className="press-btn inline-flex items-center gap-1 text-xs text-white/65 hover:text-white cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>
          {drivers.map((d, i) => (
            <div key={d.label} className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className={d.highlight ? "font-bold text-white" : "text-white/85"}>
                  {d.label}
                </span>
                <span
                  className="font-display font-bold tracking-tight"
                  style={{ color: d.highlight ? theme.secondaryAccent : theme.accent }}
                >
                  {d.pp} pp
                </span>
              </div>
              <ScaleBar
                pct={d.pct}
                color={d.highlight ? theme.secondaryAccent : theme.accent}
                delay={i * 0.05}
                instant={instant}
              />
            </div>
          ))}
        </motion.div>
      );
    }

    case 4: {
      return (
        <div className="flex flex-col justify-center gap-5 py-1">
          <div className="grid grid-cols-2 rounded-full p-1 bg-black/30 border border-white/10">
            <button
              type="button"
              onClick={() => setCostTab("anatomy")}
              className="rounded-full py-2 text-xs font-bold cursor-pointer ui-ease"
              style={
                costTab === "anatomy"
                  ? { backgroundColor: theme.accent, color: theme.onAccent }
                  : { color: "rgba(255,255,255,0.72)" }
              }
            >
              Output Anatomy
            </button>
            <button
              type="button"
              onClick={() => setCostTab("eval")}
              className="rounded-full py-2 text-xs font-bold cursor-pointer ui-ease"
              style={
                costTab === "eval"
                  ? { backgroundColor: theme.accent, color: theme.onAccent }
                  : { color: "rgba(255,255,255,0.72)" }
              }
            >
              20h Coding Eval
            </button>
          </div>

          {costTab === "anatomy" ? (
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div
                  className="relative w-24 h-24 shrink-0 flex items-center justify-center"
                  style={{ color: theme.secondaryAccent }}
                >
                  <ScallopShape className="w-24 h-24" />
                  <div
                    className="absolute text-center leading-none"
                    style={{ color: theme.onSecondaryAccent }}
                  >
                    <div className="font-display font-black text-base">&gt;100×</div>
                    <div className="text-[9px] font-extrabold uppercase tracking-wider mt-0.5">
                      SPREAD
                    </div>
                  </div>
                </div>
                <p className="text-sm text-white/85 leading-snug">
                  Over half of agent output tokens were internal chain-of-thought before a single
                  answer token shipped.
                </p>
              </div>

              <div className="h-10 w-full rounded-full overflow-hidden flex border border-white/10">
                <div
                  className="h-full flex items-center justify-center text-xs font-sans font-bold tracking-tight"
                  style={{
                    width: "41%",
                    backgroundColor: "rgba(255,255,255,0.14)",
                    color: "#FFFFFF",
                  }}
                >
                  41% Answer
                </div>
                <div
                  className="h-full flex items-center justify-center text-xs font-sans font-bold tracking-tight"
                  style={{
                    width: "59%",
                    backgroundColor: theme.accent,
                    color: theme.onAccent,
                  }}
                >
                  59% Reasoning
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-5 py-2">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-white/85">Opus 5.5 (62.3% pass)</span>
                  <span className="font-display font-bold tracking-tight" style={{ color: theme.accent }}>
                    $99 / attempt
                  </span>
                </div>
                <ScaleBar pct={10} color={theme.accent} instant={instant} />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-white/85">GPT-6 Astra (65.5% pass)</span>
                  <span
                    className="font-display font-bold tracking-tight"
                    style={{ color: theme.secondaryAccent }}
                  >
                    $1,030 / attempt
                  </span>
                </div>
                <ScaleBar pct={100} color={theme.secondaryAccent} delay={0.08} instant={instant} />
              </div>
            </div>
          )}
        </div>
      );
    }

    case 5: {
      return (
        <div className="flex flex-col justify-center gap-7 py-2">
          <div className="space-y-2.5">
            <div className="flex justify-between text-sm font-bold">
              <span>OpenRouter Token Volume</span>
              <span
                className="font-sans font-bold tracking-tight"
                style={{ color: theme.accent }}
              >
                78% Open-Weight
              </span>
            </div>
            <div className="h-11 w-full rounded-full overflow-hidden flex border border-white/10">
              <div
                className="h-full flex items-center pl-4 text-xs font-sans font-bold tracking-tight"
                style={{ width: "78%", backgroundColor: theme.accent, color: theme.onAccent }}
              >
                78% Open
              </div>
              <div
                className="h-full flex items-center justify-end pr-3 text-xs font-sans font-semibold tracking-tight text-white/80"
                style={{ width: "22%", backgroundColor: "rgba(255,255,255,0.12)" }}
              >
                22%
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex justify-between text-sm font-bold">
              <span>Enterprise API Dollar Spend</span>
              <span
                className="font-sans font-bold tracking-tight"
                style={{ color: theme.secondaryAccent }}
              >
                86% Closed Labs
              </span>
            </div>
            <div className="h-11 w-full rounded-full overflow-hidden flex border border-white/10">
              <div
                className="h-full flex items-center pl-3 text-xs font-sans font-semibold tracking-tight text-white/80"
                style={{ width: "14%", backgroundColor: "rgba(255,255,255,0.12)" }}
              >
                14%
              </div>
              <div
                className="h-full flex items-center justify-end pr-4 text-xs font-sans font-bold tracking-tight"
                style={{
                  width: "86%",
                  backgroundColor: theme.secondaryAccent,
                  color: theme.onSecondaryAccent,
                }}
              >
                86% Closed (Anthropic + OpenAI)
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 6: {
      return (
        <div className="flex flex-col justify-center gap-5 py-2">
          <div className="space-y-2">
            <div className="text-xs font-semibold text-[#FF8585]">Framework imports</div>
            <div className="grid grid-cols-11 gap-1.5">
              {Array.from({ length: 11 }).map((_, i) => (
                <motion.div
                  key={`framework-${i}`}
                  initial={skip ? undefined : { scale: 0.85, opacity: 0.4 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={skip ? { duration: 0 } : { delay: i * 0.02, duration: 0.22 }}
                  className="aspect-square rounded-full border-2 border-[#FF8585]/70 flex items-center justify-center text-[11px] font-bold text-[#FF8585]"
                  title="No agent framework"
                >
                  ×
                </motion.div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-semibold" style={{ color: theme.accent }}>
              Custom loops
            </div>
            <div className="grid grid-cols-11 gap-1.5">
              {Array.from({ length: 11 }).map((_, i) => (
                <motion.div
                  key={`loop-${i}`}
                  initial={skip ? undefined : { scale: 0.85, opacity: 0.4 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={skip ? { duration: 0 } : { delay: 0.12 + i * 0.02, duration: 0.22 }}
                  className="aspect-square flex items-center justify-center"
                  style={{ color: theme.accent }}
                  title="Hand-rolled async loop"
                >
                  <DiamondSquircle className="w-full h-full" />
                </motion.div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-xs pt-1">
            <div>
              <div className="font-display font-black tracking-tight text-[#FF8585] text-lg">
                0 / 11
              </div>
              <div className="text-white/85">Frameworks</div>
            </div>
            <div>
              <div
                className="font-display font-black tracking-tight text-lg"
                style={{ color: theme.accent }}
              >
                11 / 11
              </div>
              <div className="text-white/85">Custom loops</div>
            </div>
            <div>
              <div className="font-display font-black tracking-tight text-lg text-white">
                9 / 11
              </div>
              <div className="text-white/85">SKILL.md</div>
            </div>
          </div>
        </div>
      );
    }

    case 7: {
      const successPct = sandboxed ? 100 : 80;
      const latencyPct = sandboxed ? 28 : 100;

      return (
        <div className="flex flex-col justify-center gap-6 py-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-medium text-white/75">Vercel d0 agent</span>
            <button
              type="button"
              onClick={() => setSandboxed((s) => !s)}
              className="press-btn rounded-full px-4 py-2 text-xs font-extrabold cursor-pointer ui-ease inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
              style={{
                backgroundColor: sandboxed ? theme.accent : "rgba(255,255,255,0.14)",
                color: sandboxed ? theme.onAccent : "#FFFFFF",
              }}
            >
              <Zap className="w-3.5 h-3.5" />
              {sandboxed ? "Sandboxed Bash" : "Custom Tools"}
            </button>
          </div>

          <div className="space-y-5">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-white/85">Task Success</span>
                <span
                  className="font-display font-bold tracking-tight"
                  style={{ color: sandboxed ? theme.accent : "#FFB4A9" }}
                >
                  {successPct}%
                </span>
              </div>
              <ScaleBar
                pct={successPct}
                color={sandboxed ? theme.accent : "#FFB4A9"}
                instant={instant}
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-white/85">Avg Latency (3.5× faster)</span>
                <span
                  className="font-display font-bold tracking-tight"
                  style={{ color: sandboxed ? theme.accent : "#FFB4A9" }}
                >
                  {sandboxed ? "77.4s" : "274.8s"}
                </span>
              </div>
              <ScaleBar
                pct={latencyPct}
                color={sandboxed ? theme.accent : "#FFB4A9"}
                delay={0.06}
                instant={instant}
              />
            </div>
          </div>
        </div>
      );
    }

    case 8: {
      const ladder = [
        { name: "Classic 1-Shot RAG", score: "78.0%", raw: 78.0, meta: "9.7s, $2.08" },
        { name: "Agentic Grep", score: "84.7%", raw: 84.7, meta: "12.5s, $3.84" },
        { name: "Agentic Hybrid RAG", score: "88.7%", raw: 88.7, meta: "8.7s, $2.95" },
      ];

      return (
        <div className="flex flex-col justify-center gap-5 py-2">
          {ladder.map((row, idx) => {
            const win = idx === 2;
            const zoomedPct = ((row.raw - 70) / 25) * 100;
            return (
              <div key={row.name} className="space-y-2">
                <div className="flex items-baseline justify-between gap-2 text-sm">
                  <span className={win ? "font-bold text-white" : "text-white/80"}>
                    {row.name}
                  </span>
                  <div className="flex items-center gap-2 shrink-0 font-sans text-xs tracking-tight">
                    <span className="text-white/75">{row.meta}</span>
                    <span
                      className="font-display font-bold text-sm tracking-tight"
                      style={{ color: win ? theme.accent : "rgba(255,255,255,0.85)" }}
                    >
                      {row.score}
                    </span>
                  </div>
                </div>
                <ScaleBar
                  pct={zoomedPct}
                  color={win ? theme.accent : "rgba(255,255,255,0.3)"}
                  delay={idx * 0.06}
                  instant={instant}
                />
              </div>
            );
          })}
        </div>
      );
    }

    case 9: {
      const rows = [
        { label: "PlanCraft (Spatial)", val: "-70.0%", pct: -70 },
        { label: "SWE-bench Verified", val: "-12.8%", pct: -22 },
        { label: "Finance Agent (Sequential)", val: "+80.8%", pct: 80.8 },
      ];

      return (
        <div className="flex flex-col justify-center gap-5 py-2">
          {rows.map((r) => {
            const positive = r.pct >= 0;
            const widthPct = Math.min(48, (Math.abs(r.pct) / 85) * 48);
            return (
              <div key={r.label} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-white/85">{r.label}</span>
                  <span
                    className="font-display font-bold tracking-tight"
                    style={{ color: positive ? theme.accent : "#FF6B6B" }}
                  >
                    {r.val}
                  </span>
                </div>
                <div className="relative h-4 w-full rounded-full bg-white/10 overflow-hidden">
                  <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-white/40 z-10" />
                  <motion.div
                    className="absolute top-0 bottom-0 rounded-full"
                    style={{
                      backgroundColor: positive ? theme.accent : "#FF6B6B",
                      left: positive ? "50%" : `${50 - widthPct}%`,
                      width: `${widthPct}%`,
                      transformOrigin: positive ? "left" : "right",
                    }}
                    initial={skip ? undefined : { scaleX: 0.1 }}
                    animate={{ scaleX: 1 }}
                    transition={
                      skip
                        ? { duration: 0 }
                        : { type: "spring", duration: 0.5, bounce: 0.15 }
                    }
                  />
                </div>
              </div>
            );
          })}
        </div>
      );
    }

    case 10: {
      return (
        <div className="flex flex-col justify-center gap-5 py-2">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div
                className="font-display font-black text-4xl"
                style={{ color: theme.secondaryAccent }}
              >
                &gt;40%
              </div>
              <div className="text-xs text-white/75 mt-1">Agent-drafted GitHub PRs</div>
            </div>
            <div>
              <div
                className="font-display font-black text-4xl"
                style={{ color: theme.accent }}
              >
                +156.6%
              </div>
              <div className="text-xs text-white/75 mt-1">Wait to first review</div>
            </div>
          </div>

          <div className="h-px bg-white/10" />

          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-white/85">50% Success Horizon (Opus 4.6)</span>
                <span
                  className="font-display font-bold tracking-tight"
                  style={{ color: theme.secondaryAccent }}
                >
                  12h 00m
                </span>
              </div>
              <ScaleBar pct={100} color={theme.secondaryAccent} instant={instant} />
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold">
                <span>80% Reliability Horizon</span>
                <span
                  className="font-display font-bold tracking-tight"
                  style={{ color: theme.accent }}
                >
                  1h 10m (10× cliff)
                </span>
              </div>
              <ScaleBar pct={10} color={theme.accent} delay={0.08} instant={instant} />
            </div>
          </div>
        </div>
      );
    }

    case 11: {
      const blockers = [
        { label: "Integration & Data Readiness", val: "78%", pct: 78 },
        { label: "Security & Governance Risk", val: "66%", pct: 66 },
        { label: "Rate-Limit Retry Storms", val: "60%", pct: 60 },
      ];

      return (
        <div className="flex flex-col justify-center gap-5 py-2">
          {blockers.map((b, i) => (
            <div key={b.label} className="space-y-2">
              <div className="flex justify-between text-sm gap-2">
                <span className="text-white/90 truncate">{b.label}</span>
                <span
                  className="font-display font-bold shrink-0 tracking-tight"
                  style={{ color: i === 0 ? theme.accent : theme.secondaryAccent }}
                >
                  {b.val}
                </span>
              </div>
              <ScaleBar
                pct={b.pct}
                color={i === 0 ? theme.accent : theme.secondaryAccent}
                delay={i * 0.06}
                instant={instant}
              />
            </div>
          ))}
        </div>
      );
    }

    default:
      return null;
  }
}
