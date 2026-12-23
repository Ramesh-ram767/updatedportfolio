import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import AcidSquares from './AcidSquares';
import ParticleText from './ParticleText';

// Module-level references prevent Chromium/Safari from garbage-collecting
// the active utterance mid-sentence (which cuts off speech audio).
let activeUtterance = null;
let cachedFemaleVoice = null;
let keepAliveTimer = null;

const PREFERRED_FEMALE_VOICE_PATTERNS = [
  /microsoft aria online/i,
  /microsoft jenny online/i,
  /microsoft neerja online/i,
  /microsoft sonia online/i,
  /microsoft libby online/i,
  /microsoft ava online/i,
  /microsoft emma online/i,
  /google uk english female/i,
  /samantha/i,
  /karen/i,
  /moira/i,
  /serena/i,
  /victoria/i,
  /tessa/i,
  /microsoft zira/i,
  /microsoft heera/i,
  /microsoft hazel/i,
  /microsoft susan/i,
  /google us english/i,
  /female/i,
  /\b(aria|jenny|neerja|sonia|libby|ava|emma|clara|natasha|zira|heera|hazel|susan|alice|fiona|kate|sarah|joanna|salli|kendra|ivy|amy|nicole|raveena|veena)\b/i,
];

const MALE_VOICE_PATTERN =
  /\b(david|mark|george|daniel|james|richard|ravi|prabhat|ryan|guy|andrew|brian|christopher|eric|roger|steffan|alex|oliver|fred|ralph|bruce|thomas|male)\b/i;

function selectBestFemaleVoice(voices) {
  if (!voices || voices.length === 0) return null;
  const englishVoices = voices.filter((voice) => /^en(-|_|$)/i.test(voice.lang));
  const pool = englishVoices.length > 0 ? englishVoices : voices;

  for (const pattern of PREFERRED_FEMALE_VOICE_PATTERNS) {
    const match = pool.find(
      (voice) => pattern.test(voice.name) && !MALE_VOICE_PATTERN.test(voice.name),
    );
    if (match) return match;
  }

  // Fallback to any non-male English voice, prioritizing local/default
  return (
    englishVoices.find((voice) => !MALE_VOICE_PATTERN.test(voice.name)) ||
    englishVoices[0] ||
    pool[0] ||
    null
  );
}

function preloadFemaleVoice() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (voices && voices.length > 0) {
    cachedFemaleVoice = selectBestFemaleVoice(voices);
  }
  return cachedFemaleVoice;
}

function clearSpeechKeepAlive() {
  if (keepAliveTimer !== null) {
    window.clearInterval(keepAliveTimer);
    keepAliveTimer = null;
  }
}

function speakWelcome() {
  try {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const synth = window.speechSynthesis;

    // Resolve the smoothest available English female voice
    const voice = cachedFemaleVoice || preloadFemaleVoice();

    // Only cancel if something is actively playing or queued (avoids Chrome clipping bug)
    const wasActive = synth.speaking || synth.pending;
    if (wasActive) {
      synth.cancel();
    }
    clearSpeechKeepAlive();

    // Lowercase "my" + trailing period gives natural intonation and prevents clipping the final syllable.
    const utterance = new SpeechSynthesisUtterance('Welcome to my space.');
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = 'en-US';
    }

    // Smooth, clear, warm female pacing and full audibility
    utterance.volume = 1;
    utterance.rate = 0.9;
    utterance.pitch = 1.08;

    const cleanup = () => {
      clearSpeechKeepAlive();
      if (activeUtterance === utterance) {
        activeUtterance = null;
      }
    };

    utterance.onend = cleanup;
    utterance.onerror = cleanup;
    activeUtterance = utterance;

    if (synth.paused) {
      synth.resume();
    }

    const startSpeech = () => {
      if (activeUtterance !== utterance) return;
      synth.speak(utterance);
      keepAliveTimer = window.setInterval(() => {
        if (!synth.speaking) {
          clearSpeechKeepAlive();
          return;
        }
        if (synth.paused) {
          synth.resume();
        }
      }, 250);
    };

    if (wasActive) {
      // Tiny delay after cancel() avoids Chromium swallowing/clipping the new utterance
      window.setTimeout(startSpeech, 60);
    } else {
      // Fresh click: speak synchronously inside the user gesture for full browser/mobile support
      startSpeech();
    }
  } catch {
    // Gracefully ignore speech synthesis errors on restricted browsers
  }
}

export function IntroSplash({ onEnter }) {
  const [visible, setVisible] = useState(true);
  const enteredRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  // Preload browser speech voices immediately so the female voice is ready on first click
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return undefined;
    const synth = window.speechSynthesis;
    preloadFemaleVoice();
    const handleVoicesChanged = () => {
      preloadFemaleVoice();
    };
    if (typeof synth.addEventListener === 'function') {
      synth.addEventListener('voiceschanged', handleVoicesChanged);
      return () => synth.removeEventListener('voiceschanged', handleVoicesChanged);
    }
    const prevHandler = synth.onvoiceschanged;
    synth.onvoiceschanged = handleVoicesChanged;
    return () => {
      synth.onvoiceschanged = prevHandler;
    };
  }, []);

  useEffect(() => {
    if (!visible) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [visible]);

  const enterPortfolio = () => {
    if (enteredRef.current || !visible) return;
    enteredRef.current = true;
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
