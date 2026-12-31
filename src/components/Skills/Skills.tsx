import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Skills = () => {
  const { ref, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  });

  const groups = [
    {
      title: 'Languages & frameworks',
      items: [
        'Python',
        'Go',
        'TypeScript',
        'React',
        'SQL',
        'Node.js',
      ],
    },
    {
      title: 'AI & LLM systems',
      items: [
        'RAG pipelines',
        'Pre-indexing filters',
        'AI agents',
        'Prompt evaluation',
        'Token cost optimization',
        'LLM tool use',
      ],
    },
    {
      title: 'Infrastructure & platform',
      items: [
        'Internal developer tools',
        'Agentic SDLC workflows',
        'CI/CD automation',
        'API design',
        'AWS / GCP',
        'Observability',
      ],
    },
    {
      title: 'Product & 0→1',
      items: [
        'Technical discovery',
        'Prototype → production',
        'Roadmapping',
        'User research',
        'Experiment design',
        'Cross-functional delivery',
      ],
    },
  ];

  return (
    <section id="skills" className="section-pad bg-canvas">
      <div ref={ref} className="section-shell">
        <motion.div
          className="mb-12 lg:mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-medium text-ink tracking-tight mb-3">
            Expertise
          </h2>
          <p className="text-lg text-ink-secondary max-w-2xl">
            Tools and systems I ship with
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-x-12 gap-y-10">
          {groups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.08 * index }}
            >
              <h3 className="text-base sm:text-lg font-semibold text-ink mb-4">
                {group.title}
              </h3>
              <ul className="space-y-2.5 border-t border-line pt-4">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="text-sm sm:text-base font-medium text-ink leading-snug"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-14 pt-8 border-t border-line"
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45, delay: 0.35 }}
        >
          <p className="text-sm text-ink-secondary">
            Certification:{' '}
            <a
              href="https://www.credly.com/badges/dc1bd65a-faa1-45ae-b924-382d7617c024/public_url"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ink hover:text-accent underline-offset-2 hover:underline"
            >
              Professional Scrum Product Owner I
            </a>
            <span className="text-ink-muted"> · Scrum.org</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
