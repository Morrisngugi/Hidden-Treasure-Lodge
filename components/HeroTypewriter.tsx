"use client";

import { useEffect, useState } from "react";

const phrases = [
  "Escape the ordinary.",
  "Reconnect with nature.",
  "Discover peaceful moments.",
  "Celebrate life's moments.",
  "Experience heartfelt hospitality.",
] as const;

type TypingPhase = "hold" | "erase" | "type";

export function HeroTypewriter() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [characterCount, setCharacterCount] = useState(phrases[0].length);
  const [phase, setPhase] = useState<TypingPhase>("hold");
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [motionPreferenceReady, setMotionPreferenceReady] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      setPrefersReducedMotion(mediaQuery.matches);
      setMotionPreferenceReady(true);
    };

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!motionPreferenceReady || prefersReducedMotion) {
      return;
    }

    const phrase = phrases[phraseIndex];
    const delay = phase === "hold" ? 5000 : phase === "erase" ? 42 : 78;
    const timeoutId = window.setTimeout(() => {
      if (phase === "hold") {
        setPhase("erase");
      } else if (phase === "erase") {
        if (characterCount > 0) {
          setCharacterCount((currentCount) => currentCount - 1);
        } else {
          setPhraseIndex((currentIndex) => (currentIndex + 1) % phrases.length);
          setPhase("type");
        }
      } else if (characterCount < phrase.length) {
        const nextCount = characterCount + 1;
        setCharacterCount(nextCount);
        if (nextCount === phrase.length) {
          setPhase("hold");
        }
      } else {
        setPhase("hold");
      }
    }, delay);

    return () => window.clearTimeout(timeoutId);
  }, [
    characterCount,
    motionPreferenceReady,
    phase,
    phraseIndex,
    prefersReducedMotion,
  ]);

  const visiblePhrase =
    !motionPreferenceReady || prefersReducedMotion
      ? phrases[0]
      : phrases[phraseIndex].slice(0, characterCount);

  return (
    <div className="mx-auto mt-3 flex min-h-[5.5rem] w-full max-w-3xl items-center justify-center px-1 sm:mt-2 sm:min-h-[4.75rem] sm:px-0">
      <p className="sr-only">{phrases[0]}</p>
      <p
        aria-hidden="true"
        className="w-full text-balance font-script text-[clamp(2rem,5vw,4rem)] leading-[1.05] text-[#F2E3C4] drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]"
      >
        {visiblePhrase || "\u00a0"}
      </p>
    </div>
  );
}
