'use client';

import { useEffect, useRef } from 'react';
import './ParticleText.css';

const INHERIT = /^(currentcolor|inherit)$/i;
const TONES = 12;
const FADES = 8;
const HEAT_RANGE = 36;
const HEAT_DEADZONE = 3;
const TAU = Math.PI * 2;
const REST_ANGLE = -Math.PI / 4;
const BURST_SPRING = 18;
const BURST_DAMPING = 7.5;
const SCAN_FADE = [0, 0.12, 0.42, 0.78, 1, 0.78, 0.42, 0.12, 0];
const FADE_FLOOR = { gather: 0, rain: 0.55, spiral: 0.45, scan: 0.35 };

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeInFall = (t) => Math.pow(t, 1.7);
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const fadeAlpha = (level) => 0.35 + (0.65 * level) / (FADES - 1);
const wrapHalfTurn = (angle) => (((angle % Math.PI) + Math.PI * 1.5) % Math.PI) - Math.PI / 2;

const resolveFontSize = (value, container, fontWeight, fontFamily) => {
  if (typeof value === 'number') return value;
  const probe = document.createElement('span');
  probe.textContent = 'M';
  probe.style.position = 'absolute';
  probe.style.visibility = 'hidden';
  probe.style.pointerEvents = 'none';
  probe.style.fontSize = value;
  probe.style.fontWeight = String(fontWeight);
  probe.style.fontFamily = fontFamily;
  container.appendChild(probe);
  const size = parseFloat(window.getComputedStyle(probe).fontSize) || 96;
  probe.remove();
  return size;
};

const waitForFonts = async (font) => {
  if (!('fonts' in document)) return;
  try { await document.fonts.load(font); } catch {}
  await document.fonts.ready;
};

const ParticleText = ({
  text = 'React Bits',
  particleSize = 2,
  density = 4,
  color = 'currentColor',
  highlightColor = '#ff5a36',
  highlightMode = 'motion',
  shape = 'circle',
  intro = 'gather',
  scatter = 180,
  gatherDuration = 1600,
  stagger = 420,
  clickBurst = true,
  burstStrength = 1,
  pointerRepel = 40,
  repelRadius = 120,
  idleDrift = 0.7,
  trigger = 'mount',
  fontSize = 'clamp(3rem, 12vw, 8rem)',
  fontWeight = 800,
  fontFamily = 'inherit',
  glow = true,
  className = '',
  style,
}) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const settingsRef = useRef(null);
  const wakeRef = useRef(() => {});

  useEffect(() => {
    settingsRef.current = {
      text, particleSize, density, color, highlightColor, highlightMode, shape,
      intro, scatter, gatherDuration, stagger, clickBurst, burstStrength,
      pointerRepel, repelRadius, idleDrift, trigger, fontSize, fontWeight, fontFamily, glow,
    };
    wakeRef.current();
  });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const layer = document.createElement('canvas');
    const layerCtx = layer.getContext('2d');
    const probe = document.createElement('canvas');
    probe.width = 1;
    probe.height = 1;
    const probeCtx = probe.getContext('2d', { willReadFrequently: true });
    if (!container || !canvas || !ctx || !layerCtx || !probeCtx) return undefined;

    const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let reducedMotion = !!motionQuery?.matches;
    let particles = [];
    let raf = 0;
    let sampleFrame = 0;
    let buildId = 0;
    let introPending = true;
    let sampledKey = '';
    let sampledText = '';
    let requestedSize = '';
    let gathering = false;
    let gatherStart = 0;
    let introMode = 'gather';
    let bursting = false;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let last = 0;
    let visible = true;
    let alive = true;
    let colorKey = '';
    let palette = [];
    let glowColor = '#000000';
    let accent = { r: 0, g: 0, b: 0 };
    const bounds = { left: 0, right: 0, top: 0, bottom: 0 };
    const swirl = { x: 0, y: 0, aspect: 1 };
    const scan = { from: 0, to: 0, top: 0, bottom: 0, duration: 1 };
    const buckets = Array.from({ length: TONES * FADES }, () => []);
    const pointer = { active: false, x: 0, y: 0, smoothX: 0, smoothY: 0 };

    const family = (s) =>
      !s.fontFamily || s.fontFamily === 'inherit'
        ? window.getComputedStyle(container).fontFamily || 'sans-serif'
        : s.fontFamily;
    const layoutKey = (s) => [s.text, s.fontSize, s.fontWeight, family(s), s.density].join('|');
    const sizeKey = () => {
      const rect = container.getBoundingClientRect();
      return `${Math.floor(rect.width)}x${Math.floor(rect.height)}@${Math.min(window.devicePixelRatio || 1, 2)}`;
    };

    const toRgb = (value) => {
      probeCtx.clearRect(0, 0, 1, 1);
      probeCtx.fillStyle = '#000000';
      probeCtx.fillStyle = value;
      probeCtx.fillRect(0, 0, 1, 1);
      const [r, g, b] = probeCtx.getImageData(0, 0, 1, 1).data;
      return { r, g, b };
    };

    const ensureColors = (s) => {
      const current = window.getComputedStyle(container).color || '#000000';
      const pick = (value) => (!value || INHERIT.test(String(value).trim()) ? current : value);
      const base = pick(s.color);
      const highlight = pick(s.highlightColor);
      const key = `${base}|${highlight}`;
      if (key === colorKey) return;
      colorKey = key;
      const from = toRgb(base);
      accent = toRgb(highlight);
      glowColor = `rgb(${accent.r}, ${accent.g}, ${accent.b})`;
      palette = Array.from({ length: TONES }, (_, i) => {
        const t = i / (TONES - 1);
        return `rgb(${Math.round(from.r + (accent.r - from.r) * t)}, ${Math.round(from.g + (accent.g - from.g) * t)}, ${Math.round(from.b + (accent.b - from.b) * t)})`;
      });
    };

    const travelTime = (s, particle) => {
      if (reducedMotion) return 1;
      if (introMode === 'scan') return s.gatherDuration * 0.4;
      if (introMode === 'rain') return s.gatherDuration * (0.45 + particle.depth * 0.3);
      return s.gatherDuration;
    };

    const startIntro = (initial) => {
      const s = settingsRef.current;
      if (!particles.length || !s) return;
      introMode = s.intro;
      const spread = reducedMotion ? 0 : s.scatter;
      const tall = Math.max(1, bounds.bottom - bounds.top);
      swirl.x = (bounds.left + bounds.right) / 2;
      swirl.y = (bounds.top + bounds.bottom) / 2;
      swirl.aspect = clamp(width / Math.max(1, height), 1, 2.5);
      scan.from = bounds.left - 24;
      scan.to = bounds.right + 24;
      scan.top = bounds.top - tall * 0.3;
      scan.bottom = bounds.bottom + tall * 0.3;
      scan.duration = Math.max(200, s.gatherDuration * 0.8);
      let reach = 1;

      if (introMode === 'spiral') {
        for (const p of particles) {
          const dx = p.targetX - swirl.x;
          const dy = (p.targetY - swirl.y) * swirl.aspect;
          p.radius = Math.hypot(dx, dy);
          p.heading = Math.atan2(dy, dx);
          reach = Math.max(reach, p.radius);
        }
      }

      for (const p of particles) {
        let delay = p.seed * s.stagger;
        let startX;
        let startY;
        if (introMode === 'rain') {
          startX = p.targetX + (p.depth - 0.9) * 16;
          startY = -12 - p.depth * 30 - p.seed * height * 0.22;
          delay = p.seed * s.stagger * 1.3;
        } else if (introMode === 'spiral') {
          p.startRadius = p.radius * (1.04 + p.depth * 0.22) + spread * 0.3 * p.seed;
          p.swirl = (1.5 + 2.6 * (1 - p.radius / reach)) * (0.85 + p.seed * 0.3);
          const angle = p.heading + p.swirl;
          startX = swirl.x + Math.cos(angle) * p.startRadius;
          startY = swirl.y + (Math.sin(angle) * p.startRadius) / swirl.aspect;
        } else if (introMode === 'scan') {
          const along = (p.targetX - scan.from) / Math.max(1, scan.to - scan.from);
          startX = p.targetX + 3 + p.seed * 8;
          startY = scan.top + ((p.seed * 7.31 + p.depth * 3.7) % 1) * (scan.bottom - scan.top);
          delay = along * scan.duration + p.seed * s.stagger * 0.15;
        } else {
          const angle = p.seed * TAU;
          const distance = spread * (0.35 + p.depth * 0.75);
          startX = p.targetX + Math.cos(angle) * distance + (p.seed - 0.5) * spread * 0.45;
          startY = p.targetY + Math.sin(angle) * distance + (p.depth - 0.9) * spread * 0.45;
        }
        p.startX = startX;
        p.startY = startY;
        p.delay = reducedMotion ? 0 : delay;
        if (initial) { p.x = startX; p.y = startY; }
      }
      gatherStart = performance.now();
      gathering = true;
      wake();
    };

    const burst = (x, y) => {
      const s = settingsRef.current;
      if (!s || !particles.length) return;
      const strength = Math.max(0, Number(s.burstStrength) || 0);
      if (!strength) return;
      const radius = 90 + 70 * Math.sqrt(strength) + s.repelRadius * 0.25;
      for (const p of particles) {
        const dx = p.x - x;
        const dy = p.y - y;
        const dist = Math.hypot(dx, dy);
        if (dist > radius) continue;
        const falloff = 1 - dist / radius;
        const power = 950 * strength * (0.2 + 0.8 * falloff * falloff) * (0.65 + p.depth * 0.45);
        const angle = Math.atan2(dy, dx) + (p.seed - 0.5) * 0.9;
        p.vx += Math.cos(angle) * power;
        p.vy += Math.sin(angle) * power;
      }
      bursting = true;
      wake();
    };

    const drawGroup = (target, group, base, shape) => {
      target.beginPath();
      if (shape === 'line') {
        for (const p of group) {
          const dx = Math.cos(p.angle) * p.length * 0.5;
          const dy = Math.sin(p.angle) * p.length * 0.5;
          target.moveTo(p.x - dx, p.y - dy);
          target.lineTo(p.x + dx, p.y + dy);
        }
        target.stroke();
        return;
      }
      const square = shape === 'square';
      for (const p of group) {
        const size = square ? base : Math.max(0.6, base * (0.75 + p.weight * 0.45));
        if (square || size <= 2.1) {
          target.rect(p.x - size / 2, p.y - size / 2, size, size);
        } else {
          target.moveTo(p.x + size / 2, p.y);
          target.arc(p.x, p.y, size / 2, 0, TAU);
        }
      }
      target.fill();
    };

    const drawScan = (now, s) => {
      const progress = (now - gatherStart) / scan.duration;
      if (introMode !== 'scan' || progress < 0 || progress > 1.3 || reducedMotion) return false;
      const x = scan.from + (scan.to - scan.from) * clamp(progress, 0, 1);
      const alpha = clamp(progress / 0.08, 0, 1) * clamp((1.3 - progress) / 0.3, 0, 1);
      const gradient = ctx.createLinearGradient(0, scan.top, 0, scan.bottom);
      SCAN_FADE.forEach((level, i) => {
        gradient.addColorStop(i / (SCAN_FADE.length - 1), `rgba(${accent.r}, ${accent.g}, ${accent.b}, ${level})`);
      });
      ctx.globalAlpha = alpha * 0.85;
      ctx.fillStyle = gradient;
      if (s.glow) { ctx.shadowColor = glowColor; ctx.shadowBlur = 8 * dpr; }
      ctx.fillRect(x - 0.75, scan.top, 1.5, scan.bottom - scan.top);
      ctx.shadowBlur = 0; ctx.shadowColor = 'transparent'; ctx.globalAlpha = 1;
      return true;
    };

    const step = (now) => {
      const s = settingsRef.current;
      if (!s) return false;
      const dt = last ? Math.min(0.05, Math.max(0, (now - last) / 1000)) : 1 / 60;
      last = now;
      ensureColors(s);
      const frames = Math.max(dt * 60, 0.001);
      const follow = reducedMotion ? 1 : 1 - Math.pow(0.78, frames);
      const chase = 1 - Math.pow(0.82, frames);
      const turn = 1 - Math.pow(0.72, frames);
      pointer.smoothX += (pointer.x - pointer.smoothX) * chase;
      pointer.smoothY += (pointer.y - pointer.smoothY) * chase;

      const repel = pointer.active && !reducedMotion && s.pointerRepel > 0 && s.repelRadius > 0;
      const drift = !reducedMotion && s.idleDrift > 0;
      const motionHeat = s.highlightMode !== 'gradient';
      const lines = s.shape === 'line';
      const floor = gathering ? (FADE_FLOOR[introMode] ?? 0) : 0;
      const time = now * 0.001;
      const sizeBase = Math.max(0.1, Number(s.particleSize) || 0);
      const restLength = Math.max(2, sizeBase * 0.8 + Math.max(2, Math.floor(Number(s.density) || 0)) * 0.7);
      let complete = true; let moving = false; let settling = false;

      for (const bucket of buckets) bucket.length = 0;

      for (const p of particles) {
        let baseX = p.targetX; let baseY = p.targetY;
        let progress = 1; let hidden = false;

        if (gathering) {
          const local = (now - gatherStart - p.delay) / Math.max(1, travelTime(s, p));
          progress = clamp(local, 0, 1);
          if (introMode === 'scan' && local < 0) hidden = true;
          if (introMode === 'spiral') {
            const eased = easeInOutCubic(progress);
            const radius = p.startRadius + (p.radius - p.startRadius) * eased;
            const angle = p.heading + p.swirl * (1 - eased);
            baseX = swirl.x + Math.cos(angle) * radius;
            baseY = swirl.y + (Math.sin(angle) * radius) / swirl.aspect;
          } else {
            const eased = introMode === 'rain' ? easeInFall(progress) : easeOutCubic(progress);
            baseX = p.startX + (p.targetX - p.startX) * eased;
            baseY = p.startY + (p.targetY - p.startY) * eased;
          }
          if (progress < 1) complete = false;
        } else if (drift) {
          baseX += Math.sin(time * 0.9 + p.seed * 10) * s.idleDrift * p.depth;
          baseY += Math.cos(time * 0.75 + p.depth * 10) * s.idleDrift * p.depth;
        }

        if (bursting) {
          p.vx += (-BURST_SPRING * p.ox - BURST_DAMPING * p.vx) * dt;
          p.vy += (-BURST_SPRING * p.oy - BURST_DAMPING * p.vy) * dt;
          p.ox += p.vx * dt; p.oy += p.vy * dt;
          if (Math.abs(p.ox) + Math.abs(p.oy) > 0.05 || Math.abs(p.vx) + Math.abs(p.vy) > 1) settling = true;
          else { p.ox = 0; p.oy = 0; p.vx = 0; p.vy = 0; }
          baseX += p.ox; baseY += p.oy;
        }

        if (repel) {
          const dx = baseX - pointer.smoothX;
          const dy = baseY - pointer.smoothY;
          const dist = Math.hypot(dx, dy);
          if (dist > 0 && dist < s.repelRadius) {
            const force = Math.pow(1 - dist / s.repelRadius, 2) * s.pointerRepel;
            baseX += (dx / dist) * force; baseY += (dy / dist) * force;
          }
        }

        const moveX = (baseX - p.x) * follow;
        const moveY = (baseY - p.y) * follow;
        p.x += moveX; p.y += moveY;
        if (Math.abs(moveX) + Math.abs(moveY) > 0.02) moving = true;

        if (lines) {
          const speed = Math.hypot(moveX, moveY) / frames;
          const aim = speed > 0.3 ? Math.atan2(moveY, moveX) : REST_ANGLE;
          const offset = wrapHalfTurn(aim - p.angle);
          p.angle += offset * turn;
          if (Math.abs(offset) > 0.01) moving = true;
          p.length = restLength + Math.min(restLength * 4, speed * 1.6);
        }

        if (hidden) continue;
        const heat = motionHeat
          ? clamp((Math.hypot(p.x - p.targetX, p.y - p.targetY) - HEAT_DEADZONE) / HEAT_RANGE, 0, 1)
          : p.tone;
        const tone = Math.round(heat * (TONES - 1));
        const fade = Math.round((floor + (1 - floor) * progress) * (FADES - 1));
        buckets[fade * TONES + tone].push(p);
      }

      if (gathering && complete) gathering = false;
      if (bursting && !settling) bursting = false;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const strokeWidth = Math.max(1, sizeBase * 0.65);
      if (lines) { ctx.lineWidth = strokeWidth; ctx.lineCap = 'round'; }

      if (s.glow) {
        layerCtx.setTransform(1, 0, 0, 1, 0, 0);
        layerCtx.clearRect(0, 0, layer.width, layer.height);
        layerCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        layerCtx.fillStyle = glowColor; layerCtx.strokeStyle = glowColor;
        layerCtx.lineWidth = strokeWidth; layerCtx.lineCap = 'round';
        let lit = false;
        for (let fade = 0; fade < FADES; fade++) {
          for (let tone = 1; tone < TONES; tone++) {
            const group = buckets[fade * TONES + tone];
            if (!group.length) continue;
            layerCtx.globalAlpha = (tone / (TONES - 1)) * fadeAlpha(fade);
            drawGroup(layerCtx, group, sizeBase, s.shape);
            lit = true;
          }
        }
        layerCtx.globalAlpha = 1;
        if (lit) {
          ctx.shadowColor = glowColor;
          ctx.shadowBlur = (3 + sizeBase * 1.5) * dpr;
          ctx.drawImage(layer, 0, 0, width, height);
          ctx.shadowBlur = 0; ctx.shadowColor = 'transparent';
        }
      }

      for (let fade = 0; fade < FADES; fade++) {
        ctx.globalAlpha = fadeAlpha(fade);
        for (let tone = 0; tone < TONES; tone++) {
          const group = buckets[fade * TONES + tone];
          if (!group.length) continue;
          if (lines) ctx.strokeStyle = palette[tone];
          else ctx.fillStyle = palette[tone];
          drawGroup(ctx, group, sizeBase, s.shape);
        }
      }
      ctx.globalAlpha = 1;
      const scanning = drawScan(now, s);
      return gathering || moving || repel || drift || bursting || scanning;
    };

    const frame = (now) => {
      raf = 0;
      if (!alive) return;
      const s = settingsRef.current;
      if (s) {
        const key = layoutKey(s);
        if (key !== sampledKey) { queueSample(s.text !== sampledText); sampledKey = key; sampledText = s.text; }
      }
      const busy = step(now);
      if (busy && visible && alive) raf = requestAnimationFrame(frame);
    };

    function wake() {
      if (raf || !visible || !alive) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    }
    wakeRef.current = wake;

    const sampleText = async () => {
      const s = settingsRef.current;
      if (!s) return;
      const currentBuild = ++buildId;
      const rect = container.getBoundingClientRect();
      const nextWidth = Math.floor(rect.width);
      const nextHeight = Math.floor(rect.height);
      requestedSize = sizeKey();
      sampledKey = layoutKey(s);
      sampledText = s.text;
      if (nextWidth <= 0 || nextHeight <= 0) return;

      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      const resolvedFamily = family(s);
      let resolvedSize = resolveFontSize(s.fontSize, container, s.fontWeight, resolvedFamily);
      let font = `${s.fontWeight} ${resolvedSize}px ${resolvedFamily}`;
      await waitForFonts(font);
      if (currentBuild !== buildId || !alive) return;

      const offscreen = document.createElement('canvas');
      const offCtx = offscreen.getContext('2d', { willReadFrequently: true });
      if (!offCtx) return;

      const content = String(s.text || ' ');
      const maxTextWidth = nextWidth * 0.92;
      offCtx.font = font;
      let metrics = offCtx.measureText(content);
      const measuredWidth = Math.max(1, metrics.width);
      if (measuredWidth > maxTextWidth) {
        resolvedSize = Math.max(18, resolvedSize * (maxTextWidth / measuredWidth));
        font = `${s.fontWeight} ${resolvedSize}px ${resolvedFamily}`;
        await waitForFonts(font);
        if (currentBuild !== buildId || !alive) return;
        offCtx.font = font;
        metrics = offCtx.measureText(content);
      }

      const left = Math.ceil(metrics.actualBoundingBoxLeft || 0);
      const right = Math.ceil(metrics.actualBoundingBoxRight || metrics.width);
      const ascent = Math.ceil(metrics.actualBoundingBoxAscent || resolvedSize * 0.78);
      const descent = Math.ceil(metrics.actualBoundingBoxDescent || resolvedSize * 0.22);
      const padding = Math.max(12, Math.ceil(resolvedSize * 0.08));
      offscreen.width = Math.max(1, left + right) + padding * 2;
      offscreen.height = Math.max(1, ascent + descent) + padding * 2;
      offCtx.clearRect(0, 0, offscreen.width, offscreen.height);
      offCtx.font = font;
      offCtx.textAlign = 'left';
      offCtx.textBaseline = 'alphabetic';
      offCtx.fillStyle = '#ffffff';
      offCtx.fillText(content, padding - left, padding + ascent);

      const imageData = offCtx.getImageData(0, 0, offscreen.width, offscreen.height);
      const targets = [];
      const sampleStep = Math.max(2, Math.floor(s.density));
      for (let y = 0; y < offscreen.height; y += sampleStep) {
        for (let x = 0; x < offscreen.width; x += sampleStep) {
          const alpha = imageData.data[(y * offscreen.width + x) * 4 + 3];
          if (alpha > 40) {
            targets.push({
              x: nextWidth / 2 - offscreen.width / 2 + x,
              y: nextHeight / 2 - offscreen.height / 2 + y,
              alpha: alpha / 255,
            });
          }
        }
      }

      const maxParticles = Math.max(900, Math.min(5200, Math.floor((nextWidth * nextHeight) / 90)));
      const stride = Math.max(1, Math.ceil(targets.length / maxParticles));
      const selected = targets.filter((_, index) => index % stride === 0);
      const intro = introPending && !reducedMotion;
      introPending = false;

      width = nextWidth; height = nextHeight; dpr = nextDpr;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      layer.width = canvas.width; layer.height = canvas.height;

      bounds.left = Infinity; bounds.right = -Infinity; bounds.top = Infinity; bounds.bottom = -Infinity;
      for (const t of selected) {
        bounds.left = Math.min(bounds.left, t.x); bounds.right = Math.max(bounds.right, t.x);
        bounds.top = Math.min(bounds.top, t.y); bounds.bottom = Math.max(bounds.bottom, t.y);
      }
      if (!selected.length) { bounds.left = bounds.right = width / 2; bounds.top = bounds.bottom = height / 2; }

      particles = selected.map((target, index) => {
        const seed = ((index * 9301 + 49297) % 233280) / 233280;
        const depth = 0.45 + (((index * 233 + 97) % 1000) / 1000) * 0.9;
        return {
          x: target.x, y: target.y, startX: target.x, startY: target.y,
          targetX: target.x, targetY: target.y, weight: target.alpha,
          tone: clamp(target.x / Math.max(1, width) + (seed - 0.5) * 0.35, 0, 1),
          seed, depth, delay: 0, ox: 0, oy: 0, vx: 0, vy: 0,
          angle: REST_ANGLE, length: 0, radius: 0, heading: 0, startRadius: 0, swirl: 0,
        };
      });
      bursting = false;

      if (!pointer.active) { pointer.x = width / 2; pointer.y = height / 2; pointer.smoothX = pointer.x; pointer.smoothY = pointer.y; }
      if (intro) startIntro(true);
      else gathering = false;
      step(performance.now());
      wake();
    };

    function queueSample(intro) {
      if (intro) introPending = true;
      if (sampleFrame) cancelAnimationFrame(sampleFrame);
      sampleFrame = requestAnimationFrame(() => { sampleFrame = 0; sampleText(); });
    }

    const locate = (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left; pointer.y = event.clientY - rect.top;
    };
    const handlePointerMove = (event) => {
      locate(event);
      if (!pointer.active) { pointer.smoothX = pointer.x; pointer.smoothY = pointer.y; }
      pointer.active = true; wake();
    };
    const handlePointerLeave = () => { pointer.active = false; wake(); };
    const handlePointerEnter = (event) => { handlePointerMove(event); if (settingsRef.current?.trigger === 'hover') startIntro(false); };
    const handlePointerDown = (event) => {
      const s = settingsRef.current;
      if (!s || s.trigger === 'click' || !s.clickBurst || reducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      burst(event.clientX - rect.left, event.clientY - rect.top);
    };
    const handleClick = () => { if (settingsRef.current?.trigger === 'click') startIntro(false); };
    const handleReduceMotionChange = (event) => {
      reducedMotion = event.matches;
      if (reducedMotion) {
        gathering = false; bursting = false;
        particles.forEach((p) => { p.x = p.targetX; p.y = p.targetY; p.ox = 0; p.oy = 0; p.vx = 0; p.vy = 0; });
      }
      wake();
    };

    motionQuery?.addEventListener?.('change', handleReduceMotionChange);
    canvas.addEventListener('pointerenter', handlePointerEnter);
    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerleave', handlePointerLeave);
    canvas.addEventListener('pointerdown', handlePointerDown);
    canvas.addEventListener('click', handleClick);

    const resizeObserver = new ResizeObserver(() => { if (sizeKey() !== requestedSize) queueSample(false); });
    resizeObserver.observe(container);
    const intersectionObserver = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake(); });
    intersectionObserver.observe(container);
    const themeObserver = new MutationObserver(wake);
    for (const node of [document.documentElement, document.body]) {
      if (node) themeObserver.observe(node, { attributes: true, attributeFilter: ['class', 'style', 'data-theme'] });
    }
    const schemeQuery = window.matchMedia?.('(prefers-color-scheme: dark)');
    schemeQuery?.addEventListener?.('change', wake);
    sampleText();

    return () => {
      alive = false; buildId += 1; wakeRef.current = () => {};
      resizeObserver.disconnect(); intersectionObserver.disconnect(); themeObserver.disconnect();
      schemeQuery?.removeEventListener?.('change', wake);
      motionQuery?.removeEventListener?.('change', handleReduceMotionChange);
      canvas.removeEventListener('pointerenter', handlePointerEnter);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
      canvas.removeEventListener('pointerdown', handlePointerDown);
      canvas.removeEventListener('click', handleClick);
      if (raf) cancelAnimationFrame(raf);
      if (sampleFrame) cancelAnimationFrame(sampleFrame);
    };
  }, []);

  return (
    <div ref={containerRef} className={`particle-text ${className}`.trim()} style={style}>
      <canvas ref={canvasRef} className="particle-text__canvas" aria-hidden="true" />
      <span className="particle-text__sr">{text}</span>
    </div>
  );
};

export default ParticleText;
