import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize, Minimize } from "lucide-react";

import SlideOpening from "./slides/SlideOpening";
import SlideGrades from "./slides/SlideGrades";
import SlideSkills from "./slides/SlideSkills";
import SlideWorship from "./slides/SlideWorship";
import SlideGrowth from "./slides/SlideGrowth";
import SlideExperience from "./slides/SlideExperience";
import SlideClosing from "./slides/SlideClosing";

const slides = [
  SlideOpening,
  SlideGrades,
  SlideSkills,
  SlideWorship,
  SlideGrowth,
  SlideExperience,
  SlideClosing,
];

const slideVariants = {
  enter: (dir) => ({
    opacity: 0,
    x: dir >= 0 ? 90 : -90,
    filter: "blur(10px)",
  }),
  center: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (dir) => ({
    opacity: 0,
    x: dir >= 0 ? -90 : 90,
    filter: "blur(10px)",
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Presentation() {
  const [[index, direction], setState] = useState([0, 0]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const deckRef = useRef(null);
  const total = slides.length;

  const goTo = useCallback(
    (next) => {
      if (next < 0 || next >= total) return;
      setState(([cur]) => [next, next > cur ? 1 : -1]);
    },
    [total]
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);
  const restart = useCallback(() => goTo(0), [goTo]);

  // fullscreen
  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      deckRef.current?.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  // keyboard
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      }
      // Escape exits fullscreen natively; nothing extra needed.
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  // touch swipe
  const touchStartX = useRef(null);
  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchStartX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 60) (dx < 0 ? next : prev)();
    touchStartX.current = null;
  };

  const ActiveSlide = slides[index];
  const pad = (n) => String(n).padStart(2, "0");

  return (
    <div
      className="deck"
      ref={deckRef}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${((index + 1) / total) * 100}%` }}
        />
      </div>

      <div className="deck-vignette" />
      <div className="deck-grain" />
      <div className="deck-soft-glow" aria-hidden="true" />
      <div className="deck-orbs" aria-hidden="true">
        <div className="deck-orb a" />
        <div className="deck-orb b" />
        <div className="deck-orb c" />
      </div>

      <div className="slide-stage">
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={index}
            className="slide"
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
          >
            <ActiveSlide onRestart={restart} />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="nav-hint">Arrow keys / swipe to navigate</div>

      <div className="nav-bar">
        <div className="nav-counter">
          <b>{pad(index + 1)}</b> / {pad(total)}
        </div>
        <div className="nav-controls">
          <button
            className="nav-btn"
            onClick={prev}
            disabled={index === 0}
            aria-label="Previous slide"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            className="nav-btn"
            onClick={toggleFullscreen}
            aria-label="Toggle fullscreen"
          >
            {isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
          </button>
          <button
            className="nav-btn"
            onClick={next}
            disabled={index === total - 1}
            aria-label="Next slide"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
