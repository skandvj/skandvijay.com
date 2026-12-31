import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Education = () => {
  const { ref, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  });

  const education = [
    {
      degree: 'Master of Information Systems Management',
      school: 'Carnegie Mellon University',
      detail: 'Heinz College',
      tags: ['GPA 3.81', "Dean's List"],
      logo: '/images/cmu-red-square.png',
    },
    {
      degree: 'Bachelor of Technology',
      school: 'Vellore Institute of Technology',
      detail: 'Electronics and Communication Engineering',
      tags: ['GPA 3.96'],
      logo: '/images/vit.png',
    },
  ];

  return (
    <section id="education" className="section-pad bg-canvas-elevated">
      <div ref={ref} className="section-shell">
        <motion.div
          className="mb-12 lg:mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-medium text-ink tracking-tight mb-3">
            Education
          </h2>
          <p className="text-lg text-ink-secondary max-w-2xl">
            Degrees and academic recognition
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4 lg:gap-5">
          {education.map((edu, index) => (
            <motion.article
              key={edu.school}
              className="group surface-card overflow-hidden"
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.05 * index }}
            >
              <div className="flex items-center justify-center bg-canvas-muted p-4">
                <div className="w-32 h-32 sm:w-36 sm:h-36 overflow-hidden">
                  <img
                    src={edu.logo}
                    alt={`${edu.school} logo`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-base font-semibold text-ink leading-snug mb-1.5">
                  {edu.school}
                </h3>
                <p className="text-sm text-ink-secondary leading-snug mb-1">
                  {edu.degree}
                </p>
                <p className="text-sm text-ink-muted leading-snug mb-3">
                  {edu.detail}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {edu.tags.map((tag) => (
                    <span key={tag} className="tag-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
