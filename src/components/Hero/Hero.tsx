import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';

const CODE_SLOTS: { top: string; left?: string; right?: string }[] = [
  { top: '12%', left: '5%' },
  { top: '22%', right: '6%' },
  { top: '38%', left: '4%' },
  { top: '48%', right: '5%' },
  { top: '64%', left: '8%' },
  { top: '76%', right: '8%' },
  { top: '88%', left: '28%' },
];

const CODE_FRAGMENTS = [
  '01001101 01100001',
  '11010010 00101101',
  '00011100 10101011',
  '#!/bin/zsh',
  'curl -s api/v1/ship',
  'git commit -m "ship"',
  'npm run build && deploy',
  'docker compose up -d',
  'kubectl apply -f ./',
  'await agent.run(task)',
  'rag.retrieve(query)',
  'pipeline.optimize()',
  'go run ./cmd/agent',
  'python -m infra.deploy',
  'echo $CMU && whoami',
];

function scrambleBinary(length = 16) {
  let out = '';
  for (let i = 0; i < length; i += 1) {
    if (i > 0 && i % 8 === 0) out += ' ';
    out += Math.random() > 0.5 ? '1' : '0';
  }
  return out;
}

function nextCodeLine() {
  const roll = Math.random();
  if (roll < 0.4) return scrambleBinary(16);
  return CODE_FRAGMENTS[Math.floor(Math.random() * CODE_FRAGMENTS.length)];
}

/** Imperative DOM updates — avoids React re-renders every tick. */
function CodeField({
  preferReducedMotion,
  active,
}: {
  preferReducedMotion: boolean;
  active: boolean;
}) {
  const refs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    refs.current.forEach((el) => {
      if (el) el.textContent = nextCodeLine();
    });
  }, []);

  useEffect(() => {
    if (preferReducedMotion || !active) return;

    const id = window.setInterval(() => {
      // Update 2–3 lines per tick for a lively field
      const count = 2 + Math.floor(Math.random() * 2);
      for (let n = 0; n < count; n += 1) {
        const index = Math.floor(Math.random() * CODE_SLOTS.length);
        const el = refs.current[index];
        if (el) el.textContent = nextCodeLine();
      }
    }, 120);

    return () => window.clearInterval(id);
  }, [preferReducedMotion, active]);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {CODE_SLOTS.map((slot, index) => (
        <span
          key={index}
          ref={(node) => {
            refs.current[index] = node;
          }}
          className="absolute font-mono text-[9px] sm:text-[11px] tracking-[0.06em] text-ink/[0.12] whitespace-nowrap max-w-[40vw] truncate"
          style={{
            top: slot.top,
            left: slot.left,
            right: slot.right,
          }}
        />
      ))}
    </div>
  );
}

const Hero = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [preferReducedMotion, setPreferReducedMotion] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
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

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (preferReducedMotion || !heroVisible) {
      video.pause();
      return;
    }

    const play = async () => {
      try {
        await video.play();
      } catch {
        // Autoplay can fail; gradient fallback remains visible.
      }
    };

    play();
  }, [preferReducedMotion, videoReady, heroVisible]);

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

  const codeActive = heroVisible && pageVisible && !preferReducedMotion;

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-canvas"
    >
      {!preferReducedMotion && (
        <video
          ref={videoRef}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            videoReady ? 'opacity-35' : 'opacity-0'
          }`}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoReady(false)}
        >
          <source src="/videos/hero-bg.webm" type="video/webm" />
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>
      )}

      <div className="absolute inset-0 bg-canvas/75" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(255,255,255,0.5),transparent_65%)]" />

      <CodeField
        preferReducedMotion={preferReducedMotion}
        active={codeActive}
      />

      <div className="pointer-events-none absolute left-[8%] right-[8%] top-[22%] h-px bg-ink/10" />
      <div className="pointer-events-none absolute left-[8%] right-[8%] bottom-[22%] h-px bg-ink/10" />

      <div className="relative z-10 w-full section-shell flex flex-col items-center text-center">
        <h1 className="font-display font-medium text-ink leading-[0.95] tracking-[-0.04em] text-[clamp(2.4rem,9.5vw,7.5rem)] whitespace-nowrap">
          SKAND VIJAY
        </h1>

        <div className="mt-10 sm:mt-12 flex flex-col items-center gap-8 max-w-2xl">
          <p className="text-lg sm:text-xl text-ink-secondary leading-relaxed">
            Building developer infrastructure and agentic AI systems that help
            engineering teams ship faster, with lower cost and higher reliability.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3">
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
