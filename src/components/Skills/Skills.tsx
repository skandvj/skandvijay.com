import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const stack = [
  {
    label: 'Languages',
    items: ['Python', 'Go', 'Java', 'TypeScript', 'SQL', 'Bash'],
  },
  {
    label: 'Services and APIs',
    items: ['FastAPI', 'Spring Boot', 'React', 'Next.js', 'REST', 'GraphQL'],
  },
  {
    label: 'Agents and models',
    items: ['MCP', 'Claude Code', 'AWS Bedrock', 'LangGraph', 'LLM evaluation', 'RAG'],
  },
  {
    label: 'Data and messaging',
    items: ['PostgreSQL', 'MySQL', 'Kafka', 'Redis', 'ETL'],
  },
  {
    label: 'Cloud and delivery',
    items: [
      'AWS',
      'Lambda',
      'Step Functions',
      'Docker',
      'Kubernetes',
      'Helm',
      'GitHub Actions',
      'Argo CD',
    ],
  },
  {
    label: 'Observability and security',
    items: ['Datadog', 'Prometheus', 'Okta', 'IAM / OIDC'],
  },
];

const Skills = () => {
  const { ref, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  });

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
            The working stack
          </p>
        </motion.div>

        <div className="border-t border-line">
          {stack.map((group, index) => (
            <motion.div
              key={group.label}
              className="grid gap-3 border-b border-line py-6 sm:grid-cols-[220px_1fr] sm:items-baseline sm:gap-10 lg:grid-cols-[260px_1fr] lg:py-7"
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.05 * index }}
            >
              <h3 className="text-sm font-medium tracking-tight text-ink-muted">
                {group.label}
              </h3>
              <p className="text-base font-medium leading-relaxed tracking-tight text-ink sm:text-lg">
                {group.items.join('  ·  ')}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
