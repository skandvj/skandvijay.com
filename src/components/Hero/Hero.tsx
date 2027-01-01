import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';

const NAME = 'SKAND VIJAY';

function HeroGrid({ active }: { active: boolean }) {
  return (
    <div
      className={`hero-field pointer-events-none absolute inset-0 overflow-hidden ${
        active ? 'hero-field--live' : ''
      }`}
      aria-hidden="true"
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern
            id="hero-grid-fine"
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M32 0H0V32"
              fill="none"
              stroke="rgba(17,17,17,0.07)"
              strokeWidth="1"
            />
          </pattern>
          <pattern
            id="hero-grid-major"
            width="128"
            height="128"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M128 0H0V128"
              fill="none"
              stroke="rgba(17,17,17,0.11)"
              strokeWidth="1"
            />
          </pattern>
          <radialGradient id="hero-wash" cx="50%" cy="46%" r="42%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.55)" />
            <stop offset="100%" stopColor="rgba(246,246,246,0)" />
          </radialGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#hero-grid-fine)" />
        <rect width="1440" height="900" fill="url(#hero-grid-major)" />
        <rect width="1440" height="900" fill="url(#hero-wash)" />

        <g className="hero-field__guides" stroke="rgba(17,17,17,0.14)" strokeWidth="1">
          <line x1="720" y1="0" x2="720" y2="248" />
          <line x1="720" y1="620" x2="720" y2="900" />
          <line x1="0" y1="418" x2="248" y2="418" />
          <line x1="1192" y1="418" x2="1440" y2="418" />
          <line x1="96" y1="72" x2="96" y2="828" />
          <line x1="1344" y1="72" x2="1344" y2="828" />
        </g>

        <g className="hero-field__rings" fill="none" stroke="rgba(17,17,17,0.1)">
          <ellipse cx="720" cy="418" rx="520" ry="210" />
          <ellipse cx="720" cy="418" rx="390" ry="156" />
        </g>

        <g className="hero-field__marks" fill="rgba(17,17,17,0.28)" fontFamily="IBM Plex Sans, sans-serif" fontSize="11" letterSpacing="0.14em">
          <text x="112" y="64">01</text>
          <text x="1288" y="64">02</text>
          <text x="112" y="852">03</text>
          <text x="1288" y="852">04</text>
        </g>

        <g className="hero-field__ticks" stroke="rgba(17,17,17,0.22)" strokeWidth="1">
          <path d="M96 72h18M96 72v18" />
          <path d="M1344 72h-18M1344 72v18" />
          <path d="M96 828h18M96 828v-18" />
          <path d="M1344 828h-18M1344 828v-18" />
        </g>

        <line
          className="hero-field__scan"
          x1="0"
          y1="0"
          x2="1440"
          y2="0"
          stroke="rgba(17,17,17,0.18)"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

function NameFrame({ active }: { active: boolean }) {
  return (
    <svg
      className={`hero-name-frame pointer-events-none absolute inset-0 h-full w-full ${
        active ? 'hero-name-frame--live' : ''
      }`}
      viewBox="0 0 1000 220"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <rect
        className="hero-frame"
        x="8"
        y="8"
        width="984"
        height="204"
        fill="none"
        stroke="rgba(17,17,17,0.14)"
        strokeWidth="1"
      />
      <rect
        className="hero-trace"
        x="8"
        y="8"
        width="984"
        height="204"
        fill="none"
        stroke="#111111"
        strokeWidth="1.5"
      />
      <g stroke="rgba(17,17,17,0.35)" strokeWidth="1.2">
        <path d="M8 8h16M8 8v16" />
        <path d="M992 8h-16M992 8v16" />
        <path d="M8 212h16M8 212v-16" />
        <path d="M992 212h-16M992 212v-16" />
      </g>
      <circle className="hero-node hero-node--a" cx="8" cy="8" r="3" />
      <circle className="hero-node hero-node--b" cx="992" cy="212" r="3" />
      <line
        className="hero-scan"
        x1="8"
        y1="8"
        x2="8"
        y2="212"
        stroke="rgba(17,17,17,0.32)"
        strokeWidth="1"
      />
    </svg>
  );
}

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [preferReducedMotion, setPreferReducedMotion] = useState(false);
  const [heroVisible, setHeroVisible] = useState(true);
  const [pageVisible, setPageVisible] = useState(
    () => typeof document === 'undefined' || !document.hidden
  );

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPreferReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const onVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const scrollToNext = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      window.scrollTo({ top: aboutSection.offsetTop - 80, behavior: 'smooth' });
    }
  };

  const scrollToExperience = () => {
    const section = document.getElementById('experience');
    if (section) {
      window.scrollTo({ top: section.offsetTop - 80, behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const section = document.getElementById('contact');
    if (section) {
      window.scrollTo({ top: section.offsetTop - 80, behavior: 'smooth' });
    }
  };

  const motionActive = heroVisible && pageVisible && !preferReducedMotion;

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-canvas"
    >
      <HeroGrid active={motionActive} />

      <div className="relative z-10 w-full section-shell flex flex-col items-center text-center">
        <div className="hero-name-stage relative px-6 py-7 sm:px-10 sm:py-9">
          <NameFrame active={motionActive} />
          <h1
            className="hero-name relative font-display font-medium text-ink leading-[0.95] tracking-[-0.04em] text-[clamp(2.4rem,9.5vw,7.5rem)] whitespace-nowrap"
            aria-label={NAME}
          >
            {NAME.split('').map((letter, index) => (
              <span
                key={`${letter}-${index}`}
                className="hero-name__letter"
                style={{ animationDelay: `${80 + index * 38}ms` }}
                aria-hidden="true"
              >
                {letter === ' ' ? '\u00A0' : letter}
              </span>
            ))}
          </h1>
        </div>

        <div className="mt-8 sm:mt-10 flex flex-col items-center gap-8 max-w-3xl">
          <p className="hero-line text-base sm:text-lg text-ink-secondary leading-relaxed">
            I build developer infrastructure, distributed systems, and full-stack
            products.
          </p>

          <div className="hero-actions flex flex-col sm:flex-row flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={scrollToExperience}
              className="group inline-flex items-center justify-center px-7 py-3.5 bg-accent text-white text-sm font-medium hover:bg-accent-hover transition-colors"
            >
              View experience
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>

            <Link
              to="/scopemind"
              className="inline-flex items-center justify-center px-7 py-3.5 border border-line-strong text-ink text-sm font-medium hover:border-ink transition-colors bg-canvas-elevated/95"
            >
              The ScopeMind
            </Link>

            <button
              type="button"
              onClick={scrollToContact}
              className="inline-flex items-center justify-center px-7 py-3.5 border border-line-strong text-ink-secondary text-sm font-medium hover:border-ink hover:text-ink transition-colors bg-canvas-elevated/95"
            >
              Contact
            </button>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-ink-muted hover:text-ink transition-colors"
        aria-label="Scroll to about"
      >
        <ChevronDown
          size={22}
          className={preferReducedMotion ? undefined : 'animate-bounce'}
        />
      </button>
    </section>
  );
};

export default Hero;
