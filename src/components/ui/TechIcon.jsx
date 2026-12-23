import { useId } from 'react';
import { BrainCircuit, Database, Eye, Layers, PenTool, Sparkles, Zap } from 'lucide-react';

// Clean, lightweight brand-colored icons for the Technical Skills cards.
// Zero extra dependencies; theme-safe across Dark and Light modes.
export function TechIcon({ id, className = 'h-4 w-4 shrink-0' }) {
  const uid = useId().replace(/:/g, '');
  switch (id) {
    case 'java':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M9 17c-2.5.6-3.8 1.4-3.8 2.2 0 1.4 3.1 2.3 6.8 2.3s6.8-.9 6.8-2.3c0-.8-1.3-1.6-3.8-2.2" fill="none" stroke="#5382A1" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M12.5 3c1.8 2.1-.9 3.6-.3 5.7M15.2 4.8c1.1 1.4-.6 2.5-.1 3.9" fill="none" stroke="#E76F00" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M7.5 11.5h9l-.7 4.2a2.2 2.2 0 0 1-2.2 1.8h-3.2a2.2 2.2 0 0 1-2.2-1.8l-.7-4.2Z" fill="#5382A1" />
          <path d="M16.5 12h1.3a1.5 1.5 0 0 1 0 3h-1.6" fill="none" stroke="#5382A1" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 3c-3 0-3.2 1.3-3.2 3v2h6.4v1H6.5C4.5 9 3 10.5 3 12.8s1.3 3.7 3.2 3.7H8v-2.2c0-1.9 1.6-3.3 3.5-3.3h4.3c1.4 0 2.5-1.1 2.5-2.5V6c0-1.8-1.8-3-6.3-3Z" fill="#3776AB" />
          <circle cx="10.2" cy="5.8" r="0.85" fill="#FFFFFF" />
          <path d="M12 21c3 0 3.2-1.3 3.2-3v-2H8.8v-1h8.7c2 0 3.5-1.5 3.5-3.8S19.7 7.5 17.8 7.5H16v2.2c0 1.9-1.6 3.3-3.5 3.3H8.2c-1.4 0-2.5 1.1-2.5 2.5V18c0 1.8 1.8 3 6.3 3Z" fill="#FFD43B" />
          <circle cx="13.8" cy="18.2" r="0.85" fill="#306998" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#F7DF1E" />
          <path d="M11.6 10.6v5.2c0 1.4-.8 2.2-2.2 2.2-.8 0-1.5-.3-2-.9l1.2-1.1c.2.3.5.5.8.5.4 0 .6-.2.6-.8v-5.1h1.6Zm2.5 5.4c.5.5 1.2.7 1.9.7.6 0 1-.2 1-.6 0-.4-.3-.6-1.1-.9l-.5-.2c-1.3-.5-2-1.1-2-2.3 0-1.3 1-2.2 2.5-2.2 1 0 1.8.3 2.4.9l-1 1.1c-.4-.3-.8-.5-1.3-.5-.5 0-.8.2-.8.6 0 .4.3.6 1 .8l.5.2c1.5.5 2.2 1.2 2.2 2.4 0 1.4-1.1 2.3-2.7 2.3-1.2 0-2.2-.4-2.9-1.1l.8-1.2Z" fill="#1A1A1A" />
        </svg>
      );
    case 'sql':
      return <Database className={className} style={{ color: '#00758F' }} aria-hidden="true" />;
    case 'html':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M4 3h16l-1.5 15.2L12 21l-6.5-2.8L4 3Z" fill="#E34F26" />
          <path d="M12 4.8v14.4l5.1-2.1L18.3 4.8H12Z" fill="#EF652A" />
          <path d="M7.6 7.5h8.8l-.2 2H9.7l.2 2.1h6l-.6 5L12 17.7l-3.3-1.1-.2-2.4h2l.1 1 1.4.5 1.4-.5.2-1.8H8.2l-.6-5.9Z" fill="#FFFFFF" />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M4 3h16l-1.5 15.2L12 21l-6.5-2.8L4 3Z" fill="#1572B6" />
          <path d="M12 4.8v14.4l5.1-2.1L18.3 4.8H12Z" fill="#33A9DC" />
          <path d="M7.5 7.5h9l-.2 2H10l.2 1.9h5.8l-.5 5.2L12 17.8l-3.4-1.2-.2-2.3h2l.1 1 1.5.5 1.5-.5.2-2H8.4l-.2-1.9h5.9l.1-1.9H7.7l-.2-2Z" fill="#FFFFFF" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#61DAFB" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <polygon points="12,2.2 20.5,7.1 20.5,16.9 12,21.8 3.5,16.9 3.5,7.1" fill="#5FA04E" />
          <path d="M9.6 15.6V8.4l4.8 7.2V8.4" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'express':
      return (
        <svg viewBox="0 0 24 24" className={`github-brand-color ${className}`} aria-hidden="true">
          <rect x="2.5" y="5" width="19" height="14" rx="3.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <path d="M6.8 14.5v-5h3.4M6.8 12h2.7M6.8 14.5h3.4M13 9.5l4.2 5M17.2 9.5l-4.2 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" fill="none" stroke="#00758F" strokeWidth="1.8" />
          <path d="M4.5 6.5v5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-5M4.5 11.5v5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-5" fill="none" stroke="#F29111" strokeWidth="1.8" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2.5s5.6 5 5.6 11c0 3.7-2.2 6.2-5 7.4L12 22l-.6-1.1c-2.8-1.2-5-3.7-5-7.4 0-6 5.6-11 5.6-11Z" fill="#47A248" />
          <path d="M12 5v15.5" stroke="#B7E4B8" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'firebase':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M5.5 17.5 8 4.2c.2-.9 1.4-1 1.8-.2L12.5 9l4.2-4.2c.6-.6 1.7-.2 1.8.6L20 17.5 12 22l-6.5-4.5Z" fill="#FFCA28" />
          <path d="m12.5 9-7 8.5L12 22l8-4.5-7.5-8.5Z" fill="#FFA000" />
          <path d="m5.5 17.5 7-8.5-2.7-5c-.4-.8-1.6-.7-1.8.2L5.5 17.5Z" fill="#F57C00" />
        </svg>
      );
    case 'ml':
      return <BrainCircuit className={className} style={{ color: '#00C8FF' }} aria-hidden="true" />;
    case 'catboost':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M5 18V8l3.5 3L12 6l3.5 5L19 8v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z" fill="#FFCC00" />
          <circle cx="9.6" cy="14" r="1.2" fill="#1F2937" />
          <circle cx="14.4" cy="14" r="1.2" fill="#1F2937" />
          <path d="M11 16.5h2" stroke="#1F2937" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'cv':
      return <Eye className={className} style={{ color: '#2583FF' }} aria-hidden="true" />;
    case 'aiapi':
      return <Sparkles className={className} style={{ color: '#A855F7' }} aria-hidden="true" />;
    case 'git':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="4.5" y="4.5" width="15" height="15" rx="3" transform="rotate(45 12 12)" fill="#F05032" />
          <circle cx="12" cy="8.5" r="1.3" fill="#FFFFFF" />
          <circle cx="12" cy="15.5" r="1.3" fill="#FFFFFF" />
          <circle cx="15.5" cy="12" r="1.3" fill="#FFFFFF" />
          <path d="M12 9.8v4.4M12 9.8l2.6 1.5" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={`github-brand-color ${className}`} fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      );
    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M17.2 2.8 21 4.6v14.8l-3.8 1.8-9.8-8.8L4.3 15 2.8 13.7 6 12 2.8 10.3 4.3 9l3.1 2.6 9.8-8.8Z" fill="#007ACC" />
          <path d="M17.2 2.8v18.4L21 19.4V4.6l-3.8-1.8Z" fill="#1F9CF0" />
          <path d="M17.2 7.5 11.4 12l5.8 4.5v-9Z" fill="#0065A9" />
        </svg>
      );
    case 'postman':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#FF6C37" />
          <path d="M8.5 15.5 15 9m0 0-3.2.4M15 9l-.4 3.2" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'claude':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <g stroke="#D97757" strokeWidth="2.1" strokeLinecap="round">
            <line x1="12" y1="3" x2="12" y2="21" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="5.6" y1="5.6" x2="18.4" y2="18.4" />
            <line x1="18.4" y1="5.6" x2="5.6" y2="18.4" />
          </g>
          <circle cx="12" cy="12" r="2.2" fill="#D97757" />
        </svg>
      );
    case 'opencode':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.5" y="3.5" width="19" height="17" rx="4" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
          <path d="m8.2 9.5-2.6 2.5 2.6 2.5M15.8 9.5l2.6 2.5-2.6 2.5M13.2 8.5l-2.4 7" fill="none" stroke="#38BDF8" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'chatgpt':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#10A37F" />
          <path
            d="M12 6.8a3.2 3.2 0 0 1 3.1 2.4 3.2 3.2 0 0 1 1.6 4.4 3.2 3.2 0 0 1-1.6 4.2 3.2 3.2 0 0 1-6.2 0 3.2 3.2 0 0 1-1.6-4.2 3.2 3.2 0 0 1 1.6-4.4A3.2 3.2 0 0 1 12 6.8Z"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="1.8" fill="none" stroke="#FFFFFF" strokeWidth="1.4" />
        </svg>
      );
    case 'gemini': {
      const gradId = `gemini-grad-${uid}`;
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="50%" stopColor="#9B72CB" />
              <stop offset="100%" stopColor="#D96570" />
            </linearGradient>
          </defs>
          <path
            d="M12 2.2c.6 5.2 4.6 9.2 9.8 9.8-5.2.6-9.2 4.6-9.8 9.8-.6-5.2-4.6-9.2-9.8-9.8 5.2-.6 9.2-4.6 9.8-9.8Z"
            fill={`url(#${gradId})`}
          />
        </svg>
      );
    }
    case 'c':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <polygon points="12,2.2 20.5,7.1 20.5,16.9 12,21.8 3.5,16.9 3.5,7.1" fill="#A8B9CC" />
          <path d="M15.4 9.2a4.3 4.3 0 1 0 0 5.6" fill="none" stroke="#1E3A5F" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'cpp':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <polygon points="12,2.2 20.5,7.1 20.5,16.9 12,21.8 3.5,16.9 3.5,7.1" fill="#00599C" />
          <path d="M12.2 9.2a3.9 3.9 0 1 0 0 5.6" fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M14.3 12h2.2M15.4 10.9v2.2M17.3 12h2M18.3 11v2" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.5 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.5 12 7 12Z"
            fill="#38BDF8"
          />
        </svg>
      );
    case 'figma':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M8.5 3.5H12v5.6H8.5a2.8 2.8 0 0 1 0-5.6Z" fill="#F24E1E" />
          <path d="M12 3.5h3.5a2.8 2.8 0 0 1 0 5.6H12V3.5Z" fill="#FF7262" />
          <circle cx="15.5" cy="12" r="2.8" fill="#1ABCFE" />
          <path d="M8.5 9.1H12v5.7H8.5a2.85 2.85 0 0 1 0-5.7Z" fill="#A259FF" />
          <path d="M8.5 14.8H12v2.9a2.85 2.85 0 1 1-3.5-2.9Z" fill="#0ACF83" />
        </svg>
      );
    case 'prototyping':
      return <Layers className={className} style={{ color: '#A78BFA' }} aria-hidden="true" />;
    case 'canva': {
      const gradId = `canva-grad-${uid}`;
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00C4CC" />
              <stop offset="100%" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12" r="9.5" fill={`url(#${gradId})`} />
          <path d="M15.3 9.2c-.8-.9-2-1.2-3.2-1-2.2.3-3.6 2.2-3.3 4.3.3 2 2 3.4 4.1 3.1 1.1-.2 2-.8 2.6-1.6" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    }
    case 'uiux':
      return <PenTool className={className} style={{ color: '#F472B6' }} aria-hidden="true" />;
    case 'copilot':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M6.5 9.5C6.5 6.4 8.9 4.5 12 4.5s5.5 1.9 5.5 5v1h1a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1.2c-.8 1.8-2.8 3-5.3 3s-4.5-1.2-5.3-3H5.5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h1v-1Z" fill="#6366F1" />
          <rect x="7.5" y="10.2" width="9" height="4.8" rx="2.4" fill="#0F172A" />
          <circle cx="10.1" cy="12.6" r="0.9" fill="#3FE9FF" />
          <circle cx="13.9" cy="12.6" r="0.9" fill="#3FE9FF" />
        </svg>
      );
    case 'lovable': {
      const gradId = `lovable-grad-${uid}`;
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF6B4A" />
              <stop offset="50%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#6366F1" />
            </linearGradient>
          </defs>
          <path
            d="M12 20.2s-7.4-4.4-7.4-10.3a4.3 4.3 0 0 1 7.4-3 4.3 4.3 0 0 1 7.4 3c0 5.9-7.4 10.3-7.4 10.3Z"
            fill={`url(#${gradId})`}
          />
        </svg>
      );
    }
    case 'replit':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="5" y="3.5" width="7" height="5.2" rx="1.4" fill="#F26207" />
          <rect x="12" y="9.4" width="7" height="5.2" rx="1.4" fill="#F26207" />
          <rect x="5" y="15.3" width="7" height="5.2" rx="1.4" fill="#F26207" />
        </svg>
      );
    case 'bolt':
      return <Zap className={className} style={{ color: '#FACC15', fill: '#FACC15' }} aria-hidden="true" />;
    default:
      return <Sparkles className={className} style={{ color: 'var(--accent-secondary)' }} aria-hidden="true" />;
  }
}
