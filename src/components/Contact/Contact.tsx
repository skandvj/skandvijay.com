import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowUpRight, Send } from 'lucide-react';

const Contact = () => {
  const { ref, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true
  });

  const contactMethods = [
    {
      title: 'Email',
      description: 'Best for roles, collabs, and product conversations',
      action: 'skandvj13@gmail.com',
      href: 'mailto:skandvj13@gmail.com',
      logo: '/images/gmail.png'
    },
    {
      title: 'Schedule',
      description: 'Book a short call or coffee chat',
      action: 'Open Calendly',
      href: 'https://calendly.com/skandvijay',
      logo: '/images/calendly.svg'
    },
    {
      title: 'LinkedIn',
      description: 'Professional updates and networking',
      action: 'Connect',
      href: 'https://www.linkedin.com/in/skandvijay',
      logo: '/images/linkedin.svg'
    },
    {
      title: 'Instagram',
      description: 'Behind the scenes and community',
      action: '@hey.skand',
      href: 'https://www.instagram.com/hey.skand/',
      logo: '/images/instagram-logo.png'
    }
  ];

  return (
    <section id="contact" className="section-pad bg-canvas">
      <div ref={ref} className="section-shell">
        <motion.div
          className="mb-12 lg:mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-medium text-ink tracking-tight mb-3">
            Contact
          </h2>
          <p className="text-lg text-ink-secondary max-w-2xl">
            Open to engineering, product, and founding conversations
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 mb-10">
          {contactMethods.map((method, index) => (
            <motion.a
              key={method.title}
              href={method.href}
              target={method.href.startsWith('mailto:') ? undefined : '_blank'}
              rel={method.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
              className="group surface-card p-4"
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.05 * index }}
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="w-11 h-11 border border-line bg-white p-2 flex items-center justify-center overflow-hidden">
                  <img
                    src={method.logo}
                    alt={`${method.title} logo`}
                    className="w-full h-full object-contain"
                  />
                </div>
                <ArrowUpRight
                  size={14}
                  className="text-ink-muted group-hover:text-ink transition-colors flex-shrink-0 mt-1"
                />
              </div>
              <h3 className="text-base font-semibold text-ink leading-snug mb-1.5">
                {method.title}
              </h3>
              <p className="text-sm text-ink-secondary leading-snug mb-3">
                {method.description}
              </p>
              <p className="text-sm font-medium text-ink group-hover:text-ink transition-colors">
                {method.action}
              </p>
            </motion.a>
          ))}
        </div>

        <motion.div
          className="surface-card p-6 sm:p-8 mb-10"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45, delay: 0.2 }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-[0.14em] text-ink-muted mb-2">
                Newsletter
              </p>
              <h3 className="text-base font-semibold text-ink mb-1.5">
                The ScopeMind
              </h3>
              <p className="text-sm text-ink-secondary leading-snug max-w-xl">
                Notes on AI systems, product, and how teams ship with less friction.
              </p>
            </div>
            <a
              href="https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7329804924911804416"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-accent text-white text-sm font-medium hover:bg-accent-hover transition-colors flex-shrink-0"
            >
              <Send size={14} />
              Subscribe
            </a>
          </div>
        </motion.div>

        <motion.div
          className="surface-card p-6 sm:p-8"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45, delay: 0.28 }}
        >
          <blockquote className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-3xl">
            Dream is not that which you see while sleeping, it is something that
            does not let you sleep.
          </blockquote>
          <p className="text-sm text-ink-muted mt-4">
            APJ Abdul Kalam
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
