"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  List,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ACT_THEMES,
  ReceiptItem,
  WRAPPED_CARDS,
} from "@/data/wrapped-cards";
import { CardVisual } from "./card-visuals";
import { ArchetypeQuiz } from "./archetype-quiz";
import { DiamondSquircle, ScallopShape, StarburstShape } from "./m3-shapes";
import { SlideShader } from "./slide-shader";

const TOTAL_CARDS = 12;

const CARD_12_RECEIPTS: ReceiptItem[] = [
  {
    source: "LangChain State of Agent Engineering 2026 (n=1,340)",
    url: "https://www.langchain.com/resources/state-of-agent-engineering",
    detail:
      "89% have observability (94% in prod), 52.4% offline evals, 37.3% online evals; human review (59.8%) still outpaces LLM-as-a-judge (53.3%).",
  },
  {
    source: "Alibaba Cloud 2026 Agent Developer Survey (n=1,906)",
    url: "https://www.alibabacloud.com/blog/2026-agent-developer-survey-report-%7C-alibaba-cloud-ai-agent-handbook_603830",
    detail:
      "55% evaluate primarily via manual spot checks, 28% have no systematic framework, and 6% run automated trajectory evals—yet teams with evals are 2× more likely to reach ≥70% task success.",
  },
  {
    source: "Corbacho et al. — Production Evaluation SLR (Nov 2026)",
    url: "https://doi.org/10.1016/j.infsof.2026.108390",
    detail:
      "Only 9% of agent evaluation studies integrate evals into CI/CD pipelines.",
  },
];

export function WrappedDeck() {
  const reduceMotion = useReducedMotion();
  const [showIntro, setShowIntro] = useState(true);
  const [index, setIndex] = useState(0);
  const [instantNav, setInstantNav] = useState(false);
  const [receiptsOpen, setReceiptsOpen] = useState(false);
  const [tocOpen, setTocOpen] = useState(false);
  const [card3Choice, setCard3Choice] = useState<"labs" | "caching" | null>(null);
  const swipeStartX = useRef<number | null>(null);

  const isFinale = index === TOTAL_CARDS - 1;
  const card = !showIntro && !isFinale ? WRAPPED_CARDS[index] : null;
  const theme = showIntro
    ? ACT_THEMES.act1
    : card
      ? ACT_THEMES[card.act]
      : ACT_THEMES.act5;
  const receipts = card ? card.receipts : CARD_12_RECEIPTS;

  const startDeck = useCallback((fromKeyboard = false) => {
    setInstantNav(fromKeyboard);
    setReceiptsOpen(false);
    setTocOpen(false);
    setShowIntro(false);
    setIndex(0);
  }, []);

  const goTo = useCallback((nextIndex: number, fromKeyboard = false) => {
    const clamped = Math.max(0, Math.min(TOTAL_CARDS - 1, nextIndex));
    setInstantNav(fromKeyboard);
    setReceiptsOpen(false);
    setTocOpen(false);
    setShowIntro(false);
    setIndex(clamped);
  }, []);

  const next = useCallback(
    (fromKeyboard = false) => {
      if (showIntro) {
        startDeck(fromKeyboard);
        return;
      }
      if (index < TOTAL_CARDS - 1) goTo(index + 1, fromKeyboard);
    },
    [showIntro, index, goTo, startDeck]
  );

  const prev = useCallback(
    (fromKeyboard = false) => {
      if (showIntro) return;
      if (index === 0) {
        setInstantNav(fromKeyboard);
        setReceiptsOpen(false);
        setTocOpen(false);
        setShowIntro(true);
        return;
      }
      goTo(index - 1, fromKeyboard);
    },
    [showIntro, index, goTo]
  );

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === "Escape") {
        setReceiptsOpen(false);
        setTocOpen(false);
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        next(true);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev(true);
      } else if (e.key === "r" || e.key === "R") {
        if (showIntro) return;
        e.preventDefault();
        setTocOpen(false);
        setReceiptsOpen((v) => !v);
      } else if (e.key === "m" || e.key === "M" || e.key === "t" || e.key === "T") {
        e.preventDefault();
        setReceiptsOpen(false);
        setTocOpen((v) => !v);
      } else if (e.key >= "1" && e.key <= "9") {
        goTo(Number(e.key) - 1, true);
      } else if (e.key === "0") {
        goTo(9, true);
      } else if (e.key === "-") {
        goTo(10, true);
      } else if (e.key === "=") {
        goTo(11, true);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goTo, next, prev, showIntro]);

  const skipAnimation = Boolean(reduceMotion || instantNav);
  const drawerOpen = receiptsOpen || tocOpen;
  const hideCard3Answer = card?.id === 3 && card3Choice === null;
  const activeShaderId = showIntro ? 0 : index + 1;

  return (
    <div
      className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-3 py-3 sm:px-6 sm:py-4 overflow-hidden ui-ease"
      style={{
        backgroundColor: "#07090D",
        backgroundImage: `radial-gradient(circle at 50% 38%, ${theme.surfaceContainer} 0%, #07090D 72%)`,
      }}
    >
      {/* Subtle Outer Page Ambient Shader (keeps stage bounds crisp) */}
      <SlideShader
        slideId={activeShaderId}
        theme={theme}
        variant="ambient"
        instant={skipAnimation}
        className="fixed inset-0 z-0"
      />

      {/* Main 9:15 Story Stage */}
      <div
        onPointerDown={(e) => {
          swipeStartX.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (swipeStartX.current === null) return;
          const dx = e.clientX - swipeStartX.current;
          swipeStartX.current = null;
          if (Math.abs(dx) > 52 && !drawerOpen) {
            if (dx < 0) next(false);
            else prev(false);
          }
        }}
        className="relative z-10 w-full max-w-[440px] min-h-[540px] h-[min(82dvh,700px)] rounded-[32px] p-6 sm:p-7 flex flex-col overflow-hidden border-2 ui-ease"
        style={{
          backgroundColor: theme.surfaceBg,
          borderColor: theme.border,
          boxShadow:
            "0 26px 68px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(255, 255, 255, 0.08)",
        }}
      >
        {/* Per-Slide M3E Interactive Shader Backdrop */}
        <SlideShader
          slideId={activeShaderId}
          theme={theme}
          variant="stage"
          instant={skipAnimation}
          className="absolute inset-0 z-0"
        />
        {/* Edge-Tap Zones strictly inside the padding gutter */}
        {!drawerOpen && !showIntro && (
          <>
            <button
              type="button"
              aria-label="Previous card"
              onClick={() => prev(false)}
              className="hidden sm:block absolute left-0 top-14 bottom-10 w-5 z-10 cursor-pointer focus:outline-none"
            />
            <button
              type="button"
              aria-label="Next card"
              onClick={() => next(false)}
              disabled={index === TOTAL_CARDS - 1}
              className="hidden sm:block absolute right-0 top-14 bottom-10 w-5 z-10 cursor-pointer disabled:cursor-default focus:outline-none"
            />
          </>
        )}

        {/* Story Progress Rail (hidden on Cover for clean poster entry) */}
        {!showIntro && (
          <div className="relative z-20 shrink-0">
            <div className="grid grid-cols-12 gap-1" aria-label="Story cards progress">
              {Array.from({ length: TOTAL_CARDS }).map((_, i) => {
                const filled = i <= index;
                const current = i === index;
                return (
                  <button
                    type="button"
                    key={i}
                    onClick={() => goTo(i, false)}
                    aria-label={`Jump to card ${i + 1}`}
                    aria-current={current ? "step" : undefined}
                    className="py-2.5 -my-2.5 cursor-pointer focus:outline-none"
                  >
                    <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
                      <div
                        className="h-full w-full rounded-full origin-left ui-ease"
                        style={{
                          backgroundColor: filled ? theme.accent : "transparent",
                          transform: filled ? "scaleX(1)" : "scaleX(0)",
                          opacity: current ? 1 : filled ? 0.72 : 0,
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Active Card / Cover Body */}
        <AnimatePresence mode={skipAnimation ? "sync" : "wait"} initial={false}>
          <motion.div
            key={showIntro ? "intro" : index}
            initial={skipAnimation ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={
              skipAnimation
                ? { opacity: 0, transition: { duration: 0 } }
                : { opacity: 0, scale: 0.98, transition: { duration: 0.14 } }
            }
            transition={
              skipAnimation
                ? { duration: 0 }
                : { type: "spring", duration: 0.36, bounce: 0.14 }
            }
            className={`relative z-20 flex-1 flex flex-col justify-between gap-4 min-h-0 ${
              showIntro ? "py-2" : "pt-5"
            }`}
          >
            {showIntro ? (
              <>
                <div className="space-y-3">
                  <div
                    className="font-display font-black text-6xl sm:text-7xl leading-none tracking-tight"
                    style={{ color: theme.accent }}
                  >
                    2026
                  </div>
                  <h1 className="font-display font-extrabold text-[34px] sm:text-[38px] leading-[1.04] tracking-tight text-white">
                    GenAI Wrapped
                  </h1>
                </div>

                {/* Sculpted M3 Expressive Trio */}
                <div className="flex items-center justify-center gap-4 py-2">
                  <div style={{ color: theme.accent }}>
                    <StarburstShape className="w-20 h-20" />
                  </div>
                  <div style={{ color: theme.secondaryAccent }}>
                    <ScallopShape className="w-20 h-20" />
                  </div>
                  <div style={{ color: "#7BF1A8" }}>
                    <DiamondSquircle className="w-20 h-20" />
                  </div>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => startDeck(false)}
                    className="press-btn w-full h-12 rounded-full text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer"
                    style={{ backgroundColor: theme.accent, color: theme.onAccent }}
                  >
                    Start
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </>
            ) : card ? (
              <>
                <div className="space-y-1.5 shrink-0">
                  <h1 className="font-display font-extrabold text-[28px] sm:text-[30px] leading-[1.06] tracking-tight text-white">
                    {hideCard3Answer ? "Why did token prices drop?" : card.title}
                  </h1>
                  {!hideCard3Answer && (
                    <div
                      className="font-display font-black text-[44px] sm:text-[48px] leading-none tracking-tight whitespace-nowrap pt-1"
                      style={{ color: theme.accent }}
                    >
                      {card.heroStat}
                    </div>
                  )}
                </div>

                <div className="flex-1 flex flex-col justify-center min-h-0">
                  <CardVisual
                    cardId={card.id}
                    theme={theme}
                    instant={skipAnimation}
                    card3Choice={card3Choice}
                    onCard3Pick={setCard3Choice}
                  />
                </div>

                {!hideCard3Answer && (
                  <p className="text-[15px] font-medium text-white/90 leading-snug shrink-0">
                    {card.takeaway}
                  </p>
                )}
              </>
            ) : (
              <ArchetypeQuiz theme={theme} />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Backdrop Scrim for Active Drawer */}
        <AnimatePresence>
          {drawerOpen && (
            <motion.button
              type="button"
              aria-label="Close overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => {
                setReceiptsOpen(false);
                setTocOpen(false);
              }}
              className="absolute inset-0 z-[25] bg-black/60 cursor-pointer focus:outline-none"
            />
          )}
        </AnimatePresence>

        {/* Receipts Bottom Sheet */}
        <AnimatePresence>
          {receiptsOpen && (
            <motion.div
              initial={reduceMotion ? { opacity: 0 } : { y: "100%" }}
              animate={reduceMotion ? { opacity: 1 } : { y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { y: "100%" }}
              transition={
                reduceMotion
                  ? { duration: 0.15 }
                  : { duration: 0.3, ease: [0.32, 0.72, 0, 1] }
              }
              className="absolute inset-x-0 bottom-0 z-30 max-h-[80%] rounded-t-[28px] p-6 flex flex-col gap-3 overflow-y-auto shadow-none"
              style={{
                backgroundColor: theme.surfaceElevated,
                boxShadow: "none",
              }}
              role="dialog"
              aria-label="Primary Receipts"
            >
              <div className="flex items-center justify-between">
                <span
                  className="text-sm font-bold tracking-tight"
                  style={{ color: theme.accent }}
                >
                  Receipts
                </span>
                <button
                  type="button"
                  onClick={() => setReceiptsOpen(false)}
                  aria-label="Close receipts"
                  className="press-btn rounded-full p-1.5 bg-black/30 text-white/80 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-2.5">
                {receipts.map((r) => (
                  <div
                    key={r.url + r.source}
                    className="rounded-2xl bg-black/30 border border-white/10 p-3 space-y-1.5"
                  >
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold hover:underline"
                      style={{ color: theme.accent }}
                    >
                      {r.source}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <p className="text-xs text-white/85 leading-relaxed">{r.detail}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Table of Contents (Act & Card Jumper) */}
        <AnimatePresence>
          {tocOpen && (
            <motion.div
              initial={reduceMotion ? { opacity: 0 } : { y: "100%" }}
              animate={reduceMotion ? { opacity: 1 } : { y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { y: "100%" }}
              transition={
                reduceMotion
                  ? { duration: 0.15 }
                  : { duration: 0.3, ease: [0.32, 0.72, 0, 1] }
              }
              className="absolute inset-x-0 bottom-0 z-30 max-h-[86%] rounded-t-[28px] p-5 flex flex-col gap-2 overflow-y-auto shadow-none"
              style={{
                backgroundColor: theme.surfaceElevated,
                boxShadow: "none",
              }}
              role="dialog"
              aria-label="Navigation"
            >
              <div className="flex items-center justify-between mb-0.5">
                <span
                  className="text-sm font-bold tracking-tight"
                  style={{ color: theme.accent }}
                >
                  Navigation
                </span>
                <button
                  type="button"
                  onClick={() => setTocOpen(false)}
                  aria-label="Close table of contents"
                  className="press-btn rounded-full p-1.5 bg-black/30 text-white/80 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-1">
                {WRAPPED_CARDS.map((c, idx) => {
                  const active = !showIntro && idx === index;
                  return (
                    <button
                      type="button"
                      key={c.id}
                      onClick={() => goTo(idx, false)}
                      className="press-btn w-full text-left rounded-xl px-3 py-1.5 flex items-center justify-between gap-2 cursor-pointer border ui-ease"
                      style={{
                        backgroundColor: active ? theme.accent : "rgba(0,0,0,0.28)",
                        borderColor: active ? theme.accent : "rgba(255,255,255,0.08)",
                        color: active ? theme.onAccent : "#FFFFFF",
                      }}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="font-display text-xs font-bold shrink-0 tracking-tight">
                          {String(c.id).padStart(2, "0")}
                        </span>
                        <span className="text-xs font-semibold truncate">{c.title}</span>
                      </div>
                      <span className="font-display text-xs font-bold shrink-0 opacity-85 tracking-tight">
                        {c.heroStat}
                      </span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => goTo(11, false)}
                  className="press-btn w-full text-left rounded-xl px-3 py-1.5 flex items-center justify-between gap-2 cursor-pointer border ui-ease"
                  style={{
                    backgroundColor: !showIntro && index === 11 ? theme.accent : "rgba(0,0,0,0.28)",
                    borderColor:
                      !showIntro && index === 11 ? theme.accent : "rgba(255,255,255,0.08)",
                    color: !showIntro && index === 11 ? theme.onAccent : "#FFFFFF",
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-display text-xs font-bold tracking-tight">12</span>
                    <span className="text-xs font-semibold">Which GenAI Engineer are you?</span>
                  </div>
                  <span className="font-sans text-xs font-bold tracking-tight opacity-85">QUIZ</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* External Floating Control Bar (stable height spacer on Cover so stage never jumps) */}
      {showIntro ? (
        <div className="relative z-10 h-10 mt-3" aria-hidden="true" />
      ) : (
        <nav
          aria-label="Presentation controls"
          className="relative z-10 w-full max-w-[440px] mt-3 flex items-center justify-between gap-1.5 sm:gap-2"
        >
          <Button
            type="button"
            variant="outline"
            onClick={() => prev(false)}
            className="press-btn h-10 rounded-full px-3 sm:px-4 text-xs font-bold bg-[#141A21] border-white/12 text-white hover:bg-[#1C242E] hover:text-white"
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </Button>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setReceiptsOpen(false);
                setTocOpen((v) => !v);
              }}
              className="press-btn h-10 rounded-full px-3 sm:px-3.5 text-xs font-bold bg-[#141A21] border-white/12 text-white/90 hover:bg-[#1C242E] hover:text-white"
            >
              <List className="w-3.5 h-3.5" />
              <span className="font-display tracking-tight">
                {index + 1}/{TOTAL_CARDS}
              </span>
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setTocOpen(false);
                setReceiptsOpen((v) => !v);
              }}
              className="press-btn h-10 rounded-full px-3 sm:px-3.5 text-xs font-bold bg-[#141A21] border-white/12 text-white/90 hover:bg-[#1C242E] hover:text-white"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Receipts</span>
            </Button>
          </div>

          <Button
            type="button"
            onClick={() => next(false)}
            disabled={index === TOTAL_CARDS - 1}
            className="press-btn h-10 rounded-full px-3.5 sm:px-4 text-xs font-extrabold border border-transparent ui-ease"
            style={{ backgroundColor: theme.accent, color: theme.onAccent }}
          >
            {index === TOTAL_CARDS - 2 ? "Quiz" : "Next"}
            <ChevronRight className="w-4 h-4" />
          </Button>
        </nav>
      )}
    </div>
  );
}
