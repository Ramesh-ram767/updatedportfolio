import { useState } from 'react';
import { profile } from '../../data/profile';
import { SectionHeading } from '../ui/SectionHeading';
import { AboutInfoPanel } from '../about3d/AboutInfoPanel';
import { HolographicScene } from '../about3d/HolographicScene';

export function About() {
  const [activePanel, setActivePanel] = useState(null);

  return (
    <section
      id="about"
      aria-label="About Me"
      className="relative isolate overflow-hidden border-t border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="relative z-10 w-full px-4 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow="About Me"
          title={profile.about.heading}
        />

        <HolographicScene
          activePanel={activePanel}
          onSelectMarker={(id) => setActivePanel((prev) => (prev === id ? null : id))}
        />
      </div>

      <AboutInfoPanel
        activeId={activePanel}
        onClose={() => setActivePanel(null)}
      />
    </section>
  );
}
