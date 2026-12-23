// Thin structural mapping that REUSES existing About Me content from profile.js.
// Zero duplicated, rewritten, or invented copy.
import { profile } from './profile';

export const AVATAR_MODEL_URL = '/models/manikala-ramesh-avatar.glb';

export const aboutMarkers = [
  {
    id: 'basic',
    index: '01',
    label: '01 — BASIC INFORMATION',
    mobileLabel: '01 BASIC',
    shortLabel: 'Basic Information',
    color: '#3fe9ff',
    colorEnd: '#00a8cc',
    glow: 'rgba(63, 233, 255, 0.38)',
    // Desktop positions & connector lines
    desktopPos: { left: '10%', top: '26%' },
    lineStart: { x: 29, y: 29 },
    anchorPoint: { x: 43.5, y: 29 },
    // Mobile/Android compact positions & straight lines pointing to avatar
    mobilePos: { left: '2.5%', top: '16%' },
    mobileLineStart: { x: 25, y: 19 },
    mobileAnchorPoint: { x: 42, y: 29 },
  },
  {
    id: 'vision',
    index: '02',
    label: '02 — FUTURE VISION',
    mobileLabel: '02 VISION',
    shortLabel: 'Future Vision',
    color: '#818cf8',
    colorEnd: '#38bdf8',
    glow: 'rgba(129, 140, 248, 0.42)',
    desktopPos: { right: '10%', top: '42%' },
    lineStart: { x: 71, y: 45 },
    anchorPoint: { x: 56.5, y: 45 },
    mobilePos: { right: '2.5%', top: '39%' },
    mobileLineStart: { x: 75, y: 42 },
    mobileAnchorPoint: { x: 58, y: 43 },
  },
  {
    id: 'journey',
    index: '03',
    label: '03 — MY JOURNEY',
    mobileLabel: '03 JOURNEY',
    shortLabel: 'My Journey',
    color: '#34d399',
    colorEnd: '#3fe9ff',
    glow: 'rgba(52, 211, 153, 0.38)',
    desktopPos: { left: '12%', bottom: '24%' },
    lineStart: { x: 28, y: 72 },
    anchorPoint: { x: 44.5, y: 66 },
    mobilePos: { left: '2.5%', bottom: '25%' },
    mobileLineStart: { x: 27, y: 71 },
    mobileAnchorPoint: { x: 43, y: 63 },
  },
];

export const aboutPanelData = {
  basic: {
    id: 'basic',
    index: '01',
    title: 'BASIC INFORMATION',
    accent: '#3fe9ff',
    quote: profile.about.quote,
    snapshot: profile.about.snapshot,
    links: profile.socialLinks.filter(
      (item) => ['github', 'linkedin', 'leetcode', 'mail'].includes(item.id) && Boolean(item.url)
    ),
  },
  vision: {
    id: 'vision',
    index: '02',
    title: 'FUTURE VISION',
    accent: '#818cf8',
    eyebrow: profile.aboutVision.eyebrow,
    heading: profile.aboutVision.title,
    description: profile.aboutVision.description,
  },
  journey: {
    id: 'journey',
    index: '03',
    title: 'MY JOURNEY',
    accent: '#34d399',
    paragraphs: profile.about.paragraphs,
    focusAreas: profile.about.focusAreas,
  },
};
