import heroBgImage from '../assets/profile/hero-bg.jpg';

export const profile = {
  fullName: 'MANIKALA RAMESH',
  firstName: 'Manikala',
  lastName: 'Ramesh',
  monogram: 'MR.',
  headline: 'Full Stack Developer | AI/ML Enthusiast',
  tagline: 'Building Intelligent Digital Experiences',
  heroIntro:
    'I build practical software solutions, explore intelligent technologies, and turn ideas into impactful digital experiences.',
  intro:
    'I am a B.Tech CSE (AI & ML) student interested in full-stack development, AI/ML and building practical solutions to real-world problems.',
  location: 'Eluru, Andhra Pradesh, India',
  email: 'rameshmanikala25@gmail.com',
  resumeUrl:
    'https://drive.google.com/file/d/19_I0mfYfkaUw5uFBiVhwa8LH43PMJ3d6/view?usp=sharing',
  // Uploaded cinematic sunset background photo
  heroBackgroundImage: heroBgImage,
  // Drop your real professional portrait in src/assets/profile/ and set the path/import here
  portraitImage: null,
  about: {
    heading: 'Turning Curiosity Into Practical Software',
    quote:
      'I am a B.Tech CSE (AI & ML) student interested in full-stack development, AI/ML and building practical solutions to real-world problems.',
    paragraphs: [
      'I enjoy exploring how clean software engineering and modern web technologies come together to solve everyday problems. My full-stack development journey centers on building readable, responsive user interfaces connected to reliable backend services and databases.',
      'Alongside web development, I strengthen my core computer science fundamentals through Java and data structures & algorithms problem-solving. Practicing consistently helps me think critically about efficiency, edge cases, and maintainable code.',
      'As an AI & ML student, I am actively exploring machine learning workflows, predictive modeling, and computer vision — focusing on practical integrations that add real value instead of complexity.',
    ],
    focusAreas: [
      {
        id: 'fullstack',
        title: 'Full-Stack Journey',
        description: 'Building end-to-end web apps with React, Node.js, Express, and modern databases.',
        icon: 'Layers',
      },
      {
        id: 'dsa',
        title: 'Java & DSA Mindset',
        description: 'Approaching problems methodically through Java, algorithms, and structured thinking.',
        icon: 'Braces',
      },
      {
        id: 'aiml',
        title: 'AI/ML Exploration',
        description: 'Experimenting with CatBoost, computer vision, and practical AI API integrations.',
        icon: 'BrainCircuit',
      },
    ],
    snapshot: [
      { label: 'Name', value: 'Manikala Ramesh' },
      { label: 'Identity', value: 'Full Stack Developer | AI/ML Enthusiast' },
      { label: 'Education', value: 'B.Tech CSE (AI & ML)' },
      { label: 'University', value: 'Mohan Babu University (2024–2028)' },
      { label: 'CGPA', value: '9.3 / 10' },
      { label: 'Location', value: 'Eluru, Andhra Pradesh, India' },
    ],
  },
  aboutVision: {
    eyebrow: 'Signature Vision',
    title: 'AgriPredict AI & Farmer-Care',
    description:
      'Driven by a commitment to creating practical solutions where technology matters most — bridging applied AI/ML with agricultural challenges to build accessible tools that support farmers with timely, useful insights.',
  },
  // All 7 social link positions for the Hero right-corner vertical rail.
  // Only entries with a non-null verified URL are rendered in the UI.
  socialLinks: [
    {
      id: 'instagram',
      label: 'Instagram',
      url: 'https://www.instagram.com/ramesh_verse_224/?hl=en',
      verified: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/ramesh-manikala-285019328',
      verified: true,
    },
    {
      id: 'leetcode',
      label: 'LeetCode',
      url: 'https://leetcode.com/u/manikala-ramesh',
      verified: true,
    },
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/Ramesh-ram767',
      verified: true,
    },
    {
      id: 'geeksforgeeks',
      label: 'GeeksforGeeks',
      url: null, // TODO: Add verified GeeksforGeeks profile URL
      verified: false,
    },
    {
      id: 'mail',
      label: 'Email',
      url: 'mailto:rameshmanikala25@gmail.com',
      verified: true,
    },
    {
      id: 'hackerrank',
      label: 'HackerRank',
      url: 'https://www.hackerrank.com/profile/rameshmanikala25',
      verified: true,
    },
  ],
  // Editable achievement statistics — never hardcode numbers inside Stats.jsx
  stats: [
    {
      id: 'projects',
      value: 4,
      suffix: '+',
      label: 'Projects Built',
      detail: 'Practical full-stack & AI work',
      icon: 'FolderGit2',
      needsVerification: true,
    },
    {
      id: 'leetcode',
      value: 300,
      suffix: '+',
      label: 'LeetCode Problems',
      detail: 'Consistent DSA practice',
      icon: 'Code2',
      needsVerification: true,
    },
    {
      id: 'leadership',
      value: 2,
      suffix: '+',
      label: 'Leadership Roles',
      detail: 'IEEE CIS MBU · ISTE',
      icon: 'Users',
      needsVerification: false,
    },
    {
      id: 'hackathons',
      value: 1,
      suffix: '+',
      label: 'Hackathon Awards',
      detail: 'CodeRush2k25 Runner-Up',
      icon: 'Trophy',
      needsVerification: false,
    },
  ],
};

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];
