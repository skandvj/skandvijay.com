import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Download,
  FileJson,
  Plus,
  RotateCcw,
  Save,
  Shield,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  downloadContentJson,
  getContent,
  hasDraft,
  parseContentJson,
  resetContent,
  saveContent,
} from '../../data/scopemind';
import type {
  BlogPost,
  Category,
  ScopeMindContent,
  Tool,
  WhatsNewItem,
} from '../../data/scopemind';
import {
  isAdminAuthenticated,
  loginAdmin,
  logoutAdmin,
} from '../../lib/adminAuth';

type Tab = 'blogs' | 'tools' | 'whatsNew' | 'categories';

const emptyBlog = (): BlogPost => ({
  id: `blog-${Date.now()}`,
  title: '',
  excerpt: '',
  date: '',
  categoryId: 'product',
  image: '/images/',
  externalUrl: '',
  featured: false,
});

const emptyTool = (): Tool => ({
  id: `tool-${Date.now()}`,
  title: '',
  description: '',
  categoryId: 'tools',
  downloadUrl: '/tools/',
  image: '',
});

const emptyWhatsNew = (): WhatsNewItem => ({
  id: `wn-${Date.now()}`,
  title: '',
  blurb: '',
  date: '',
  type: 'blog',
  link: '',
});

const emptyCategory = (): Category => ({
  id: '',
  label: '',
});

const ScopeMindAdmin = () => {
  const navigate = useNavigate();
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [content, setContent] = useState<ScopeMindContent>(() => getContent());
  const [tab, setTab] = useState<Tab>('blogs');
  const [status, setStatus] = useState('');
  const [draftPresent, setDraftPresent] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setAuthenticated(isAdminAuthenticated());
    setDraftPresent(hasDraft());
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginAdmin(password)) {
      setAuthenticated(true);
      setPassword('');
    } else {
      alert('Invalid password');
    }
  };

  const handleLogout = () => {
    logoutAdmin();
    setAuthenticated(false);
    navigate('/');
  };

  const persist = (next: ScopeMindContent) => {
    setContent(next);
    saveContent(next);
    setDraftPresent(true);
    setStatus('Draft saved to this browser. Export JSON and commit seed to publish site-wide.');
  };

  const handleSave = () => {
    persist(content);
  };

  const handleReset = () => {
    if (!confirm('Reset to committed seed and clear local draft?')) return;
    const seed = resetContent();
    setContent(seed);
    setDraftPresent(false);
    setStatus('Reset to seed.');
  };

  const handleExport = () => {
    downloadContentJson(content);
    setStatus('Downloaded scopemind-content.json — replace seed and redeploy to publish.');
  };

  const handleImportFile = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = parseContentJson(text);
      persist(parsed);
      setStatus('Imported JSON and saved as draft.');
    } catch {
      alert('Could not import JSON. Check the file format.');
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-canvas flex items-center justify-center px-4">
        <motion.div
          className="bg-canvas-elevated border border-line p-8 max-w-md w-full shadow-soft"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-accent flex items-center justify-center mx-auto mb-4">
              <Shield size={22} className="text-white" />
            </div>
            <h1 className="text-xl font-semibold text-ink mb-1">
              ScopeMind Admin
            </h1>
            <p className="text-sm text-ink-secondary">
              Enter password to manage content
            </p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-line bg-canvas text-ink text-sm focus:outline-none focus:border-ink"
              placeholder="Password"
              required
            />
            <button
              type="submit"
              className="w-full py-3 bg-accent text-white text-sm font-medium hover:bg-accent-hover transition-colors"
            >
              Sign in
            </button>
          </form>
          <Link
            to="/scopemind"
            className="block text-center text-sm text-ink-muted hover:text-ink mt-6"
          >
            Back to ScopeMind
          </Link>
        </motion.div>
      </div>
    );
  }

  const tabs: { id: Tab; label: string }[] = [
    { id: 'blogs', label: 'Blogs' },
    { id: 'tools', label: 'Tools' },
    { id: 'whatsNew', label: "What's New" },
    { id: 'categories', label: 'Categories' },
  ];

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <header className="border-b border-line bg-canvas-elevated sticky top-0 z-40">
        <div className="section-shell py-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-lg font-semibold text-ink">ScopeMind CMS</h1>
            <p className="text-xs text-ink-muted mt-0.5">
              {draftPresent
                ? 'Local draft active (preview on this browser)'
                : 'Serving committed seed'}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-accent text-white text-xs font-medium hover:bg-accent-hover"
            >
              <Save size={14} /> Save draft
            </button>
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-line text-xs font-medium hover:border-ink"
            >
              <Download size={14} /> Export JSON
            </button>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-line text-xs font-medium hover:border-ink"
            >
              <Upload size={14} /> Import JSON
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleImportFile(file);
                e.target.value = '';
              }}
            />
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-line text-xs font-medium hover:border-ink"
            >
              <RotateCcw size={14} /> Reset seed
            </button>
            <Link
              to="/scopemind"
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-line text-xs font-medium hover:border-ink"
            >
              <FileJson size={14} /> Preview
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="px-3 py-2 text-xs text-ink-muted hover:text-ink"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="section-shell py-8">
        <p className="text-sm text-ink-secondary mb-6 max-w-2xl">
          Public site serves committed seed until you export, commit updated
          seed, and deploy. Drafts live in this browser for preview.
        </p>

        {status && (
          <p className="text-sm text-ink mb-6 px-4 py-3 bg-canvas-muted border border-line">
            {status}
          </p>
        )}

        <label className="block mb-8">
          <span className="text-xs font-medium text-ink-muted uppercase tracking-wide">
            Tagline
          </span>
          <input
            value={content.tagline}
            onChange={(e) =>
              setContent({ ...content, tagline: e.target.value })
            }
            className="mt-1.5 w-full px-3 py-2 border border-line bg-canvas-elevated text-sm"
          />
        </label>

        <div className="flex flex-wrap gap-2 mb-8 border-b border-line pb-4">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3.5 py-1.5 text-sm font-medium border transition-colors ${
                tab === t.id
                  ? 'bg-accent text-white border-accent'
                  : 'border-line text-ink-secondary hover:border-accent'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'blogs' && (
          <EntityList
            title="Blogs"
            onAdd={() =>
              setContent({
                ...content,
                blogs: [emptyBlog(), ...content.blogs],
              })
            }
          >
            {content.blogs.map((post, i) => (
              <div
                key={post.id}
                className="surface-card p-4 space-y-3 mb-4"
              >
                <div className="grid sm:grid-cols-2 gap-3">
                  <Field
                    label="Title"
                    value={post.title}
                    onChange={(v) => {
                      const blogs = [...content.blogs];
                      blogs[i] = { ...post, title: v };
                      setContent({ ...content, blogs });
                    }}
                  />
                  <Field
                    label="Date"
                    value={post.date}
                    onChange={(v) => {
                      const blogs = [...content.blogs];
                      blogs[i] = { ...post, date: v };
                      setContent({ ...content, blogs });
                    }}
                  />
                  <Field
                    label="Excerpt"
                    value={post.excerpt}
                    onChange={(v) => {
                      const blogs = [...content.blogs];
                      blogs[i] = { ...post, excerpt: v };
                      setContent({ ...content, blogs });
                    }}
                  />
                  <Field
                    label="Image URL"
                    value={post.image}
                    onChange={(v) => {
                      const blogs = [...content.blogs];
                      blogs[i] = { ...post, image: v };
                      setContent({ ...content, blogs });
                    }}
                  />
                  <Field
                    label="External URL"
                    value={post.externalUrl}
                    onChange={(v) => {
                      const blogs = [...content.blogs];
                      blogs[i] = { ...post, externalUrl: v };
                      setContent({ ...content, blogs });
                    }}
                  />
                  <label className="block">
                    <span className="text-xs text-ink-muted">Category</span>
                    <select
                      value={post.categoryId}
                      onChange={(e) => {
                        const blogs = [...content.blogs];
                        blogs[i] = { ...post, categoryId: e.target.value };
                        setContent({ ...content, blogs });
                      }}
                      className="mt-1 w-full px-3 py-2 border border-line bg-canvas text-sm"
                    >
                      {content.categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <div className="flex items-center justify-between">
                  <label className="inline-flex items-center gap-2 text-sm text-ink-secondary">
                    <input
                      type="checkbox"
                      checked={!!post.featured}
                      onChange={(e) => {
                        const blogs = [...content.blogs];
                        blogs[i] = { ...post, featured: e.target.checked };
                        setContent({ ...content, blogs });
                      }}
                    />
                    Featured on homepage
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setContent({
                        ...content,
                        blogs: content.blogs.filter((_, idx) => idx !== i),
                      })
                    }
                    className="inline-flex items-center gap-1 text-sm text-ink-muted hover:text-ink"
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </EntityList>
        )}

        {tab === 'tools' && (
          <EntityList
            title="Tools"
            onAdd={() =>
              setContent({
                ...content,
                tools: [emptyTool(), ...content.tools],
              })
            }
          >
            {content.tools.length === 0 && (
              <p className="text-sm text-ink-muted mb-4">
                No tools yet. Add one and point downloadUrl at a file under
                /tools/ or an external link.
              </p>
            )}
            {content.tools.map((tool, i) => (
              <div
                key={tool.id}
                className="surface-card p-4 space-y-3 mb-4"
              >
                <div className="grid sm:grid-cols-2 gap-3">
                  <Field
                    label="Title"
                    value={tool.title}
                    onChange={(v) => {
                      const tools = [...content.tools];
                      tools[i] = { ...tool, title: v };
                      setContent({ ...content, tools });
                    }}
                  />
                  <Field
                    label="Description"
                    value={tool.description}
                    onChange={(v) => {
                      const tools = [...content.tools];
                      tools[i] = { ...tool, description: v };
                      setContent({ ...content, tools });
                    }}
                  />
                  <Field
                    label="Download URL"
                    value={tool.downloadUrl}
                    onChange={(v) => {
                      const tools = [...content.tools];
                      tools[i] = { ...tool, downloadUrl: v };
                      setContent({ ...content, tools });
                    }}
                  />
                  <Field
                    label="Image URL (optional)"
                    value={tool.image ?? ''}
                    onChange={(v) => {
                      const tools = [...content.tools];
                      tools[i] = { ...tool, image: v };
                      setContent({ ...content, tools });
                    }}
                  />
                  <label className="block">
                    <span className="text-xs text-ink-muted">Category</span>
                    <select
                      value={tool.categoryId}
                      onChange={(e) => {
                        const tools = [...content.tools];
                        tools[i] = { ...tool, categoryId: e.target.value };
                        setContent({ ...content, tools });
                      }}
                      className="mt-1 w-full px-3 py-2 border border-line bg-canvas text-sm"
                    >
                      {content.categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setContent({
                      ...content,
                      tools: content.tools.filter((_, idx) => idx !== i),
                    })
                  }
                  className="inline-flex items-center gap-1 text-sm text-ink-muted hover:text-ink"
                >
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            ))}
          </EntityList>
        )}

        {tab === 'whatsNew' && (
          <EntityList
            title="What's New"
            onAdd={() =>
              setContent({
                ...content,
                whatsNew: [emptyWhatsNew(), ...content.whatsNew],
              })
            }
          >
            {content.whatsNew.map((item, i) => (
              <div
                key={item.id}
                className="surface-card p-4 space-y-3 mb-4"
              >
                <div className="grid sm:grid-cols-2 gap-3">
                  <Field
                    label="Title"
                    value={item.title}
                    onChange={(v) => {
                      const whatsNew = [...content.whatsNew];
                      whatsNew[i] = { ...item, title: v };
                      setContent({ ...content, whatsNew });
                    }}
                  />
                  <Field
                    label="Date"
                    value={item.date}
                    onChange={(v) => {
                      const whatsNew = [...content.whatsNew];
                      whatsNew[i] = { ...item, date: v };
                      setContent({ ...content, whatsNew });
                    }}
                  />
                  <Field
                    label="Blurb"
                    value={item.blurb}
                    onChange={(v) => {
                      const whatsNew = [...content.whatsNew];
                      whatsNew[i] = { ...item, blurb: v };
                      setContent({ ...content, whatsNew });
                    }}
                  />
                  <Field
                    label="Link"
                    value={item.link}
                    onChange={(v) => {
                      const whatsNew = [...content.whatsNew];
                      whatsNew[i] = { ...item, link: v };
                      setContent({ ...content, whatsNew });
                    }}
                  />
                  <label className="block">
                    <span className="text-xs text-ink-muted">Type</span>
                    <select
                      value={item.type}
                      onChange={(e) => {
                        const whatsNew = [...content.whatsNew];
                        whatsNew[i] = {
                          ...item,
                          type: e.target.value as 'blog' | 'tool',
                        };
                        setContent({ ...content, whatsNew });
                      }}
                      className="mt-1 w-full px-3 py-2 border border-line bg-canvas text-sm"
                    >
                      <option value="blog">Blog</option>
                      <option value="tool">Tool</option>
                    </select>
                  </label>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setContent({
                      ...content,
                      whatsNew: content.whatsNew.filter((_, idx) => idx !== i),
                    })
                  }
                  className="inline-flex items-center gap-1 text-sm text-ink-muted hover:text-ink"
                >
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            ))}
          </EntityList>
        )}

        {tab === 'categories' && (
          <EntityList
            title="Categories"
            onAdd={() =>
              setContent({
                ...content,
                categories: [...content.categories, emptyCategory()],
              })
            }
          >
            {content.categories.map((cat, i) => (
              <div
                key={`${cat.id}-${i}`}
                className="surface-card p-4 space-y-3 mb-4"
              >
                <div className="grid sm:grid-cols-2 gap-3">
                  <Field
                    label="ID (slug)"
                    value={cat.id}
                    onChange={(v) => {
                      const categories = [...content.categories];
                      categories[i] = { ...cat, id: v };
                      setContent({ ...content, categories });
                    }}
                  />
                  <Field
                    label="Label"
                    value={cat.label}
                    onChange={(v) => {
                      const categories = [...content.categories];
                      categories[i] = { ...cat, label: v };
                      setContent({ ...content, categories });
                    }}
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setContent({
                      ...content,
                      categories: content.categories.filter(
                        (_, idx) => idx !== i
                      ),
                    })
                  }
                  className="inline-flex items-center gap-1 text-sm text-ink-muted hover:text-ink"
                >
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            ))}
          </EntityList>
        )}
      </div>
    </div>
  );
};

function EntityList({
  title,
  onAdd,
  children,
}: {
  title: string;
  onAdd: () => void;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold text-ink">{title}</h2>
        <button
          type="button"
          onClick={onAdd}
          className="inline-flex items-center gap-1.5 px-3 py-2 border border-line text-xs font-medium hover:border-ink"
        >
          <Plus size={14} /> Add
        </button>
      </div>
      {children}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block">
      <span className="text-xs text-ink-muted">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full px-3 py-2 border border-line bg-canvas text-sm"
      />
    </label>
  );
}

export default ScopeMindAdmin;
