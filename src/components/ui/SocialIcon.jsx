import { useId } from 'react';

// Authentic colorful brand SVG icons for all 7 requested social platforms.
// Uses useId() for unique SVG gradient IDs when rendered in both Hero & Footer.
export function SocialIcon({ id, className = 'h-[19px] w-[19px]' }) {
  const uid = useId().replace(/:/g, '');

  switch (id) {
    case 'instagram': {
      const gradId = `ig-grad-${uid}`;
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FEDA75" />
              <stop offset="28%" stopColor="#FA7E1E" />
              <stop offset="55%" stopColor="#D62976" />
              <stop offset="80%" stopColor="#962FBF" />
              <stop offset="100%" stopColor="#4F5BD5" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="20" height="20" rx="5.5" fill={`url(#${gradId})`} />
          <circle cx="12" cy="12" r="4.3" fill="none" stroke="#FFFFFF" strokeWidth="1.9" />
          <circle cx="17.2" cy="6.8" r="1.25" fill="#FFFFFF" />
        </svg>
      );
    }
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#0A66C2" />
          <path
            d="M7.6 9.8v7.1M7.6 7.1v.1M11.3 16.9v-4.2c0-1.6 1-2.6 2.4-2.6 1.3 0 2.1.9 2.1 2.5v4.3"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'leetcode':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M14.3 3.2 7.5 10c-1.1 1.1-1.1 2.9 0 4l6.1 6.1c1 1 2.6 1 3.6 0l1.2-1.2"
            fill="none"
            stroke="#FFA116"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11.4 6.1 14 3.5c.8-.8 2.1-.8 2.9 0l1.3 1.3"
            fill="none"
            stroke="#E7A41F"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M10.8 12h8.6"
            fill="none"
            stroke="#22C55E"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'github':
      return (
        <svg
          viewBox="0 0 24 24"
          className={`github-brand-color ${className}`}
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      );
    case 'geeksforgeeks':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M11.3 12c0-2.1-1.6-3.7-3.6-3.7A3.65 3.65 0 0 0 4 12a3.65 3.65 0 0 0 3.7 3.7c1.6 0 2.9-.9 3.4-2.3H7.7M12.7 12c0-2.1 1.6-3.7 3.6-3.7A3.65 3.65 0 0 1 20 12a3.65 3.65 0 0 1-3.7 3.7c-1.6 0-2.9-.9-3.4-2.3h3.4"
            fill="none"
            stroke="#2F8D46"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'mail':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="4.5" width="20" height="15" rx="3" fill="#EA4335" />
          <path
            d="M3.5 6.8 12 13.1l8.5-6.3"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'hackerrank':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <polygon
            points="12,2 20.7,7 20.7,17 12,22 3.3,17 3.3,7"
            fill="#00EA64"
          />
          <path
            d="M9 7.8v8.4M15 7.8v8.4M9 12h6"
            fill="none"
            stroke="#081C15"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return null;
  }
}
