import { useCallback, useRef, useState } from 'react';
import { Award } from 'lucide-react';
import { certifications } from '../../data/achievements';
import { CompanyIcon } from '../ui/CompanyIcon';
import { GradientCarousel } from '../ui/GradientCarousel';
import { SectionHeading } from '../ui/SectionHeading';
import { SocialIcon } from '../ui/SocialIcon';

export function Certifications() {
  const sectionRef = useRef(null);
  const middleIdx = Math.floor(Math.max(certifications.length - 1, 0) / 2);
  const [activeTint, setActiveTint] = useState(
    certifications[middleIdx]?.tint || 'rgba(63, 233, 255, 0.2)'
  );

  const handleActiveChange = useCallback((item) => {
    if (item?.tint) setActiveTint(item.tint);
  }, []);

  return (
    <section
      id="certifications"
      ref={sectionRef}
      aria-label="Certifications"
      className="relative isolate overflow-hidden border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-28"
    >
      {/* Dynamic ambient background tint transitioning smoothly with the active carousel card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-all duration-700 ease-out"
        style={{
          background: `radial-gradient(ellipse 65% 58% at 50% 52%, ${activeTint}, transparent 72%)`,
        }}
      />

      <div className="relative z-10 w-full px-4 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow="Credentials"
          title="Certifications"
        />

        <GradientCarousel
          items={certifications}
          wheelContainerRef={sectionRef}
          onActiveChange={handleActiveChange}
          renderCard={(cert, isActive) => (
            <article
              style={{
                borderColor: isActive ? `${cert.accent}88` : 'var(--border-subtle)',
                boxShadow: isActive
                  ? `0 26px 56px -22px rgba(0, 0, 0, 0.7), 0 0 36px -14px ${cert.tint}`
                  : 'var(--shadow-card)',
              }}
              className="glass-card theme-surface relative flex min-h-[400px] flex-col justify-between rounded-3xl border bg-[var(--bg-secondary)]/90 p-7 transition-all duration-300 sm:min-h-[440px] sm:p-9 lg:min-h-[470px] lg:p-10"
            >
              <div>
                {/* TOP ROW: Company logo icon / Tick mark fallback (top-left) + Year badge (top-right) */}
                <div className="flex items-center justify-between gap-3">
                  <CompanyIcon id={cert.companyIcon} accent={cert.accent} />

                  <span
                    style={{ borderColor: `${cert.accent}44`, color: cert.accent }}
                    className="rounded-full border bg-[var(--bg-tertiary)]/75 px-3.5 py-1 text-xs font-semibold tracking-wider"
                  >
                    {cert.year}
                  </span>
                </div>

                {/* Certificate Title with 2rem (mt-8) top margin */}
                <h3 className="mt-8 text-2xl font-bold leading-tight tracking-tight text-[var(--text-primary)] sm:text-3xl">
                  {cert.title}
                </h3>

                {/* Platform earned as subtitle below title */}
                <p
                  className="mt-2 text-sm font-medium sm:text-base"
                  style={{ color: cert.accent }}
                >
                  {cert.platform}
                </p>

                {/* Spaced 3–4 line summary */}
                <p className="font-seasons mt-6 line-clamp-4 text-lg leading-relaxed text-[var(--text-secondary)] sm:text-[1.22rem]">
                  {cert.description}
                </p>
              </div>

              {/* BOTTOM ROW: View Certificate + optional LinkedIn (left) | Issuer/Company (right) */}
              <div className="mt-7 flex items-end justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    style={{ color: cert.accent }}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] transition-opacity hover:opacity-80 sm:text-[13px]"
                  >
                    <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>View Certificate</span>
                  </a>

                  {cert.linkedinUrl ? (
                    <a
                      href={cert.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`${cert.issuer} on LinkedIn`}
                      title={`${cert.issuer} on LinkedIn`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] transition-colors hover:border-[var(--border-accent)]"
                    >
                      <SocialIcon id="linkedin" className="h-4 w-4" />
                    </a>
                  ) : null}
                </div>

                <span className="text-right text-xs font-medium text-[var(--text-secondary)] sm:text-sm">
                  {cert.issuer}
                </span>
              </div>
            </article>
          )}
        />
      </div>
    </section>
  );
}
