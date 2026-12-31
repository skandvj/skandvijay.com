import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Gallery = () => {
  const { ref, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true
  });

  const galleryItems = [
    {
      title: "Dean's List, Carnegie Mellon",
      location: "Pittsburgh, PA",
      description:
        "Recognized for academic performance in the MISM program while focusing on AI systems and product work."
    },
    {
      title: "Research with Prof. Alessandro Acquisti",
      location: "MIT Sloan x Carnegie Mellon",
      description:
        "Privacy economics research with Prof. Alessandro Acquisti (MIT Sloan; formerly CMU Heinz) on consumer behavior, ad targeting, and digital privacy decisions."
    },
    {
      title: "Amazon HQ visit",
      location: "New York, NY",
      description:
        "Visited Amazon HQ to see AWS-powered products, autonomous systems, and how large-scale infrastructure ships in production."
    },
    {
      title: "Gap Inc recognition",
      location: "Hyderabad, India",
      description:
        "Awarded for leading financial automation that reduced a multi-million dollar journal backlog risk."
    }
  ].map((item, i) => ({
    ...item,
    image: [
      "/gallery/accepted-cmu.jpeg",
      "/gallery/cmu-research.jpeg",
      "/gallery/aws-vist.jpeg",
      "/gallery/gap-award.png"
    ][i]
  }));

  return (
    <section id="gallery" className="section-pad bg-canvas-elevated">
      <div ref={ref} className="section-shell">
        <motion.div
          className="mb-12 lg:mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-medium text-ink tracking-tight mb-3">
            Gallery
          </h2>
          <p className="text-lg text-ink-secondary max-w-2xl">
            Moments from school, research, and work
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4 lg:gap-5">
          {galleryItems.map((item, index) => (
            <motion.figure
              key={item.title}
              className="group grid grid-cols-1 sm:grid-cols-[0.95fr_1.05fr] surface-card overflow-hidden"
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.05 * index }}
            >
              <div className="aspect-[4/3] sm:aspect-auto sm:min-h-[180px] overflow-hidden bg-canvas-muted">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="p-4 flex flex-col justify-center">
                <p className="text-xs text-ink-muted mb-2">
                  {item.location}
                </p>
                <h3 className="text-base font-semibold text-ink leading-snug mb-1.5">
                  {item.title}
                </h3>
                <p className="text-sm text-ink-secondary leading-snug">
                  {item.description}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
