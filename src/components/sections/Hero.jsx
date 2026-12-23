import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { profile } from '../../data/profile';
import FoldSend from '../ui/FoldSend';
import { RealismButton } from '../ui/RealismButton';
import { SocialIcon } from '../ui/SocialIcon';

const fadeUp = (delay = 0, shouldReduce = false) => ({
  initial: shouldReduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: shouldReduce ? 0 : 0.55, delay, ease: [0.22, 1, 0.36, 1] },
});

function MiniCounter({ value, suffix = '' }) {
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(prefersReducedMotion ? value : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(value);
      return undefined;
    }

    const duration = 950;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value, prefersReducedMotion]);

  return (
    <span className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
}

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const activeSocialLinks = profile.socialLinks.filter((item) => Boolean(item.url));

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className={`relative isolate flex min-h-[100svh] w-full flex-col justify-between overflow-hidden pt-20 sm:pt-28 ${
        profile.heroBackgroundImage ? 'hero-over-photo' : ''
      }`}
    >
      {/* Full-bleed cinematic background layer (theme-independent when photo is active) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        {profile.heroBackgroundImage ? (
          <>
            <img
              src={profile.heroBackgroundImage}
              alt=""
              fetchPriority="high"
              className="h-full w-full object-cover object-bottom"
            />
            <div className="hero-photo-scrim absolute inset-0" />
            <div className="hero-top-scrim absolute inset-x-0 top-0 h-24" />
          </>
        ) : (
          <div className="hero-backdrop-default absolute inset-0" />
        )}

        <div
          className={`hero-grid-overlay absolute inset-0 ${
            profile.heroBackgroundImage ? 'opacity-15' : ''
          }`}
        />
        {/* 3D Perspective animated floor grid — kept ultra-subtle over photography */}
        <div
          className={`perspective-stage absolute inset-0 ${
            profile.heroBackgroundImage ? 'opacity-25' : ''
          }`}
        >
          <div className="perspective-grid-plane" />
        </div>
        {!profile.heroBackgroundImage ? (
          <>
            <div className="hero-orb-primary orb-float absolute -left-24 top-1/4 h-[420px] w-[420px] rounded-full blur-[110px]" />
            <div className="hero-orb-secondary orb-float-delayed absolute -right-20 bottom-10 h-[360px] w-[360px] rounded-full blur-[100px]" />
          </>
        ) : null}
        {/* Very subtle bottom edge fade so the bottom of the photo & silhouette stay clearly visible */}
        <div
          className={`absolute inset-x-0 bottom-0 ${
            profile.heroBackgroundImage ? 'h-10 bg-gradient-to-t from-black/45 to-transparent' : 'hero-bottom-fade h-28'
          }`}
        />
      </div>

      {/* Optional portrait when user provides a real photo */}
      {profile.portraitImage ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-16 z-[1] hidden items-end justify-end lg:flex xl:right-28"
        >
          <img
            src={profile.portraitImage}
            alt={`${profile.firstName} ${profile.lastName}`}
            fetchPriority="high"
            className="max-h-[80vh] w-auto rounded-t-3xl object-contain object-bottom opacity-95 drop-shadow-[0_24px_48px_rgba(0,0,0,0.45)]"
          />
        </div>
      ) : null}

      {/* Main left-aligned minimal hero content */}
      <div className="section-container relative z-10 flex flex-1 items-center py-6 sm:py-16">
        <div className="w-full max-w-2xl">
          <motion.h1
            {...fadeUp(0.14, prefersReducedMotion)}
            className="font-display text-[clamp(2.25rem,11vw,5.2rem)] font-bold uppercase leading-[0.98] tracking-[-0.025em] text-[var(--text-primary)]"
          >
            <span className="block">{profile.firstName}</span>
            <span className="text-gradient block">{profile.lastName}</span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.24, prefersReducedMotion)}
            className="mt-3 text-base font-medium text-[var(--text-primary)]/90 sm:mt-4 sm:text-2xl"
          >
            {profile.headline}
          </motion.p>

          <motion.p
            {...fadeUp(0.32, prefersReducedMotion)}
            className="mt-2.5 max-w-lg text-[13.5px] leading-relaxed text-[var(--text-secondary)] sm:mt-3 sm:text-base"
          >
            {profile.heroIntro}
          </motion.p>

          <motion.div
            {...fadeUp(0.4, prefersReducedMotion)}
            className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-7 sm:gap-4"
          >
            <RealismButton as="a" href="#projects" size="md" className="w-auto">
              <span className="text-sm sm:text-base">Explore My Work</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </RealismButton>

            <FoldSend
              label="Download Resume"
              pendingLabel="Opening"
              successLabel="Opened"
              retryLabel="Try again"
              background="#1e1e22"
              color="#fafafa"
              successColor="#8cd8b6"
              width={186}
              height={46}
              radius={15}
              onSend={() => {
                window.open(profile.resumeUrl, '_blank', 'noopener,noreferrer');
              }}
            />
          </motion.div>

          {/* Mobile colorful social icons row */}
          <motion.ul
            {...fadeUp(0.48, prefersReducedMotion)}
            aria-label="Social profiles"
            className="mt-6 flex flex-wrap items-center gap-2 md:hidden"
          >
            {activeSocialLinks.map((item) => (
              <li key={item.id}>
                <a
                  href={item.url}
                  target={item.id === 'mail' ? undefined : '_blank'}
                  rel={item.id === 'mail' ? undefined : 'noopener noreferrer'}
                  aria-label={item.label}
                  title={item.label}
                  className="theme-surface glass-card inline-flex h-9 w-9 items-center justify-center rounded-xl transition-transform duration-150 hover:scale-105 hover:border-[var(--border-accent)]"
                >
                  <SocialIcon id={item.id} className="h-[18px] w-[18px]" />
                </a>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>

      {/* Desktop Right-Side Colorful Social Rail (6 verified active links) */}
      <motion.aside
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.55, delay: 0.42 }}
        aria-label="Social media links"
        className="absolute right-5 top-[44%] z-20 hidden -translate-y-1/2 flex-col items-center gap-2 md:flex lg:right-8"
      >
        <div
          aria-hidden="true"
          className="h-8 w-px bg-gradient-to-b from-transparent to-[var(--border-accent)]"
        />
        <ul className="glass-card theme-surface flex flex-col items-center gap-1 rounded-2xl p-1.5">
          {activeSocialLinks.map((item) => (
            <li key={item.id} className="group relative">
              <a
                href={item.url}
                target={item.id === 'mail' ? undefined : '_blank'}
                rel={item.id === 'mail' ? undefined : 'noopener noreferrer'}
                aria-label={item.label}
                className="theme-surface inline-flex h-9 w-9 items-center justify-center rounded-xl transition-transform duration-150 hover:scale-110 hover:bg-[var(--bg-tertiary)]"
              >
                <SocialIcon id={item.id} className="h-[19px] w-[19px]" />
              </a>
              <span
                role="tooltip"
                className="pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 whitespace-nowrap rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)] opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100"
              >
                {item.label}
              </span>
            </li>
          ))}
        </ul>
        <div
          aria-hidden="true"
          className="h-8 w-px bg-gradient-to-t from-transparent to-[var(--border-accent)]"
        />
      </motion.aside>

      {/* Bottom Hero Bar: Scroll Indicator (center) + Compact Achievement Stats (bottom-right) */}
      <div className="section-container relative z-10 flex items-end justify-between gap-3 pb-5 pt-2 sm:pb-6 lg:justify-end">
        {/* Mobile spacer on left to keep scroll visually balanced while stats stack bottom-right */}
        <div className="w-[72px] shrink-0 sm:hidden" aria-hidden="true" />

        {/* Scroll Indicator — bottom center */}
        <div className="flex justify-center lg:absolute lg:bottom-6 lg:left-1/2 lg:-translate-x-1/2">
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="group inline-flex flex-col items-center gap-1.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-secondary)]"
          >
            <span className="text-[9.5px] font-medium uppercase tracking-[0.2em] sm:text-[10px]">
              Scroll
            </span>
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card-glass)] backdrop-blur-sm group-hover:border-[var(--border-accent)]"
            >
              <ArrowDown className="h-3 w-3" aria-hidden="true" />
            </motion.span>
          </a>
        </div>

        {/* Compact Achievement Statistics — bottom-right inside Hero
            Android/Mobile (<640px): NO box/background — clean borderless floating column
            one below one with minimum padding and counting animation.
            Tablet/Desktop (sm+): horizontal 4-column glass strip unchanged. */}
        <motion.div
          {...fadeUp(0.52, prefersReducedMotion)}
          aria-label="Achievement statistics"
          className="flex shrink-0 justify-end"
        >
          <div className="flex flex-col items-end gap-1 sm:glass-card sm:theme-surface sm:grid sm:grid-cols-4 sm:items-stretch sm:gap-0 sm:divide-x sm:divide-[var(--border-subtle)] sm:overflow-hidden sm:rounded-2xl">
            {profile.stats.map((stat) => (
              <div
                key={stat.id}
                title={stat.detail || stat.label}
                className="flex flex-row items-baseline justify-end gap-1.5 text-right drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)] sm:flex-col sm:items-center sm:justify-center sm:gap-0 sm:px-3.5 sm:py-2 sm:text-center sm:drop-shadow-none sm:transition-colors sm:hover:bg-[var(--bg-tertiary)]/50"
              >
                <span className="text-[12px] font-bold leading-none text-[#3fe9ff] sm:text-base sm:text-[var(--text-primary)]">
                  <MiniCounter value={stat.value} suffix={stat.suffix} />
                </span>
                <span className="whitespace-nowrap text-[8.5px] font-medium uppercase leading-none tracking-[0.06em] text-zinc-200 sm:mt-1 sm:text-[9.5px] sm:normal-case sm:tracking-wide sm:text-[var(--text-secondary)]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
