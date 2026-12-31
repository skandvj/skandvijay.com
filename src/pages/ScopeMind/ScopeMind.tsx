import React, { useDeferredValue, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  ArrowLeft,
  ArrowUpRight,
  Download,
  Search,
  X,
} from 'lucide-react';
import { getContent } from '../../data/scopemind';
import type { BlogPost, Tool } from '../../data/scopemind';

type ViewFilter = 'all' | 'blogs' | 'tools';

function matchesQuery(haystack: string, query: string) {
  if (!query.trim()) return true;
  return haystack.toLowerCase().includes(query.trim().toLowerCase());
}

const ScopeMind = () => {
  const content = getContent();
  const [viewFilter, setViewFilter] = useState<ViewFilter>('all');
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const deferredSearch = useDeferredValue(search);

  const { ref: whatsNewRef, inView: whatsNewInView } = useInView({
    threshold: 0.12,
    triggerOnce: true,
  });
  const { ref: contentRef, inView: contentInView } = useInView({
    threshold: 0.08,
    triggerOnce: true,
  });

  const categoryLabel = (id: string) =>
    content.categories.find((c) => c.id === id)?.label ?? id;

  const filteredBlogs = useMemo(() => {
    const label = (id: string) =>
      content.categories.find((c) => c.id === id)?.label ?? id;
    return content.blogs.filter((post) => {
      if (viewFilter === 'tools') return false;
      if (categoryId && post.categoryId !== categoryId) return false;
      return matchesQuery(
        `${post.title} ${post.excerpt} ${label(post.categoryId)}`,
        deferredSearch
      );
    });
  }, [content.blogs, content.categories, viewFilter, categoryId, deferredSearch]);

  const filteredTools = useMemo(() => {
    const label = (id: string) =>
      content.categories.find((c) => c.id === id)?.label ?? id;
    return content.tools.filter((tool) => {
      if (viewFilter === 'blogs') return false;
      if (categoryId && tool.categoryId !== categoryId) return false;
      return matchesQuery(
        `${tool.title} ${tool.description} ${label(tool.categoryId)}`,
        deferredSearch
      );
    });
  }, [content.tools, content.categories, viewFilter, categoryId, deferredSearch]);

  const showBlogs = viewFilter === 'all' || viewFilter === 'blogs';
  const showTools = viewFilter === 'all' || viewFilter === 'tools';
  const totalResults =
    (showBlogs ? filteredBlogs.length : 0) +
    (showTools ? filteredTools.length : 0);
  const hasActiveFilters =
    Boolean(deferredSearch.trim()) ||
    viewFilter !== 'all' ||
    categoryId !== null;

  const clearFilters = () => {
    setSearch('');
    setViewFilter('all');
    setCategoryId(null);
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <header className="border-b border-line/80 bg-canvas/90 backdrop-blur-md sticky top-0 z-40">
        <div className="section-shell h-[4.25rem] flex items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-ink transition-colors shrink-0"
          >
            <ArrowLeft size={15} />
            <span className="hidden sm:inline">Portfolio</span>
          </Link>
          <span className="font-display text-lg sm:text-xl tracking-tight text-ink">
            The ScopeMind
          </span>
          <nav className="hidden sm:flex items-center gap-5 text-sm text-ink-muted">
            <a href="#whats-new" className="hover:text-ink transition-colors">
              New
            </a>
            <a href="#library" className="hover:text-ink transition-colors">
              Library
            </a>
          </nav>
          <div className="sm:hidden w-8" aria-hidden />
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(255,255,255,0.96),transparent_55%),radial-gradient(ellipse_at_90%_10%,rgba(0,0,0,0.035),transparent_42%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-canvas" />
        <div className="relative section-shell pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="max-w-3xl"
          >
            <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.75rem] font-medium text-ink tracking-tight leading-[1.02] mb-6">
              The ScopeMind
            </h1>
            <p className="text-lg sm:text-xl text-ink-secondary leading-relaxed max-w-2xl mb-10">
              {content.tagline}
            </p>

            <label className="relative block max-w-xl group">
              <span className="sr-only">Search essays and tools</span>
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none group-focus-within:text-ink transition-colors"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search essays and tools…"
                className="w-full pl-11 pr-11 py-3.5 bg-canvas-elevated border border-line text-ink text-sm placeholder:text-ink-muted focus:outline-none focus:border-accent transition-colors shadow-soft"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-ink-muted hover:text-ink"
                  aria-label="Clear search"
                >
                  <X size={16} />
                </button>
              )}
            </label>
          </motion.div>
        </div>
      </section>

      <section
        id="whats-new"
        className="pb-16 sm:pb-20 border-b border-line"
      >
        <div ref={whatsNewRef} className="section-shell">
          <motion.div
            className="mb-8 flex items-end justify-between gap-4"
            initial={{ opacity: 0, y: 14 }}
            animate={whatsNewInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <div>
              <h2 className="text-2xl sm:text-3xl font-display font-medium text-ink tracking-tight mb-2">
                What&apos;s new
              </h2>
              <p className="text-sm text-ink-secondary">
                Recent essays and releases
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {content.whatsNew.slice(0, 5).map((item, index) => (
              <motion.a
                key={item.id}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group surface-card p-3.5 sm:p-4 flex flex-col"
                initial={{ opacity: 0, y: 12 }}
                animate={whatsNewInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.35, delay: 0.04 * index }}
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="tag-chip capitalize text-[10px] px-1.5 py-0.5">
                    {item.type}
                  </span>
                  <span className="text-[11px] text-ink-muted tabular-nums">
                    {item.date}
                  </span>
                </div>
                <p className="text-sm font-semibold text-ink leading-snug mb-1.5 line-clamp-2 group-hover:text-ink-secondary transition-colors">
                  {item.title}
                </p>
                <p className="text-xs text-ink-secondary leading-snug line-clamp-2 flex-1">
                  {item.blurb}
                </p>
                <span className="inline-flex items-center gap-0.5 mt-3 text-[11px] font-medium text-ink-muted group-hover:text-ink transition-colors">
                  Open
                  <ArrowUpRight size={11} />
                </span>
              </motion.a>
            ))}
            {content.whatsNew.length === 0 && (
              <p className="text-sm text-ink-muted col-span-full py-6">
                Nothing new yet. Check back soon.
              </p>
            )}
          </div>
        </div>
      </section>

      <section id="library" className="section-pad">
        <div ref={contentRef} className="section-shell">
          <motion.div
            className="mb-10"
            initial={{ opacity: 0, y: 14 }}
            animate={contentInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-display font-medium text-ink tracking-tight mb-2">
                  Library
                </h2>
                <p className="text-sm text-ink-secondary">
                  {hasActiveFilters
                    ? `${totalResults} result${totalResults === 1 ? '' : 's'}`
                    : 'Essays and downloadable tools'}
                </p>
              </div>

              <label className="relative block w-full max-w-sm lg:ml-auto">
                <span className="sr-only">Filter library</span>
                <Search
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter by keyword…"
                  className="w-full pl-10 pr-9 py-2.5 bg-canvas-elevated border border-line text-ink text-sm placeholder:text-ink-muted focus:outline-none focus:border-accent transition-colors"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-ink-muted hover:text-ink"
                    aria-label="Clear filter"
                  >
                    <X size={14} />
                  </button>
                )}
              </label>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: 'all', label: 'All' },
                    { id: 'blogs', label: 'Essays' },
                    { id: 'tools', label: 'Tools' },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setViewFilter(f.id)}
                    className={`px-4 py-2 text-sm font-medium transition-colors ${
                      viewFilter === f.id
                        ? 'bg-accent text-white'
                        : 'bg-canvas-elevated text-ink-secondary border border-line hover:border-accent hover:text-accent'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCategoryId(null)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                    categoryId === null
                      ? 'text-accent underline underline-offset-4 decoration-accent'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  All topics
                </button>
                {content.categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() =>
                      setCategoryId(categoryId === cat.id ? null : cat.id)
                    }
                    className={`px-3 py-1.5 text-xs font-medium transition-colors border ${
                      categoryId === cat.id
                        ? 'border-accent text-accent bg-accent-soft'
                        : 'border-transparent text-ink-muted hover:text-ink hover:border-line'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="ml-auto text-xs text-ink-muted hover:text-ink underline underline-offset-2"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          </motion.div>

          {totalResults === 0 ? (
            <div className="py-16 text-center border border-dashed border-line">
              <p className="text-ink font-medium mb-1">No matches</p>
              <p className="text-sm text-ink-secondary mb-4">
                Try another keyword or clear filters
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="text-sm font-medium text-ink underline underline-offset-4"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <>
              {showBlogs && filteredBlogs.length > 0 && (
                <div className="mb-14">
                  <h3 className="text-sm font-medium tracking-wide uppercase text-ink-muted mb-5">
                    Essays
                  </h3>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {filteredBlogs.map((post, index) => (
                      <BlogCard
                        key={post.id}
                        post={post}
                        category={categoryLabel(post.categoryId)}
                        inView={contentInView}
                        index={index}
                      />
                    ))}
                  </div>
                </div>
              )}

              {showTools && (
                <div>
                  <h3 className="text-sm font-medium tracking-wide uppercase text-ink-muted mb-5">
                    Tools
                  </h3>
                  {filteredTools.length === 0 && content.tools.length === 0 ? (
                    <p className="text-sm text-ink-secondary py-8 border-t border-line">
                      Tools will appear here when they ship.
                    </p>
                  ) : filteredTools.length === 0 ? null : (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                      {filteredTools.map((tool, index) => (
                        <ToolCard
                          key={tool.id}
                          tool={tool}
                          category={categoryLabel(tool.categoryId)}
                          inView={contentInView}
                          index={index}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <footer className="bg-ink text-white py-14">
        <div className="section-shell flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8">
          <div>
            <p className="font-display text-2xl sm:text-3xl text-white mb-2">
              The ScopeMind
            </p>
            <p className="text-sm text-white/50 max-w-sm leading-relaxed">
              Essays and tools by Skand Vijay
            </p>
          </div>
          <Link
            to="/"
            className="text-sm text-accent-muted hover:text-white transition-colors"
          >
            Back to portfolio
          </Link>
        </div>
      </footer>
    </div>
  );
};

function BlogCard({
  post,
  category,
  inView,
  index,
}: {
  post: BlogPost;
  category: string;
  inView: boolean;
  index: number;
}) {
  return (
    <motion.a
      href={post.externalUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col bg-canvas-elevated border border-line hover:border-line-strong transition-colors overflow-hidden"
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: 0.04 * index }}
    >
      <div className="aspect-[16/10] overflow-hidden bg-canvas-muted">
        <img
          src={post.image}
          alt=""
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="tag-chip">{category}</span>
          <span className="text-xs text-ink-muted tabular-nums">{post.date}</span>
        </div>
        <h4 className="text-base font-semibold text-ink leading-snug mb-2 group-hover:text-ink-secondary transition-colors">
          {post.title}
        </h4>
        <p className="text-sm text-ink-secondary leading-relaxed line-clamp-2 flex-1">
          {post.excerpt}
        </p>
        <span className="inline-flex items-center gap-1 mt-4 text-xs font-medium text-ink-muted group-hover:text-ink transition-colors">
          Read
          <ArrowUpRight size={12} />
        </span>
      </div>
    </motion.a>
  );
}

function ToolCard({
  tool,
  category,
  inView,
  index,
}: {
  tool: Tool;
  category: string;
  inView: boolean;
  index: number;
}) {
  return (
    <motion.a
      href={tool.downloadUrl}
      target="_blank"
      rel="noopener noreferrer"
      download
      className="group flex flex-col bg-canvas-elevated border border-line hover:border-line-strong transition-colors overflow-hidden"
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: 0.04 * index }}
    >
      {tool.image ? (
        <div className="aspect-[16/10] overflow-hidden bg-canvas-muted">
          <img
            src={tool.image}
            alt=""
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      ) : (
        <div className="aspect-[16/10] bg-canvas-muted flex items-center justify-center">
          <Download size={28} className="text-ink-muted" />
        </div>
      )}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="tag-chip">{category}</span>
        </div>
        <h4 className="text-base font-semibold text-ink leading-snug mb-2">
          {tool.title}
        </h4>
        <p className="text-sm text-ink-secondary leading-relaxed line-clamp-2 flex-1">
          {tool.description}
        </p>
        <span className="inline-flex items-center gap-1 mt-4 text-xs font-medium text-ink-muted group-hover:text-ink transition-colors">
          Download
          <Download size={12} />
        </span>
      </div>
    </motion.a>
  );
}

export default ScopeMind;
