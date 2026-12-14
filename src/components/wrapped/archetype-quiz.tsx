"use client";

import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowLeftRight,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  RotateCcw,
  ShieldCheck,
  Terminal,
  Users,
  Wrench,
} from "lucide-react";
import {
  ARCHETYPE_PROFILES,
  ArchetypeId,
  ActTheme,
  QUIZ_QUESTIONS,
} from "@/data/wrapped-cards";
import {
  DiamondSquircle,
  ScallopShape,
  ShieldShape,
  StarburstShape,
} from "./m3-shapes";

function ArchetypeBadgeVisual({
  id,
  accent,
  onAccent,
}: {
  id: ArchetypeId;
  accent: string;
  onAccent: string;
}) {
  return (
    <div
      className="relative w-16 h-16 shrink-0 flex items-center justify-center"
      style={{ color: accent }}
    >
      {id === "minimalist" && <StarburstShape className="w-16 h-16" />}
      {id === "router" && <ScallopShape className="w-16 h-16" />}
      {id === "zealot" && <ShieldShape className="w-16 h-16" />}
      {id === "plumber" && <DiamondSquircle className="w-16 h-16" />}

      {id === "minimalist" && (
        <Terminal className="absolute w-6 h-6" style={{ color: onAccent }} />
      )}
      {id === "router" && (
        <ArrowLeftRight className="absolute w-6 h-6" style={{ color: onAccent }} />
      )}
      {id === "zealot" && (
        <ShieldCheck className="absolute w-6 h-6" style={{ color: onAccent }} />
      )}
      {id === "plumber" && (
        <Wrench className="absolute w-6 h-6" style={{ color: onAccent }} />
      )}
    </div>
  );
}

export function ArchetypeQuiz({ theme }: { theme: ActTheme }) {
  const reduceMotion = useReducedMotion();
  const skip = Boolean(reduceMotion);

  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<(ArchetypeId | null)[]>(() =>
    Array(QUIZ_QUESTIONS.length).fill(null)
  );
  const [showResult, setShowResult] = useState(false);
  const [presenterBrowse, setPresenterBrowse] = useState<ArchetypeId | null>(null);
  const [copied, setCopied] = useState(false);

  const computedArchetype: ArchetypeId = useMemo(() => {
    const counts: Record<ArchetypeId, number> = {
      minimalist: 0,
      router: 0,
      zealot: 0,
      plumber: 0,
    };
    for (const a of answers) {
      if (a) counts[a] += 1;
    }
    return (Object.keys(counts) as ArchetypeId[]).sort((a, b) => counts[b] - counts[a])[0];
  }, [answers]);

  const activeArchetypeId = presenterBrowse ?? computedArchetype;
  const profile = ARCHETYPE_PROFILES[activeArchetypeId];

  function pickOption(arch: ArchetypeId) {
    const wasUnanswered = answers[step] === null;
    const next = [...answers];
    next[step] = arch;
    setAnswers(next);

    // Auto-advance smoothly on first pass, or let user review & tap Next when revisiting
    if (wasUnanswered) {
      window.setTimeout(
        () => {
          if (step + 1 < QUIZ_QUESTIONS.length) {
            setStep((s) => s + 1);
          } else {
            setShowResult(true);
          }
        },
        skip ? 0 : 140
      );
    }
  }

  function stepBack() {
    if (step === 0) {
      setStarted(false);
      return;
    }
    setStep((s) => Math.max(0, s - 1));
  }

  function stepForward() {
    if (answers[step] === null) return;
    if (step + 1 < QUIZ_QUESTIONS.length) {
      setStep((s) => s + 1);
    } else {
      setShowResult(true);
    }
  }

  function resetQuiz() {
    setStarted(false);
    setAnswers(Array(QUIZ_QUESTIONS.length).fill(null));
    setStep(0);
    setShowResult(false);
    setPresenterBrowse(null);
    setCopied(false);
  }

  async function copyShare() {
    const text = `My 2026 GenAI FDE Wrapped Archetype: ${profile.name} (${profile.badgeTag}) - "${profile.headline}"`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  // Pre-Card Quiz Intro
  if (!started && !showResult && !presenterBrowse) {
    return (
      <div className="flex flex-col justify-between flex-1 py-2 min-h-0">
        <div className="space-y-2">
          <h1 className="font-display font-extrabold text-[30px] sm:text-[34px] leading-[1.05] tracking-tight text-white">
            Which GenAI Engineer are you?
          </h1>
          <p className="text-sm text-white/75 leading-snug">
            Four engineering calls from the past year, zero fluff.
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 py-4">
          <motion.div
            initial={skip ? undefined : { scale: 0.9, opacity: 0.5 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={skip ? { duration: 0 } : { type: "spring", duration: 0.45, bounce: 0.2 }}
            className="w-16 h-16 flex items-center justify-center"
            style={{ color: "#D9FF54" }}
          >
            <StarburstShape className="w-16 h-16" />
          </motion.div>
          <motion.div
            initial={skip ? undefined : { scale: 0.9, opacity: 0.5 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={skip ? { duration: 0 } : { type: "spring", duration: 0.45, bounce: 0.2, delay: 0.05 }}
            className="w-16 h-16 flex items-center justify-center"
            style={{ color: "#D0BCFF" }}
          >
            <ScallopShape className="w-16 h-16" />
          </motion.div>
          <motion.div
            initial={skip ? undefined : { scale: 0.9, opacity: 0.5 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={skip ? { duration: 0 } : { type: "spring", duration: 0.45, bounce: 0.2, delay: 0.1 }}
            className="w-16 h-16 flex items-center justify-center"
            style={{ color: "#7CE8FF" }}
          >
            <ShieldShape className="w-16 h-16" />
          </motion.div>
          <motion.div
            initial={skip ? undefined : { scale: 0.9, opacity: 0.5 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={skip ? { duration: 0 } : { type: "spring", duration: 0.45, bounce: 0.2, delay: 0.15 }}
            className="w-16 h-16 flex items-center justify-center"
            style={{ color: "#FFB77C" }}
          >
            <DiamondSquircle className="w-16 h-16" />
          </motion.div>
        </div>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={() => setStarted(true)}
            className="press-btn w-full h-12 rounded-full text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer"
            style={{ backgroundColor: theme.accent, color: theme.onAccent }}
          >
            Start Quiz
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setPresenterBrowse("minimalist")}
            className="press-btn w-full py-2 text-xs font-semibold text-white/70 hover:text-white inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Users className="w-3.5 h-3.5" />
            Or browse all 4 archetypes
          </button>
        </div>
      </div>
    );
  }

  // Interactive Quiz Steps with clean selection & bottom Back/Next controls
  if (!showResult && !presenterBrowse) {
    const q = QUIZ_QUESTIONS[step];
    const currentChoice = answers[step];
    const isLast = step === QUIZ_QUESTIONS.length - 1;

    return (
      <div className="flex flex-col justify-between flex-1 gap-3 py-1 min-h-0">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span
              className="font-sans text-xs font-bold tracking-tight"
              style={{ color: theme.accent }}
            >
              {step + 1} of {QUIZ_QUESTIONS.length}
            </span>
            <button
              type="button"
              onClick={() => setPresenterBrowse("minimalist")}
              className="press-btn inline-flex items-center gap-1 text-xs font-semibold text-white/75 hover:text-white cursor-pointer"
            >
              <Users className="w-3.5 h-3.5" />
              Browse all 4
            </button>
          </div>

          <h2 className="font-display font-extrabold text-xl leading-snug text-white">
            {q.prompt}
          </h2>
        </div>

        <motion.div
          key={q.id}
          initial={skip ? undefined : { opacity: 0.4, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={skip ? { duration: 0 } : { duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
          className="space-y-2 my-auto"
        >
          {q.options.map((opt, idx) => {
            const selected = currentChoice === opt.archetype;
            return (
              <button
                type="button"
                key={opt.label}
                onClick={() => pickOption(opt.archetype)}
                className="press-btn ui-ease w-full text-left rounded-2xl px-4 py-3 border hover-lift cursor-pointer"
                style={{
                  backgroundColor: selected ? theme.accent : theme.surfaceContainer,
                  borderColor: selected ? theme.accent : "rgba(255,255,255,0.12)",
                  color: selected ? theme.onAccent : "#FFFFFF",
                }}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="font-sans text-xs font-bold tracking-tight px-2 py-0.5 rounded-md shrink-0"
                    style={{
                      backgroundColor: selected ? "rgba(0,0,0,0.16)" : theme.surfaceElevated,
                      color: selected ? theme.onAccent : theme.accent,
                    }}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <div className="text-[13px] font-semibold leading-snug">{opt.label}</div>
                </div>
              </button>
            );
          })}
        </motion.div>

        {/* Bottom Quiz Step Controls */}
        <div className="flex items-center justify-between gap-2 pt-1 shrink-0">
          <button
            type="button"
            onClick={stepBack}
            className="press-btn h-9 rounded-full px-3.5 text-xs font-bold border border-white/15 bg-black/25 text-white/85 hover:text-white inline-flex items-center gap-1 cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            {step === 0 ? "Intro" : "Prev Question"}
          </button>

          <button
            type="button"
            onClick={stepForward}
            disabled={currentChoice === null}
            className="press-btn h-9 rounded-full px-4 text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ui-ease"
            style={{ backgroundColor: theme.accent, color: theme.onAccent }}
          >
            {isLast ? "See Result" : "Next Question"}
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-center flex-1 gap-4 min-h-0">
      {/* Single-row 4-column archetype switcher */}
      <div className="grid grid-cols-4 gap-1.5">
        {(Object.keys(ARCHETYPE_PROFILES) as ArchetypeId[]).map((id) => {
          const active = id === activeArchetypeId;
          const p = ARCHETYPE_PROFILES[id];
          return (
            <button
              type="button"
              key={id}
              onClick={() => setPresenterBrowse(id)}
              className="press-btn ui-ease h-8 px-1.5 rounded-full text-[11px] font-bold cursor-pointer truncate text-center"
              style={{
                backgroundColor: active ? p.accent : "rgba(255,255,255,0.08)",
                color: active ? p.onAccent : "rgba(255,255,255,0.78)",
              }}
            >
              {p.shortName}
            </button>
          );
        })}
      </div>

      {/* Fixed-height Collectible M3 Expressive Badge Card for consistent sizing across all 4 */}
      <motion.div
        key={profile.id}
        initial={skip ? undefined : { opacity: 0.5, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={skip ? { duration: 0 } : { type: "spring", duration: 0.45, bounce: 0.22 }}
        className="rounded-3xl p-5 border-2 h-[304px] flex flex-col justify-between"
        style={{
          backgroundColor: theme.surfaceContainer,
          borderColor: profile.accent,
        }}
      >
        <div className="flex items-center gap-3.5">
          <ArchetypeBadgeVisual
            id={profile.id}
            accent={profile.accent}
            onAccent={profile.onAccent}
          />
          <div className="min-w-0">
            <span
              className="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-extrabold font-sans tracking-tight"
              style={{ backgroundColor: profile.accent, color: profile.onAccent }}
            >
              {profile.badgeTag}
            </span>
            <h3 className="font-display font-black text-lg sm:text-xl leading-tight text-white mt-1.5">
              {profile.name}
            </h3>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-bold leading-snug" style={{ color: profile.accent }}>
            {profile.headline}
          </p>
          <p className="text-xs text-white/85 leading-relaxed">{profile.summary}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {profile.signatureStats.map((stat) => (
            <span
              key={stat}
              className="rounded-full bg-black/35 border border-white/10 px-2.5 py-1 text-[11px] font-sans font-semibold tracking-tight text-white/90 whitespace-nowrap"
            >
              {stat}
            </span>
          ))}
        </div>
      </motion.div>

      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={resetQuiz}
          className="press-btn h-9 rounded-full px-3.5 text-xs font-bold border border-white/15 bg-black/25 text-white/85 hover:text-white inline-flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Retake Quiz
        </button>
        <button
          type="button"
          onClick={copyShare}
          className="press-btn h-9 rounded-full px-4 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
          style={{ backgroundColor: profile.accent, color: profile.onAccent }}
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" /> Copied
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" /> Share Result
            </>
          )}
        </button>
      </div>
    </div>
  );
}
