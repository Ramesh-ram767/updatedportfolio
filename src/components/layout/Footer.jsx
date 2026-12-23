import { navLinks, profile } from '../../data/profile';
import { SocialIcon } from '../ui/SocialIcon';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 py-10">
      <div className="section-container flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <a href="#top" className="font-display text-lg font-bold text-[var(--text-primary)]">
            {profile.monogram.slice(0, -1)}
            <span className="text-[var(--accent-secondary)]">.</span>{' '}
            <span className="font-medium">{profile.firstName} {profile.lastName}</span>
          </a>
          <p className="text-sm text-[var(--text-secondary)]">
            © 2026 Manikala Ramesh . Future Founder . FarmeCare
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          {navLinks.slice(0, 4).map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {profile.socialLinks
            .filter((item) => item.url)
            .map((item) => (
              <a
                key={item.id}
                href={item.url}
                target={item.id === 'mail' ? undefined : '_blank'}
                rel={item.id === 'mail' ? undefined : 'noopener noreferrer'}
                aria-label={item.label}
                title={item.label}
                className="theme-surface inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--accent-secondary)]"
              >
                <SocialIcon id={item.id} className="h-4 w-4" />
              </a>
            ))}
        </div>
      </div>
    </footer>
  );
}
