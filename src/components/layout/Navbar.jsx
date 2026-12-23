import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { navLinks, profile } from '../../data/profile';
import { ThemeToggle } from '../ui/ThemeToggle';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3.5 z-40 px-3.5 sm:top-6 sm:px-6">
      <div className="mx-auto max-w-[1200px]">
        <nav
          aria-label="Primary navigation"
          className={`pointer-events-auto glass-nav theme-surface flex h-[54px] items-center justify-between gap-3 rounded-full border px-4 transition-all duration-200 sm:h-[62px] sm:gap-4 sm:px-6 ${
            scrolled
              ? 'border-[var(--border-accent)] shadow-[0_14px_34px_-14px_rgba(0,0,0,0.55)]'
              : 'border-[var(--border-subtle)] shadow-[0_10px_28px_-14px_rgba(0,0,0,0.35)]'
          }`}
        >
          {/* Brand Logo */}
          <a
            href="#top"
            aria-label={`${profile.firstName} ${profile.lastName} — Home`}
            className="inline-flex shrink-0 items-center transition-transform duration-150 hover:scale-[1.04] hover:opacity-90"
          >
            <img
              src="/models/logo-portfolio.png"
              alt={`${profile.firstName} ${profile.lastName} logo`}
              fetchPriority="high"
              className="h-8 w-auto rounded-lg object-contain sm:h-9"
            />
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-full px-3.5 py-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            <ThemeToggle className="!h-9 !w-9 !rounded-full" />
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="theme-surface inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] md:hidden cursor-pointer"
            >
              {menuOpen ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
            </button>
          </div>
        </nav>

        {/* Mobile floating rounded drawer */}
        <AnimatePresence>
          {menuOpen ? (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-auto glass-nav mt-3 rounded-3xl border border-[var(--border-accent)] p-4 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.55)] md:hidden"
            >
              <ul className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="block rounded-2xl px-4 py-2.5 text-base font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-tertiary)]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-3 inline-flex w-full items-center justify-center rounded-full bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-medium text-white shadow-[var(--shadow-button)]"
              >
                Download Resume
              </a>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
