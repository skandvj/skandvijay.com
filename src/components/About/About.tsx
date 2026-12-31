import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const About = () => {
  const { ref, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true
  });

  return (
    <section id="about" className="section-pad bg-canvas-elevated">
      <div ref={ref} className="section-shell">
        <motion.div
          className="mb-12 lg:mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-medium text-ink tracking-tight mb-3">
            About
          </h2>
          <p className="text-lg text-ink-secondary max-w-2xl">
            Engineer by craft. Builder by instinct.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[240px_1fr] xl:grid-cols-[280px_1fr] gap-8 lg:gap-14 items-start">
          <motion.div
            className="w-full max-w-[280px]"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            <div className="aspect-[4/5] max-h-[340px] overflow-hidden bg-canvas-muted">
              <img
                src="/images/profile.png"
                alt="Skand Vijay"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="mt-4 space-y-1 text-sm text-ink-muted">
              <p className="font-medium text-ink">Software Engineer at Capacity</p>
              <p>MISM, Carnegie Mellon University</p>
              <p>Pittsburgh, PA</p>
            </div>
          </motion.div>

          <motion.div
            className="space-y-6 text-base sm:text-lg text-ink-secondary leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.14 }}
          >
            <p>
              I started in software engineering, building systems where reliability and
              clarity mattered more than flash. Over time, that turned into a focus on
              developer infrastructure: the tools, pipelines, and platforms that make
              teams move faster with less friction.
            </p>
            <p>
              At Capacity, I work on agentic AI systems across the SDLC, from pairing
              workflows to token-efficient engineering. Before that, I built RAG QA
              systems with pre-indexing filtering, and spent time consulting on AI
              product direction at Honda Research Institute USA.
            </p>
            <p>
              At Carnegie Mellon, I sharpened the intersection of AI systems and
              product judgment. The throughline is simple: ship infrastructure that
              compounds, reduce waste in how teams build with AI, and leave systems
              cleaner than I found them.
            </p>

            <div className="pt-4 grid sm:grid-cols-3 gap-6 border-t border-line">
              {[
                { label: 'Focus', value: 'Dev infra & agentic AI' },
                { label: 'Based in', value: 'Pittsburgh, PA' },
                { label: 'Open to', value: 'Engineering, product & founding roles' }
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-xs uppercase tracking-[0.14em] text-ink-muted mb-1">
                    {item.label}
                  </p>
                  <p className="text-sm font-medium text-ink">{item.value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
