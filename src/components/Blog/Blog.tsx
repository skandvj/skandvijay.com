import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { getContent } from '../../data/scopemind';

const Blog = () => {
  const { ref, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  });

  const content = getContent();
  const featured = content.blogs.filter((p) => p.featured).slice(0, 3);
  const posts =
    featured.length > 0 ? featured : content.blogs.slice(0, 3);

  return (
    <section id="blog" className="section-pad bg-canvas">
      <div ref={ref} className="section-shell">
        <motion.div
          className="mb-12 lg:mb-14 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
        >
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-medium text-ink tracking-tight mb-3">
              Blog
            </h2>
            <p className="text-lg text-ink-secondary max-w-2xl">
              Selected writing from The ScopeMind
            </p>
          </div>
          <Link
            to="/scopemind"
            className="group inline-flex items-center text-sm font-medium text-accent hover:text-accent-hover transition-colors"
          >
            View all on The ScopeMind
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {posts.map((post, index) => (
            <motion.a
              key={post.id}
              href={post.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group surface-card overflow-hidden"
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.05 * index }}
            >
              <div className="aspect-[16/9] overflow-hidden bg-canvas-muted">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <p className="text-xs text-ink-muted">{post.date}</p>
                  <ArrowUpRight
                    size={14}
                    className="text-ink-muted group-hover:text-ink transition-colors flex-shrink-0"
                  />
                </div>
                <h3 className="text-base font-semibold text-ink leading-snug mb-1.5 group-hover:text-ink-secondary transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-ink-secondary leading-snug line-clamp-2">
                  {post.excerpt}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          className="mt-10"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
        >
          <Link
            to="/scopemind"
            className="inline-flex items-center justify-center px-7 py-3.5 border border-line-strong text-ink text-sm font-medium hover:border-accent hover:text-accent transition-colors bg-canvas-elevated/60"
          >
            Explore The ScopeMind
            <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Blog;
