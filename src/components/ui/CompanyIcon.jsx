import { Check } from 'lucide-react';

// Brand icons for verified certificate issuers; falls back cleanly to a check tick mark
// when no standard brand icon is defined (e.g., Plasmid).
export function CompanyIcon({ id, accent = '#3fe9ff' }) {
  switch (id) {
    case 'ibm':
      return (
        <span
          aria-label="IBM"
          className="inline-flex h-10 items-center justify-center rounded-xl border border-[#1f70c1]/50 bg-[#0f62fe]/15 px-3"
        >
          <svg viewBox="0 0 64 26" className="h-4 w-auto" aria-hidden="true">
            <text
              x="50%"
              y="54%"
              dominantBaseline="middle"
              textAnchor="middle"
              fill="#4589ff"
              fontFamily="Arial Black, Impact, sans-serif"
              fontWeight="900"
              fontSize="22"
              letterSpacing="1.5"
            >
              IBM
            </text>
            <g fill="#0b0b0d" opacity="0.55">
              <rect x="0" y="6" width="64" height="1.4" />
              <rect x="0" y="10" width="64" height="1.4" />
              <rect x="0" y="14" width="64" height="1.4" />
              <rect x="0" y="18" width="64" height="1.4" />
            </g>
          </svg>
        </span>
      );

    case 'adobe':
      return (
        <span
          aria-label="Adobe"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#fa0f00]/45 bg-[#fa0f00]/15"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path d="M14.9 3H21v18L14.9 3ZM9.1 3H3v18L9.1 3ZM12 9.6 15.8 21h-2.9l-1.1-3.3H9.3L12 9.6Z" fill="#FF3B30" />
          </svg>
        </span>
      );

    case 'coursera':
      return (
        <span
          aria-label="Coursera"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#0056d2]/50 bg-[#0056d2]/15"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path
              d="M16.6 8.3a5.8 5.8 0 1 0 0 7.4"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </svg>
        </span>
      );

    case 'intel':
      return (
        <span
          aria-label="Intel"
          className="inline-flex h-10 items-center justify-center rounded-xl border border-[#0071c5]/50 bg-[#0071c5]/15 px-3"
        >
          <svg viewBox="0 0 58 24" className="h-4 w-auto" aria-hidden="true">
            <text
              x="50%"
              y="56%"
              dominantBaseline="middle"
              textAnchor="middle"
              fill="#38bdf8"
              fontFamily="system-ui, -apple-system, sans-serif"
              fontWeight="700"
              fontSize="18"
              letterSpacing="-0.5"
            >
              intel
            </text>
            <rect x="7" y="4" width="3.5" height="3.5" fill="#60a5fa" />
          </svg>
        </span>
      );

    default:
      return (
        <span
          aria-hidden="true"
          style={{
            borderColor: `${accent}66`,
            color: accent,
            backgroundColor: `${accent}18`,
          }}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border"
        >
          <Check className="h-4 w-4 stroke-[2.6]" />
        </span>
      );
  }
}
