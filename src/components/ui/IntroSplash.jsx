import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import AcidSquares from './AcidSquares';
import ParticleText from './ParticleText';

function speakWelcome() {
  try {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance('Welcome to My space');
    utterance.rate = 0.96;
    utterance.pitch = 1.02;
    utterance.volume = 0.95;
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  } catch {
    // Gracefully ignore speech synthesis errors on restricted browsers
  }
}

export function IntroSplash({ onEnter }) {
  const [visible, setVisible] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!visible) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [visible]);

  const enterPortfolio = () => {
    if (!visible) return;
    // Trigger voice greeting synchronously inside the user gesture so browsers allow audio
    speakWelcome();
    setVisible(false);
    onEnter?.();
  };

  useEffect(() => {
    if (!visible) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        enterPortfolio();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Welcome intro — click anywhere to enter portfolio"
          onClick={enterPortfolio}
          initial={{ opacity: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : {
                  y: '-100%',
                  opacity: 0.94,
                  transition: { duration: 0.82, ease: [0.76, 0, 0.24, 1] },
                }
          }
          className="fixed inset-0 z-[100] flex cursor-pointer select-none flex-col items-center justify-center overflow-hidden bg-[#0b0b0d] text-white"
        >
          {/* Full-screen AcidSquares WebGL2 undulating tile background */}
          <div className="absolute inset-0 z-0">
            <AcidSquares
              color="#0e0e12"
              accentColor="#3fe9ff"
              secondaryColor="#3b6bff"
              tileSize={1}
              gap={0.12}
              roundness={0.25}
              rotation={35}
              waves={1}
              pulse={1}
              lighting="split"
              tilt={0.7}
              grain={0.1}
              intro
              mouseInteraction
              pulseOnClick={false}
              detail="medium"
            />
          </div>

          {/* Subtle center vignette so ParticleText pops cleanly over AcidSquares */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1]"
            style={{
              background:
                'radial-gradient(ellipse 60% 45% at 50% 50%, rgba(8, 8, 12, 0.58), rgba(8, 8, 12, 0.28) 65%, rgba(8, 8, 12, 0.65) 100%)',
            }}
          />

          {/* Center identity + ParticleText greeting */}
          <div className="relative z-10 flex w-full max-w-5xl flex-col items-center px-4 text-center">
            <motion.p
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.65 }}
              className="mb-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#3fe9ff]"
            >
              Manikala Ramesh
            </motion.p>

            <div className="h-[220px] w-full sm:h-[300px] lg:h-[340px]">
              <ParticleText
                text="Hello."
                particleSize={2.2}
                density={4}
                color="#f4f4f5"
                highlightColor="#3fe9ff"
                highlightMode="motion"
                shape="circle"
                intro="gather"
                scatter={180}
                gatherDuration={1500}
                stagger={400}
                clickBurst={false}
                pointerRepel={42}
                repelRadius={120}
                idleDrift={0.7}
                trigger="mount"
                fontSize="clamp(4rem, 15vw, 9.5rem)"
                fontWeight={800}
                fontFamily="Times New Roman, Georgia, serif"
                glow
              />
            </div>

            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.85, delay: 0.3 }}
              className="h-px w-40 origin-center bg-gradient-to-r from-transparent via-[#3fe9ff]/85 to-transparent"
            />
          </div>

          {/* Bottom pulsing prompt */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            className="absolute bottom-10 z-10 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-black/50 px-5 py-2 text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-100 backdrop-blur-md"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#3fe9ff] shadow-[0_0_8px_#3fe9ff]"
            />
            <span>Click anywhere to enter</span>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
