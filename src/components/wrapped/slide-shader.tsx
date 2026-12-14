"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { useReducedMotion } from "motion/react";
import { ActTheme } from "@/data/wrapped-cards";

interface SlideShaderProps {
  /** 0 = Intro Cover, 1..12 = Cards 1..12 */
  slideId: number;
  theme: ActTheme;
  variant: "ambient" | "stage";
  instant?: boolean;
  className?: string;
}

function hexToVec3(hex: string, target = new THREE.Vector3()): THREE.Vector3 {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return target.set(0.08, 0.1, 0.12);
  return target.set(
    ((num >> 16) & 255) / 255,
    ((num >> 8) & 255) / 255,
    (num & 255) / 255
  );
}

const VERT_SHADER = /* glsl */ `
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const FRAG_SHADER = /* glsl */ `
precision highp float;

varying vec2 vUv;

uniform vec2 uRes;
uniform float uTime;
uniform float uMix;
uniform float uAmbient;
uniform int uPrevSlide;
uniform int uCurrSlide;

uniform vec3 uPrevBg;
uniform vec3 uPrevCont;
uniform vec3 uPrevAcc;
uniform vec3 uPrevSec;

uniform vec3 uCurrBg;
uniform vec3 uCurrCont;
uniform vec3 uCurrAcc;
uniform vec3 uCurrSec;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    v += a * vnoise(p);
    p = p * 2.02 + vec2(17.1, 31.7);
    a *= 0.5;
  }
  return v;
}

mat2 rot(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}

float sdSquircle(vec2 p, vec2 b, float r) {
  vec2 d = abs(p) - b + r;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r;
}

float sdStarburst(vec2 p, float r, float pts, float amp) {
  float a = atan(p.y, p.x);
  return length(p) - (r + amp * cos(a * pts));
}

float sdScallop(vec2 p, float r, float lobes, float amp) {
  float a = atan(p.y, p.x);
  return length(p) - (r + amp * abs(cos(a * lobes * 0.5)));
}

float sdShield(vec2 p, float s) {
  p /= s;
  p.y += 0.05;
  float top = sdSquircle(p - vec2(0.0, 0.14), vec2(0.42, 0.34), 0.16);
  vec2 q = vec2(abs(p.x), p.y);
  float taper = dot(q - vec2(0.0, -0.52), normalize(vec2(0.75, -0.66)));
  return max(top, taper) * s;
}

vec3 evalSlide(int id, vec2 p, float t, vec3 bg, vec3 cont, vec3 acc, vec3 sec) {
  vec3 col = bg;
  vec3 lifted = mix(bg, cont, 0.80) * 1.14;

  if (id == 0) {
    // 0: Intro Cover — M3E Starburst Pinwheel & Scalloped Aurora
    vec2 c = p - vec2(0.0, -0.02);
    float dStar = sdStarburst(c * rot(t * 0.16), 0.27, 12.0, 0.055 + 0.015 * sin(t * 0.9));
    float dScallop = sdScallop((p - vec2(0.02, 0.04)) * rot(-t * 0.11), 0.41, 8.0, 0.045);

    float fillStar = smoothstep(0.08, -0.08, dStar);
    float fillScallop = smoothstep(0.14, -0.10, dScallop);
    float rimStar = exp(-abs(dStar) * 11.5);
    float rimScallop = exp(-abs(dScallop) * 8.5);
    float aurora = fbm(p * 2.4 + vec2(t * 0.12, -t * 0.09));

    col = mix(bg, lifted, 0.44 * aurora + 0.32 * fillScallop);
    col = mix(col, mix(cont * 1.25, acc, 0.14), fillStar * 0.42);
    col += acc * rimStar * 0.22;
    col += sec * rimScallop * 0.18;
  } else if (id == 1) {
    // 1: Feb 6 Takeover — Crossing Ribbons & Pill Ripples
    float x = p.x;
    float humanY = -0.19 * tanh(x * 2.6 + 0.3) + 0.03 * sin(x * 4.0 - t * 0.6);
    float agentY = 0.29 * tanh(x * 2.8 + 0.3) + 0.04 * cos(x * 3.5 + t * 0.8);

    float fillAgent = smoothstep(0.22, -0.18, p.y - agentY) * smoothstep(-0.45, 0.25, p.y - agentY + 0.34);
    float ribbonHuman = exp(-abs(p.y - humanY) * 11.0);
    float ribbonAgent = exp(-abs(p.y - agentY) * 8.5);

    float crossDist = length(p - vec2(-0.12, 0.02));
    float ripple = smoothstep(0.3, 0.95, cos(crossDist * 22.0 - t * 2.4)) * exp(-crossDist * 3.0);

    col = mix(bg, lifted, 0.38 + 0.22 * fillAgent);
    col += sec * ribbonHuman * 0.15;
    col += acc * (ribbonAgent * 0.18 + fillAgent * 0.05);
    col += mix(acc, sec, 0.45) * ripple * 0.14;
  } else if (id == 2) {
    // 2: 25-Day SOTA Churn — Expanding M3 Squircle Crown Waves
    vec2 c = p - vec2(0.0, 0.03);
    float r = sdSquircle(c * rot(0.16 * sin(t * 0.35)), vec2(0.20, 0.20), 0.08);
    float waveA = fract(r * 3.2 - t * 0.38);
    float waveB = fract(r * 3.2 - t * 0.38 + 0.5);
    float ringA = smoothstep(0.22, 0.0, abs(waveA - 0.5));
    float ringB = smoothstep(0.20, 0.0, abs(waveB - 0.5));
    float falloff = exp(-length(c) * 1.45);

    float coreStar = smoothstep(0.06, -0.06, sdStarburst(c * rot(t * 0.3), 0.18, 10.0, 0.03));

    col = mix(bg, lifted, falloff * 0.56);
    col += acc * ringA * falloff * 0.20;
    col += sec * ringB * falloff * 0.16;
    col += acc * coreStar * 0.09;
  } else if (id == 3) {
    // 3: -84% Price Drop — Quantized M3 Caching Waterfall Strata
    float flow = p.y * 5.0 + 0.28 * sin(p.x * 3.6 + t * 0.5) + 0.12 * cos(p.x * 6.2 - t * 0.35);
    float bandIdx = floor(flow + t * 0.48);
    float bandFract = fract(flow + t * 0.48);
    float ridge = smoothstep(0.16, 0.0, bandFract) + smoothstep(0.86, 1.0, bandFract);
    float seed = hash21(vec2(bandIdx, 7.0));
    float glint = 0.5 + 0.5 * sin(p.x * 8.0 - t * 1.5 + bandIdx * 1.9);

    col = mix(bg, lifted, 0.24 + 0.48 * seed);
    col += mix(acc, sec, step(0.62, seed)) * ridge * (0.12 + 0.08 * glint);
  } else if (id == 4) {
    // 4: Hidden Reasoning Bill — Deep CoT Swirl & Hub-Spoke Nodes
    vec2 sw = p * rot(length(p) * 3.5 - t * 0.36);
    float swirl = 0.5 + 0.5 * sin(sw.x * 6.5 + 1.4 * cos(sw.y * 5.5 + t * 0.5));

    float spokes = 0.0;
    for (int i = 0; i < 4; i++) {
      float fi = float(i);
      float a = fi * 1.570796 + t * 0.30;
      vec2 np = vec2(cos(a), sin(a)) * (0.27 + 0.04 * sin(t * 0.8 + fi));
      float d = sdSquircle((p - np) * rot(0.785), vec2(0.055, 0.055), 0.022);
      spokes += smoothstep(0.04, -0.02, d) * 0.4 + exp(-abs(d) * 14.0) * 0.5;
    }
    float hub = exp(-length(p) * 4.5);

    col = mix(bg, lifted, swirl * 0.58 * exp(-length(p) * 0.7));
    col += sec * hub * 0.16;
    col += acc * spokes * 0.15;
  } else if (id == 5) {
    // 5: Open Tokens (78%) vs Closed Spend (86%) — Bipartite Tidal Split
    float split = p.x + 0.10 + 0.13 * sin(p.y * 3.5 + t * 0.55) + 0.05 * cos(p.y * 6.4 - t * 0.4);
    float openSide = smoothstep(0.16, -0.16, split);
    float seam = exp(-abs(split) * 9.5);
    float openWaves = 0.5 + 0.5 * sin(length(p - vec2(-0.34, 0.0)) * 15.0 - t * 1.0);
    float closedOrb = exp(-length(p - vec2(0.28, -0.04)) * 2.4);

    vec3 leftCol = mix(bg, lifted, 0.45) + acc * openWaves * 0.10;
    vec3 rightCol = mix(bg, cont * 1.32, 0.52) + sec * closedOrb * 0.20;
    col = mix(rightCol, leftCol, openSide);
    col += mix(acc, sec, 0.5) * seam * 0.20;
  } else if (id == 6) {
    // 6: 0/11 Frameworks — Minimalist Infinite Loop & Dot Blueprint
    vec2 cell = abs(fract(p * 7.5) - 0.5);
    float dots = smoothstep(0.10, 0.03, length(cell));

    float track = sdSquircle(p * rot(0.1 * sin(t * 0.3)), vec2(0.23, 0.33), 0.19);
    float loopBand = exp(-abs(track) * 13.0);
    float innerLoop = exp(-abs(track + 0.07) * 15.0);
    float angle = atan(p.y, p.x);
    float pulse = pow(0.5 + 0.5 * cos(angle * 2.0 - t * 2.1), 2.0);

    col = mix(bg, lifted, 0.36 * exp(-length(p) * 0.9));
    col += acc * dots * 0.055;
    col += acc * loopBand * (0.11 + 0.13 * pulse);
    col += sec * innerLoop * 0.08;
  } else if (id == 7) {
    // 7: -80% Tools Removed — Clean Central Aperture & Dissolving Shards
    float aperture = sdSquircle(p, vec2(0.24, 0.27), 0.10);
    float inside = smoothstep(0.08, -0.08, aperture);
    float rim = exp(-abs(aperture) * 12.0);

    float shards = 0.0;
    for (int i = 0; i < 6; i++) {
      float fi = float(i);
      float a = fi * 1.0472 + t * 0.16;
      vec2 sp = vec2(cos(a), sin(a)) * (0.43 + 0.04 * sin(t * 0.7 + fi));
      float d = sdSquircle((p - sp) * rot(a + t * 0.22), vec2(0.04, 0.04), 0.014);
      shards += smoothstep(0.03, -0.01, d) * 0.35 + exp(-abs(d) * 14.0) * 0.4;
    }

    col = mix(bg, lifted, inside * 0.60);
    col += acc * rim * 0.19;
    col += sec * shards * (1.0 - inside) * 0.16;
  } else if (id == 8) {
    // 8: Hybrid Retrieval — Constructive Wave + Grep Interference
    float w1 = 0.5 + 0.5 * sin(length(p - vec2(-0.16, 0.14)) * 13.0 - t * 0.9);
    float w2 = 0.5 + 0.5 * sin(length(p + vec2(0.18, 0.12)) * 12.0 - t * 0.7);
    float grep = exp(-abs(fract((p.y + p.x * 0.32) * 4.2 - t * 0.25) - 0.5) * 13.0);
    float interfere = w1 * w2;

    col = mix(bg, lifted, 0.28 + 0.44 * interfere);
    col += acc * grep * 0.11;
    col += mix(acc, sec, 0.35) * (interfere * grep) * 0.24;
  } else if (id == 9) {
    // 9: Multi-Agent Swarms (0.0%) — Colliding Scalloped Eddies
    float posField = 0.0;
    float negField = 0.0;
    for (int i = 0; i < 6; i++) {
      float fi = float(i);
      float dir = mod(fi, 2.0) == 0.0 ? 1.0 : -1.0;
      vec2 center = vec2(
        0.23 * cos(t * 0.40 * dir + fi * 1.15),
        0.29 * sin(t * 0.46 + fi * 1.75)
      );
      float d = sdScallop((p - center) * rot(t * 0.45 * dir), 0.105, 6.0, 0.018);
      float glow = smoothstep(0.05, -0.02, d) * 0.40 + exp(-abs(d) * 11.0) * 0.55;
      if (dir > 0.0) posField += glow;
      else negField += glow;
    }
    float calmRing = exp(-abs(length(p) - 0.17) * 10.0);

    col = mix(bg, lifted, 0.42);
    col += acc * posField * 0.14;
    col += vec3(1.0, 0.42, 0.42) * negField * 0.14;
    col += sec * calmRing * 0.11;
  } else if (id == 10) {
    // 10: Code Faster, Reviews Didn't — Bottleneck Funnel Current
    float funnelW = 0.11 + 0.30 * pow(abs(p.x), 1.4);
    float inside = exp(-abs(p.y) / max(funnelW, 0.06));
    float pinchGlow = exp(-length(vec2(p.x * 1.6, p.y)) * 3.5);
    float stripes = 0.5 + 0.5 * cos((p.y / max(funnelW, 0.07)) * 4.5 + t * 1.0);
    float flow = 0.5 + 0.5 * sin(p.x * 10.0 - t * 1.9);

    col = mix(bg, lifted, inside * 0.62);
    col += acc * pinchGlow * (0.18 + 0.09 * flow);
    col += sec * inside * stripes * 0.11;
  } else if (id == 11) {
    // 11: 82% Stalled in Pilot — Rate-Limit Retry Waves Against Gate
    float gateY = 0.06;
    float gate = exp(-abs(p.y - gateY) * 15.0) * smoothstep(0.45, 0.12, abs(p.x));
    float below = smoothstep(gateY + 0.08, gateY - 0.14, p.y);
    float retry = 0.5 + 0.5 * cos((gateY - p.y) * 26.0 - t * 2.5 + 0.5 * sin(p.x * 6.0));
    float storm = fbm(vec2(p.x * 4.5 + t * 0.35, p.y * 4.5 - t * 0.55));

    col = mix(bg, lifted, below * (0.36 + 0.38 * storm));
    col += acc * below * retry * 0.13;
    col += mix(acc, sec, 0.45) * gate * 0.24;
  } else {
    // 12: Archetype Quiz & Badge — Prismatic 4-Shape M3 Kaleidoscope
    vec2 drift = vec2(0.025 * sin(t * 0.45), 0.025 * cos(t * 0.38));
    float d1 = sdStarburst((p - vec2(-0.18, 0.22) - drift) * rot(t * 0.12), 0.15, 10.0, 0.025);
    float d2 = sdScallop((p - vec2(0.20, 0.18) + drift) * rot(-t * 0.10), 0.16, 8.0, 0.022);
    float d3 = sdShield(p - vec2(-0.16, -0.22) + vec2(drift.y, -drift.x), 0.28);
    float d4 = sdSquircle((p - vec2(0.19, -0.20) - vec2(drift.y, -drift.x)) * rot(0.785 + 0.15 * sin(t * 0.3)), vec2(0.11, 0.11), 0.04);

    float m1 = smoothstep(0.06, -0.04, d1) * 0.45 + exp(-abs(d1) * 9.0) * 0.65;
    float m2 = smoothstep(0.06, -0.04, d2) * 0.45 + exp(-abs(d2) * 9.0) * 0.65;
    float m3 = smoothstep(0.06, -0.04, d3) * 0.45 + exp(-abs(d3) * 9.0) * 0.65;
    float m4 = smoothstep(0.06, -0.04, d4) * 0.45 + exp(-abs(d4) * 9.0) * 0.65;

    float shimmer = fbm(p * 2.6 + vec2(t * 0.15, -t * 0.12));
    col = mix(bg, lifted, 0.36 + 0.32 * shimmer);
    col += vec3(0.85, 1.0, 0.33) * m1 * 0.15;
    col += vec3(0.82, 0.74, 1.0) * m2 * 0.15;
    col += acc * m3 * 0.18;
    col += vec3(1.0, 0.72, 0.49) * m4 * 0.14;
  }

  return col;
}

void main() {
  vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
  vec2 p = (vUv - 0.5) * aspect;

  vec3 prevCol = evalSlide(uPrevSlide, p, uTime, uPrevBg, uPrevCont, uPrevAcc, uPrevSec);
  vec3 currCol = evalSlide(uCurrSlide, p, uTime, uCurrBg, uCurrCont, uCurrAcc, uCurrSec);
  vec3 col = mix(prevCol, currCol, uMix);
  vec3 baseBg = mix(uPrevBg, uCurrBg, uMix);

  if (uAmbient > 0.5) {
    // Subtle recessed outer page so the 9:15 stage boundary pops crisply
    vec3 outerDeep = vec3(0.025, 0.032, 0.046);
    float outerFade = smoothstep(1.22, 0.18, length(p * vec2(0.72, 0.92)));
    col = mix(outerDeep, col, 0.24 * outerFade);
  } else {
    // Dark tonal legibility cradle: keeps top headline, center text/charts, and bottom takeaway crisp
    float topScrim = smoothstep(-0.02, 0.42, p.y);
    float botScrim = smoothstep(0.04, -0.44, p.y);
    float centerVeil = smoothstep(0.48, 0.0, abs(p.x)) * 0.26;
    float scrimWeight = max(0.54 * max(topScrim, botScrim), centerVeil);
    col = mix(col, baseBg * 0.84, scrimWeight);
  }

  float grain = (hash21(gl_FragCoord.xy + fract(uTime) * 37.0) - 0.5) * 0.010;
  col += grain;

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export function SlideShader({
  slideId,
  theme,
  variant,
  instant = false,
  className = "",
}: SlideShaderProps) {
  const reduceMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawNowRef = useRef<(() => void) | null>(null);

  const stateRef = useRef({
    prevSlide: slideId,
    currSlide: slideId,
    prevBg: hexToVec3(theme.surfaceBg),
    prevCont: hexToVec3(theme.surfaceContainer),
    prevAcc: hexToVec3(theme.accent),
    prevSec: hexToVec3(theme.secondaryAccent),
    currBg: hexToVec3(theme.surfaceBg),
    currCont: hexToVec3(theme.surfaceContainer),
    currAcc: hexToVec3(theme.accent),
    currSec: hexToVec3(theme.secondaryAccent),
    mixStartMs: 0,
    mixDurationMs: 360,
    instant: false,
    reduceMotion: Boolean(reduceMotion),
  });

  useEffect(() => {
    const s = stateRef.current;
    s.reduceMotion = Boolean(reduceMotion);
    s.instant = instant || Boolean(reduceMotion);

    if (s.currSlide !== slideId) {
      s.prevSlide = s.currSlide;
      s.prevBg.copy(s.currBg);
      s.prevCont.copy(s.currCont);
      s.prevAcc.copy(s.currAcc);
      s.prevSec.copy(s.currSec);

      s.currSlide = slideId;
      hexToVec3(theme.surfaceBg, s.currBg);
      hexToVec3(theme.surfaceContainer, s.currCont);
      hexToVec3(theme.accent, s.currAcc);
      hexToVec3(theme.secondaryAccent, s.currSec);
      s.mixStartMs = performance.now();
    }

    if (s.reduceMotion) {
      drawNowRef.current?.();
    }
  }, [slideId, theme, instant, reduceMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: "low-power",
      });
    } catch {
      canvas.style.display = "none";
      return;
    }

    const maxDpr = variant === "ambient" ? 1.0 : 1.5;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uRes: { value: new THREE.Vector2(1, 1) },
      uTime: { value: 0 },
      uMix: { value: 1 },
      uAmbient: { value: variant === "ambient" ? 1.0 : 0.0 },
      uPrevSlide: { value: stateRef.current.prevSlide },
      uCurrSlide: { value: stateRef.current.currSlide },
      uPrevBg: { value: stateRef.current.prevBg.clone() },
      uPrevCont: { value: stateRef.current.prevCont.clone() },
      uPrevAcc: { value: stateRef.current.prevAcc.clone() },
      uPrevSec: { value: stateRef.current.prevSec.clone() },
      uCurrBg: { value: stateRef.current.currBg.clone() },
      uCurrCont: { value: stateRef.current.currCont.clone() },
      uCurrAcc: { value: stateRef.current.currAcc.clone() },
      uCurrSec: { value: stateRef.current.currSec.clone() },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader: VERT_SHADER,
      fragmentShader: FRAG_SHADER,
      uniforms,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    function syncSize() {
      if (!canvas || !renderer) return;
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(2, Math.floor(rect.width));
      const h = Math.max(2, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
      uniforms.uRes.value.set(w * dpr, h * dpr);
    }

    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(canvas);

    let rafId = 0;
    const startMs = performance.now();

    function drawFrame(now: number) {
      if (!renderer) return;
      syncSize();

      const s = stateRef.current;
      let mixVal = 1.0;
      if (!s.instant && s.prevSlide !== s.currSlide) {
        const raw = Math.min(1, (now - s.mixStartMs) / s.mixDurationMs);
        mixVal = 1 - Math.pow(1 - raw, 3);
      }

      uniforms.uTime.value = s.reduceMotion ? 2.4 : (now - startMs) * 0.001;
      uniforms.uMix.value = mixVal;
      uniforms.uPrevSlide.value = s.prevSlide;
      uniforms.uCurrSlide.value = s.currSlide;
      uniforms.uPrevBg.value.copy(s.prevBg);
      uniforms.uPrevCont.value.copy(s.prevCont);
      uniforms.uPrevAcc.value.copy(s.prevAcc);
      uniforms.uPrevSec.value.copy(s.prevSec);
      uniforms.uCurrBg.value.copy(s.currBg);
      uniforms.uCurrCont.value.copy(s.currCont);
      uniforms.uCurrAcc.value.copy(s.currAcc);
      uniforms.uCurrSec.value.copy(s.currSec);

      renderer.render(scene, camera);
    }

    drawNowRef.current = () => drawFrame(performance.now());

    function loop(now: number) {
      if (!document.hidden) {
        drawFrame(now);
      }
      if (!stateRef.current.reduceMotion) {
        rafId = window.requestAnimationFrame(loop);
      }
    }

    if (stateRef.current.reduceMotion) {
      drawFrame(performance.now());
    } else {
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      drawNowRef.current = null;
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      geometry.dispose();
      material.dispose();
      renderer?.dispose();
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block w-full h-full ${className}`}
    />
  );
}
